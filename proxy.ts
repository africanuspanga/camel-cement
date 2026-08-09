import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";

/**
 * Next.js 16 proxy (formerly middleware): refreshes the Supabase auth
 * session for /admin routes and redirects signed-out visitors to the
 * admin login screen. Passes straight through when Supabase env vars are
 * not configured so the project runs in preview mode.
 */
export default async function proxy(request: NextRequest) {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!url || !anonKey) {
    return NextResponse.next({ request });
  }

  let response = NextResponse.next({ request });

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value)
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options)
        );
      },
    },
  });

  // IMPORTANT: do not run code between createServerClient and getUser() —
  // this call refreshes the session token when needed.
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // /account only needs the session refreshed above; the page itself renders
  // either the sign-in card or the account view.
  if (!request.nextUrl.pathname.startsWith("/admin")) {
    return response;
  }

  const isLoginRoute = request.nextUrl.pathname.startsWith("/admin/login");

  if (!user && !isLoginRoute) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/admin/login";
    redirectUrl.search = "";
    return NextResponse.redirect(redirectUrl);
  }

  // A signed-in customer is not staff. The dashboard layout bounces them back
  // here with ?denied=1, so that case must not be redirected to /admin again
  // or the two would ping-pong forever.
  const denied = request.nextUrl.searchParams.has("denied");

  if (user && isLoginRoute && !denied) {
    const redirectUrl = request.nextUrl.clone();
    redirectUrl.pathname = "/admin";
    redirectUrl.search = "";
    return NextResponse.redirect(redirectUrl);
  }

  return response;
}

export const config = {
  matcher: ["/admin/:path*", "/account/:path*"],
};
