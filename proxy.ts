import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { locales, defaultLocale } from "./lib/locale";

const localePrefix = new RegExp(`^/(?:${locales.join("|")})(?=/|$)`);
const localeLike = /^[a-z]{2}(?:-[a-zA-Z]{2,4})?$/;

/**
 * Every page route lives under /[locale]. Requests without a supported
 * locale are sent to the default locale instead of rendering a 404.
 */
export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (localePrefix.test(pathname)) {
    return NextResponse.next();
  }

  const segments = pathname.split("/").filter(Boolean);

  if (
    segments.length > 0 &&
    localeLike.test(segments[0]) &&
    !(locales as readonly string[]).includes(segments[0])
  ) {
    // /fr/about -> /en/about
    segments[0] = defaultLocale;
  } else {
    // /about -> /en/about, / -> /en
    segments.unshift(defaultLocale);
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${segments.join("/")}`;
  return NextResponse.redirect(url);
}

export const config = {
  // Skip Next internals, API routes and static files (anything with a dot).
  matcher: ["/((?!api|_next|.*\\..*).*)"],
};
