/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import SectionHead from "@/components/SectionHead";
import { AnchorNav, EntryBand } from "@/components/Parts";
import StaffFace from "@/components/StaffFace";
import { STAFF, BRAND_LOGO, photoFor } from "@/lib/staff";

export const metadata: Metadata = {
  title: "スタッフ紹介",
  description: "サーティワン、ゴンチャで働く社員・アルバイトのスタッフに、きっかけや働いてみての感想、お店の人間関係を聞きました。",
};

const GROUPS = [
  { id: "fulltime", en: "Full-time", label: "社員", test: (e: string) => e.startsWith("社員") },
  { id: "parttime", en: "Part-time", label: "アルバイト・パート", test: (e: string) => !e.startsWith("社員") },
];

export default function Page() {
  return (
    <>
      <PageHead
        en="Staff"
        ja="スタッフ紹介"
        crumbs={[{ label: "スタッフ紹介" }]}
        photos={["/photos/gc-0954.jpg", "/photos/br-1165.jpg"]}
        lead={
          <>
            <span className="ph__catch">「好き」が仕事になる。</span>
            <span className="nb">ヒロシマで働く先輩たちに、</span>
            <span className="nb">きっかけや働いてみての感想を聞きました。</span>
          </>
        }
      />

      <AnchorNav items={GROUPS.map((g) => ({ id: g.id, en: g.en, label: g.label }))} />

      {GROUPS.map((g) => (
        <section key={g.id} className="section container" id={g.id}>
          <SectionHead en={g.en} ja={g.label} />
          <div className="staffgrid">
            {STAFF.filter((s) => g.test(s.employment)).map((s, i) => (
              <Link key={s.slug} href={`/staff/${s.slug}`} className="scard rv" style={{ transitionDelay: `${(i % 4) * 90}ms` }}>
                <span className="scard__photo">
                  <img src={photoFor(s)} alt="" loading="lazy" />
                  <img className="scard__logo" src={BRAND_LOGO[s.brand].src} alt={s.brand} style={{ height: BRAND_LOGO[s.brand].h }} />
                </span>
                <span className="scard__face">
                  <StaffFace s={s} size={104} />
                </span>
                <span className="scard__lead">{s.lead}</span>
                <span className="scard__name">
                  {s.initial}
                  <small> さん</small>
                </span>
                <span className="scard__role">
                  {s.brand}・{s.employment}
                  <br />
                  {s.store}
                </span>
                <span className="scard__more">Read more →</span>
              </Link>
            ))}
          </div>
        </section>
      ))}

      <p className="container note center" style={{ marginBottom: 60 }}>
        ※ お名前はイニシャルで掲載しています。イラストはイメージで、写真は各ブランドの店舗で撮影したものです（ご本人ではありません）。
      </p>

      <EntryBand />
    </>
  );
}
