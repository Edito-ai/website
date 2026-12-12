"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Marks <html data-os="desktop"> on Windows and Mac computers, so the CSS can pick each device's main button (see ByDevice in components/v2/ui). The
 * desktop app runs on Windows and Mac, so everyone else is offered Chat first; that is also what the server sends.
 * An iPad calls itself "Macintosh" too; its touch screen is what tells it apart.
 *
 * Set twice on purpose. The inline script does it before the first paint (Next's pattern; docs:
 * preventing-flash-before-hydration). The effect does it again once React runs: when something edits the page first (a
 * browser extension, a translator), React rebuilds it and clears <html>'s extra attributes, and a Windows PC got "Open Chat".
 */
const IS_DESKTOP = `/Windows NT/i.test(navigator.userAgent)||(/Macintosh/i.test(navigator.userAgent)&&navigator.maxTouchPoints<2)`;
const SCRIPT = `if(${IS_DESKTOP})document.documentElement.setAttribute("data-os","desktop")`;

export default function OsFlag() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    const ua = navigator.userAgent;
    if (/Windows NT/i.test(ua) || (/Macintosh/i.test(ua) && navigator.maxTouchPoints < 2))
      document.documentElement.setAttribute("data-os", "desktop");
  }, [pathname]);

  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: SCRIPT }}
    />
  );
}
