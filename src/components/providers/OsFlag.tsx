/**
 * Marks <html data-os="windows"> before the first paint, so the CSS can pick each device's main button (see ByDevice in
 * components/v2/ui). The desktop app runs on Windows only, so everyone else is offered Chat first; that is also what the
 * server sends. The `type` switch is Next's pattern for an inline script (docs: preventing-flash-before-hydration).
 */
const SCRIPT = `if(/Windows NT/i.test(navigator.userAgent))document.documentElement.setAttribute("data-os","windows")`;

export default function OsFlag() {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: SCRIPT }}
    />
  );
}
