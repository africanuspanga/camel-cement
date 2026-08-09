-- ── Per-product pricing ──────────────────────────────────────────────
-- Each product now carries its own retail bag price, like a normal store.
-- site_settings.cement_price_tzs stays as the fallback for any product that
-- has not been given an explicit price yet.

alter table public.products
  add column if not exists price_tzs int;

comment on column public.products.price_tzs is
  'Retail price per 50 kg bag in TZS. Null falls back to site_settings.cement_price_tzs.';

-- ── Customer accounts ────────────────────────────────────────────────
-- Customers sign in with a magic link. They are deliberately kept OUT of
-- public.profiles: that table is the staff table and public.is_staff() grants
-- broad access from it.

create table if not exists public.customer_profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  email text,
  phone text,
  company text,
  default_fulfilment text not null default 'delivery'
    check (default_fulfilment in ('delivery','collection')),
  default_region text,
  default_district text,
  default_site_address text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists customer_profiles_updated on public.customer_profiles;
create trigger customer_profiles_updated before update on public.customer_profiles
  for each row execute function public.set_updated_at();

-- Link submitted orders to the customer who placed them, when signed in.
alter table public.orders
  add column if not exists customer_id uuid references auth.users (id) on delete set null;

create index if not exists orders_customer_idx
  on public.orders (customer_id, created_at desc);

-- ── Signup routing ───────────────────────────────────────────────────
-- Previously EVERY new auth user received a public.profiles row, which
-- public.is_staff() treats as staff. With customer sign-in that would hand
-- customers staff-level RLS access. Customer signups are now marked with
-- account_type='customer' in user metadata and routed to customer_profiles.

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if coalesce(new.raw_user_meta_data->>'account_type', 'staff') = 'customer' then
    insert into public.customer_profiles (id, email, full_name, phone)
    values (
      new.id,
      new.email,
      nullif(new.raw_user_meta_data->>'full_name', ''),
      nullif(new.raw_user_meta_data->>'phone', '')
    )
    on conflict (id) do nothing;
  else
    insert into public.profiles (id, email, full_name)
    values (
      new.id,
      new.email,
      coalesce(new.raw_user_meta_data->>'full_name', new.email)
    )
    on conflict (id) do nothing;
  end if;
  return new;
end $$;

-- ── Row Level Security ───────────────────────────────────────────────

alter table public.customer_profiles enable row level security;

drop policy if exists own_customer_profile on public.customer_profiles;
create policy own_customer_profile on public.customer_profiles
  for all using (id = auth.uid()) with check (id = auth.uid());

drop policy if exists staff_read_customer_profiles on public.customer_profiles;
create policy staff_read_customer_profiles on public.customer_profiles
  for select using (public.is_staff());

-- Customers may read their own orders and the lines on them. Writes still go
-- through the validated server route using the service role.
drop policy if exists own_orders_read on public.orders;
create policy own_orders_read on public.orders
  for select using (customer_id is not null and customer_id = auth.uid());

drop policy if exists own_order_items_read on public.order_items;
create policy own_order_items_read on public.order_items
  for select using (
    exists (
      select 1 from public.orders o
      where o.id = order_items.order_id
        and o.customer_id is not null
        and o.customer_id = auth.uid()
    )
  );
