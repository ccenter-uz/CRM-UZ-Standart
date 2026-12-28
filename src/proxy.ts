import createMiddleware from "next-intl/middleware";
import { NextRequest } from "next/server";
import { routing } from "./navigation";

const isDev = process.env.NODE_ENV === "development";
const API = "https://api.uzstd.ccenter.uz";
const FILES = "https://storage.googleapis.com";

// Only scripts carrying this request's nonce run, so injected inline scripts are blocked.
// Styles stay 'unsafe-inline' because Chakra/Emotion inject them at runtime.
const contentSecurityPolicy = (nonce: string) =>
  [
    "default-src 'self'",
    `script-src 'self' 'nonce-${nonce}' 'strict-dynamic'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: ${FILES}`,
    "font-src 'self' data:",
    `connect-src 'self' ${API}${isDev ? " ws:" : ""}`,
    "frame-src 'self' blob:",
    "object-src 'self' blob:",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
  ].join("; ");

const handleLocale = createMiddleware(routing);

export default function proxy(request: NextRequest) {
  const nonce = Buffer.from(crypto.randomUUID()).toString("base64");
  const csp = contentSecurityPolicy(nonce);

  // Next reads the nonce from the request header while rendering
  request.headers.set("Content-Security-Policy", csp);
  const response = handleLocale(request);
  response.headers.set("Content-Security-Policy", csp);

  return response;
}

export const config = {
  // the second entry covers localized paths containing a dot, which the first one skips
  matcher: ["/((?!_next|.*\\..*).*)", "/(ru|uz)/:path*"],
};
