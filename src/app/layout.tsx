import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { RevealObserver } from "@/components/Motion";
import site from "@content/site.json";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.SITE_URL ?? "https://example.com"),
  title: { default: site.title, template: `%s｜${site.name}` },
  description: site.description,
  openGraph: { images: ["/photos/br-1025.jpg"], locale: "ja_JP", type: "website", siteName: site.name },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja" suppressHydrationWarning>
      <head>
        {/* JS が動くときだけスクロール表示のアニメーションを有効にする。TOPの初回だけオープニングを流す */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){var h=document.documentElement;h.classList.add('js');try{if(location.pathname==='/'&&!sessionStorage.getItem('op')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)h.classList.add('op-run')}catch(e){}})()",
          }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Shippori+Mincho:wght@400;500;600&family=Cormorant+Garamond:ital,wght@1,500;1,600&family=Sacramento&family=Noto+Sans+JP:wght@400;500&display=swap"
        />
      </head>
      <body>
        <a href="#main" className="skip">
          本文へ移動
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <RevealObserver />
      </body>
    </html>
  );
}
