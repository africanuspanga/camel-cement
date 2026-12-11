-- 0005 · Website analytics for the admin dashboard
--
-- First-party, cookieless visit tracking. The public site posts one row per
-- page view (and per conversion event) to /api/analytics, which writes it here
-- with the service role. Staff read it back through web_analytics_report(),
-- which does every aggregation in the database so the dashboard never pulls
-- raw rows.
--
-- Privacy: no cookies, no IP addresses and no user agents are stored.
-- visitor_id is a salted hash of (date, IP, user agent) computed on the server
-- and rotated daily, so a person cannot be followed from one day to the next.
-- The cost is that one person visiting on two days counts as two visitors.

alter table public.analytics_events
  add column if not exists referrer_host text,
  add column if not exists country text,
  add column if not exists device text,
  add column if not exists browser text,
  add column if not exists os text,
  add column if not exists utm_source text,
  add column if not exists utm_medium text,
  add column if not exists utm_campaign text;

create index if not exists analytics_events_created_idx
  on public.analytics_events (created_at desc);

-- One report for a date range [p_from, p_to), compared with the period of the
-- same length immediately before it. A "visit" is a run of page views from the
-- same visitor with no gap longer than 30 minutes.
create or replace function public.web_analytics_report(
  p_from timestamptz,
  p_to timestamptz
)
returns jsonb
language plpgsql
stable
security invoker
set search_path = public
as $$
declare
  v_prev_from timestamptz := p_from - (p_to - p_from);
  v_result jsonb;
begin
  if not public.is_staff() then
    raise exception 'web_analytics_report is for staff only'
      using errcode = '42501';
  end if;

  with pv as (
    select visitor_id, path, referrer_host, utm_source, utm_medium,
           utm_campaign, country, device, browser, os, created_at
    from public.analytics_events
    where event = 'pageview'
      and visitor_id is not null
      and created_at >= v_prev_from
      and created_at < p_to
  ),
  marked as (
    select pv.*,
           case
             when lag(created_at) over w is null
               or created_at - lag(created_at) over w > interval '30 minutes'
             then 1 else 0
           end as visit_start
    from pv
    window w as (partition by visitor_id order by created_at)
  ),
  numbered as (
    select marked.*,
           sum(visit_start) over (
             partition by visitor_id order by created_at
             rows unbounded preceding
           ) as visit_no
    from marked
  ),
  visits as (
    select visitor_id,
           visit_no,
           min(created_at) >= p_from as is_current,
           count(*) as views,
           extract(epoch from max(created_at) - min(created_at)) as seconds
    from numbered
    group by visitor_id, visit_no
  ),
  period_totals as (
    select is_current,
           count(distinct visitor_id) as visitors,
           count(*) as visits,
           sum(views) as pageviews,
           count(*) filter (where views = 1) as bounces,
           coalesce(avg(seconds) filter (where views > 1), 0) as avg_seconds
    from visits
    group by is_current
  ),
  cur as (
    select * from numbered where created_at >= p_from
  ),
  entries as (
    select * from cur where visit_start = 1
  ),
  events as (
    select event,
           coalesce(properties ->> 'form', '') as form,
           created_at >= p_from as is_current
    from public.analytics_events
    where event <> 'pageview'
      and created_at >= v_prev_from
      and created_at < p_to
  )
  select jsonb_build_object(
    'current', coalesce(
      (select to_jsonb(t) - 'is_current' from period_totals t where is_current),
      '{}'::jsonb),
    'previous', coalesce(
      (select to_jsonb(t) - 'is_current' from period_totals t where not is_current),
      '{}'::jsonb),
    'daily', coalesce((
      select jsonb_agg(d order by d.day)
      from (
        select (created_at at time zone 'Africa/Dar_es_Salaam')::date as day,
               count(distinct visitor_id) as visitors,
               count(*) as pageviews
        from cur
        group by 1
      ) d), '[]'::jsonb),
    'pages', coalesce((
      select jsonb_agg(p order by p.pageviews desc, p.path)
      from (
        select path, count(*) as pageviews,
               count(distinct visitor_id) as visitors
        from cur
        group by path
        order by count(*) desc, path
        limit 12
      ) p), '[]'::jsonb),
    'products', coalesce((
      select jsonb_agg(p order by p.pageviews desc)
      from (
        select path, count(*) as pageviews,
               count(distinct visitor_id) as visitors
        from cur
        where path like '/products/%'
        group by path
      ) p), '[]'::jsonb),
    'sources', coalesce((
      select jsonb_agg(s order by s.visits desc)
      from (
        select lower(coalesce(nullif(utm_source, ''), referrer_host)) as source,
               count(*) as visits
        from entries
        group by 1
        order by count(*) desc
        limit 25
      ) s), '[]'::jsonb),
    'campaigns', coalesce((
      select jsonb_agg(c order by c.visits desc)
      from (
        select utm_campaign as campaign,
               max(utm_source) as source,
               max(utm_medium) as medium,
               count(*) as visits
        from entries
        where utm_campaign is not null and utm_campaign <> ''
        group by utm_campaign
        order by count(*) desc
        limit 10
      ) c), '[]'::jsonb),
    'countries', coalesce((
      select jsonb_agg(c order by c.visitors desc)
      from (
        select country, count(distinct visitor_id) as visitors
        from cur
        group by country
        order by count(distinct visitor_id) desc
        limit 12
      ) c), '[]'::jsonb),
    'devices', coalesce((
      select jsonb_agg(d order by d.visitors desc)
      from (
        select device, count(distinct visitor_id) as visitors
        from cur
        group by device
      ) d), '[]'::jsonb),
    'browsers', coalesce((
      select jsonb_agg(b order by b.visitors desc)
      from (
        select browser, count(distinct visitor_id) as visitors
        from cur
        group by browser
        order by count(distinct visitor_id) desc
        limit 8
      ) b), '[]'::jsonb),
    'events', coalesce((
      select jsonb_agg(e)
      from (
        select event, form,
               count(*) filter (where is_current) as current,
               count(*) filter (where not is_current) as previous
        from events
        group by event, form
      ) e), '[]'::jsonb),
    'live_visitors', (
      select count(distinct visitor_id)
      from public.analytics_events
      where event = 'pageview'
        and created_at >= now() - interval '30 minutes'
    )
  )
  into v_result;

  return v_result;
end;
$$;

revoke all on function public.web_analytics_report(timestamptz, timestamptz)
  from public, anon;
grant execute on function public.web_analytics_report(timestamptz, timestamptz)
  to authenticated;
