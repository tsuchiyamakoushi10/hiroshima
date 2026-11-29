"use client";
/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, ENTRY } from "@/lib/nav";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [open]);

  const active = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
    <header className={`header${scrolled ? " is-scrolled" : ""}`}>
      <Link href="/" className="header__brand">
        <img src="/logo.png" alt="HIROSHIMA" />
        <span>有限会社ヒロシマ</span>
      </Link>
      <nav className="header__nav" aria-label="メインメニュー">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className={active(n.href) ? "is-active" : ""}>
            <span className="header__en">{n.en}</span>
            {n.label}
          </Link>
        ))}
      </nav>
      <Link href={ENTRY.href} className="header__cta">
        <span className="header__en">Entry</span>
        {ENTRY.label}
      </Link>
      <button type="button" className={`burger${open ? " is-open" : ""}`} aria-label={open ? "メニューを閉じる" : "メニューを開く"} aria-expanded={open} aria-controls="drawer" onClick={() => setOpen((v) => !v)}>
        <span />
        <span />
        <span />
        <em>{open ? "Close" : "Menu"}</em>
      </button>
    </header>
    {/* ヘッダーは backdrop-filter で固定配置の基準になってしまうため、メニューはヘッダーの外に置く */}
      <div id="drawer" className={`drawer${open ? " is-open" : ""}`} aria-hidden={!open}>
        <img className="drawer__photo" src="/photos/br-1165.jpg" alt="" />
        <nav className="drawer__nav" aria-label="メニュー">
          <Link href="/" tabIndex={open ? 0 : -1}>
            <span className="header__en">Top</span>トップ
          </Link>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} tabIndex={open ? 0 : -1}>
              <span className="header__en">{n.en}</span>
              {n.label}
            </Link>
          ))}
          <Link href={ENTRY.href} className="btn btn--red" tabIndex={open ? 0 : -1}>
            {ENTRY.label} →
          </Link>
        </nav>
      </div>
    </>
  );
}
