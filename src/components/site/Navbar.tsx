"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ByDevice, CHAT_URL, DownloadIcon } from "@/components/v2/ui";
import BrandLockup from "@/components/v2/BrandLockup";

const links = [
  { href: "/product", label: "Product" },
  { label: "Solutions", items: [
    { href: "/agentic-video-editing", label: "Agentic editing" },
    { href: "/ai-video-editor-for/youtubers", label: "YouTubers" },
    { href: "/ai-video-editor-for/podcasters", label: "Podcasters" },
    { href: "/ai-video-editor-for/short-form-creators", label: "Shorts and Reels" },
    { href: "/ai-video-editor-for-production-houses", label: "Production teams" },
  ] },
  { href: "/pricing", label: "Pricing" },
  { label: "Resources", items: [
    { href: "/blog", label: "Blog" },
    { href: "/about", label: "About Broll" },
    { href: "/download", label: "Downloads" },
  ] },
];

export default function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [panel, setPanel] = useState("");
  const nav = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  // Reading progress + condensed state. One rAF per frame at most.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      barRef.current?.style.setProperty("--p", String(p));
      setScrolled(window.scrollY > 12);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => {
    if (!open && !panel) return;
    function dismiss(event: Event) {
      if (event.target instanceof Node && !nav.current?.contains(event.target)) {
        setPanel("");
        setOpen(false);
      }
    }
    function onKey(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      nav.current?.querySelector<HTMLButtonElement>('button[aria-expanded="true"]')?.focus();
      setOpen(false);
      setPanel("");
    }
    window.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open, panel]);

  const action = "btn btn-sm min-h-10 rounded-full bg-ink px-4 text-sm text-bg hover:bg-white max-[370px]:px-2 max-[370px]:text-xs max-[370px]:[&>svg]:hidden sm:px-5";
  const item = "flex min-h-11 cursor-pointer items-center gap-1.5 px-3.5 text-[14px] font-medium text-[#c5c5cb] transition-colors hover:text-white aria-expanded:text-white aria-[current=page]:text-white";

  return (
    <header className={cn("sticky top-0 z-50 h-[76px] transition-colors duration-300", scrolled || open ? "bg-[#09090b]/90 backdrop-blur-2xl" : "bg-transparent")}>
      <nav
        ref={nav}
        aria-label="Main"
        className={cn(
          "relative mx-auto grid max-w-[1500px] grid-cols-[1fr_auto] items-center px-[5%] py-4 lg:grid-cols-[1fr_auto_1fr]",
          open && "bg-[#09090b]",
        )}
      >
        <Link href="/" aria-label="Broll AI home" onClick={() => {setPanel(""); setOpen(false);}} className="flex min-h-11 items-center justify-self-start max-[370px]:origin-left max-[370px]:scale-[0.85]">
          <BrandLockup icon={26} />
        </Link>
        <div className="hidden gap-1 lg:flex">
          {links.map((link) => link.items ? (
            <div key={link.label} className="relative" onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setPanel("");
            }}>
              <button type="button" className={item} aria-controls={link.label} aria-expanded={panel === link.label}
                onClick={() => setPanel(panel === link.label ? "" : link.label)}>
                {link.label}
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden><path d="m2 4 4 4 4-4" stroke="currentColor" strokeWidth="1.4" fill="none" /></svg>
              </button>
              <div id={link.label} hidden={panel !== link.label} className="absolute top-full left-0 mt-2 w-52 rounded-2xl border border-white/10 bg-[#16161d] p-1.5 shadow-2xl">
                {link.items.map(l => (
                  <Link key={l.href} href={l.href} className={cn(item, "rounded-xl hover:bg-white/5")} onClick={() => setPanel("")}>{l.label}</Link>
                ))}
              </div>
            </div>
          ) : (
            <Link key={link.href} href={link.href} aria-current={pathname === link.href ? "page" : undefined} className={item}>{link.label}</Link>
          ))}
        </div>
        <div className="flex items-center gap-1 justify-self-end sm:gap-3">
          <ByDevice
            desktop={<>
              <a href={CHAT_URL} className={cn(item, "hidden lg:flex")}>Chat ↗</a>
              <Link href="/download" className={action}><DownloadIcon />Download</Link>
            </>}
            other={<>
              <Link href="/download" className={cn(item, "hidden lg:flex")}>Download</Link>
              <a href={CHAT_URL} className={action}>Try Broll AI ↗</a>
            </>}
          />
          <button type="button" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}
            aria-controls="mobile-menu" onClick={() => setOpen(!open)} className="grid size-10 cursor-pointer place-items-center lg:hidden">
            <svg width="21" height="21" viewBox="0 0 24 24" aria-hidden><path d={open ? "M5 5L19 19M5 19L19 5" : "M2 8H22M2 16H22"} stroke="currentColor" strokeWidth="1.8" /></svg>
          </button>
        </div>
        <div hidden={!open} id="mobile-menu" data-lenis-prevent className="col-span-full max-h-[70dvh] overflow-y-auto border-t border-line py-2 lg:hidden">
          {links.map(link => link.items ? (
            <details key={link.label}>
              <summary className="cursor-pointer px-3.5 py-3 text-sm font-medium">{link.label}</summary>
              {link.items.map(l => <Link key={l.href} href={l.href} onClick={() => setOpen(false)} className={cn(item, "pl-8")}>{l.label}</Link>)}
            </details>
          ) : <Link key={link.href} href={link.href} onClick={() => setOpen(false)} className={item}>{link.label}</Link>)}
          <ByDevice desktop={<a href={CHAT_URL} className={item}>Chat ↗</a>} other={<Link href="/download" className={item}>Download</Link>} />
        </div>
        <div ref={barRef} aria-hidden className="scroll-progress pointer-events-none absolute inset-x-0 -bottom-px h-px overflow-hidden rounded-full" />
      </nav>
    </header>
  );
}
