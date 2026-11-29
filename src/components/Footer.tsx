/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { NAV, ENTRY } from "@/lib/nav";
import site from "@content/site.json";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer__brands">
        <img src="/brands/baskin-robbins.png" alt="サーティワン アイスクリーム" style={{ height: 40 }} />
        <img src="/brands/beard-papa.png" alt="ビアードパパ" style={{ height: 36 }} />
        <img src="/brands/gong-cha.png" alt="ゴンチャ" style={{ height: 26 }} />
      </div>
      <div className="container footer__in">
        <div className="footer__brand">
          <Link href="/">
            <img src="/logo.png" alt="HIROSHIMA" />
          </Link>
          <p>
            有限会社ヒロシマ
            <br />
            {site.address}
            <br />
            TEL {site.tel}（代表）
          </p>
        </div>
        <nav className="footer__nav" aria-label="フッターメニュー">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <Link href={ENTRY.href}>{ENTRY.label}</Link>
          <Link href="/recruit#jobs">募集要項</Link>
          <Link href="/business#company">会社概要</Link>
          <Link href="/news">お知らせ</Link>
          <Link href="/privacy">プライバシーポリシー</Link>
        </nav>
      </div>
      <p className="footer__copy">© {new Date().getFullYear()} HIROSHIMA Co., Ltd.</p>
    </footer>
  );
}
