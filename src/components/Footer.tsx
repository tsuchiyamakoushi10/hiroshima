import Link from "next/link";
import { NAV } from "./Header";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__in">
        <Link href="/" className="footer__brand">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.png" alt="HIROSHIMA" />
          <span>
            有限会社ヒロシマ
            <br />
            埼玉県戸田市新曽2245 コルメキッサアスカ2F
          </span>
        </Link>
        <nav className="footer__nav" aria-label="フッターメニュー">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <Link href="/recruit/jobs">採用情報</Link>
          <Link href="/company">会社概要</Link>
          <Link href="/privacy">プライバシーポリシー</Link>
        </nav>
        <span>© 有限会社ヒロシマ</span>
      </div>
    </footer>
  );
}
