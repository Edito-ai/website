"use client";

import { useLayoutEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Marks <html data-os="windows">, so the CSS can pick each device's main button (see ByDevice in components/v2/ui). The
 * desktop app runs on Windows only, so everyone else is offered Chat first; that is also what the server sends.
 *
 * Set twice on purpose. The inline script does it before the first paint (Next's pattern; docs:
 * preventing-flash-before-hydration). The effect does it again once React runs: when something edits the page first (a
 * browser extension, a translator), React rebuilds it and clears <html>'s extra attributes, and a Windows PC got "Open Chat".
 */
const SCRIPT = `if(/Windows NT/i.test(navigator.userAgent))document.documentElement.setAttribute("data-os","windows")`;

export default function OsFlag() {
  const pathname = usePathname();
  useLayoutEffect(() => {
    if (/Windows NT/i.test(navigator.userAgent)) document.documentElement.setAttribute("data-os", "windows");
  }, [pathname]);

  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: SCRIPT }}
    />
  );
}
