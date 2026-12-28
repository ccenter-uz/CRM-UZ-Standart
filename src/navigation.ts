import { createNavigation } from "next-intl/navigation";
import { defineRouting } from "next-intl/routing";

export const locales = ["ru", "uz"];

export const routing = defineRouting({
  locales,
  // must be a real locale: "" rewrites /x to //x, which Next proxies to host "x" (SSRF + 500)
  defaultLocale: "uz",
  localePrefix: "always",
});

export const { Link, redirect, usePathname, useRouter } =
  createNavigation(routing);
