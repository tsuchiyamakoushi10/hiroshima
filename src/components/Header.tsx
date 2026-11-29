import Link from "next/link";

export const NAV = [
  { href: "/about", label: "企業情報" },
  { href: "/business", label: "ブランド紹介" },
  { href: "/recruit", label: "ヒロシマの仕事" },
  { href: "/voice", label: "スタッフの声" },
];

export default function Header() {
  return (
    <header className="header">
      <Link href="/" className="header__brand">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt="HIROSHIMA" />
        <span>有限会社ヒロシマ</span>
      </Link>
      <nav className="header__nav" aria-label="メインメニュー">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href}>
            {n.label}
          </Link>
        ))}
        <Link href="/recruit/jobs" className="header__cta">
          採用情報 →
        </Link>
      </nav>
    </header>
  );
}
