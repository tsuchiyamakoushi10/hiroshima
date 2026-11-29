/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { EntryBand } from "@/components/Parts";
import { Wave } from "@/components/SectionHead";
import StaffFace from "@/components/StaffFace";
import { STAFF, BRAND_LOGO, photoFor } from "@/lib/staff";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return STAFF.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const s = STAFF.find((x) => x.slug === slug);
  return s ? { title: `${s.initial}さん（${s.brand}）｜スタッフ紹介`, description: s.lead } : { title: "スタッフ紹介" };
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const s = STAFF.find((x) => x.slug === slug);
  if (!s) notFound();
  const others = STAFF.filter((x) => x.slug !== s.slug).slice(0, 4);

  return (
    <>
      <section className="sh">
        <img className="sh__bg" src={photoFor(s)} alt="" />
        <Wave style={{ bottom: -1, height: 160 }} />
        <div className="container sh__in">
          <nav aria-label="パンくずリスト" className="crumbs">
            <Link href="/">トップ</Link> / <Link href="/staff">スタッフ紹介</Link> / <span aria-current="page">{s.initial}さん</span>
          </nav>
          <div className="sh__card rv">
            <StaffFace s={s} size={150} />
            <div>
              <img className="sh__logo" src={BRAND_LOGO[s.brand].src} alt={s.brand} style={{ height: BRAND_LOGO[s.brand].h }} />
              <h1 className="sh__lead">{s.lead}</h1>
              <p className="sh__name">
                {s.initial}
                <small> さん</small>
              </p>
              <dl className="sh__prof">
                <div>
                  <dt>ブランド</dt>
                  <dd>{s.brand}</dd>
                </div>
                <div>
                  <dt>雇用形態</dt>
                  <dd>{s.employment}</dd>
                </div>
                <div>
                  <dt>店舗</dt>
                  <dd>{s.store}</dd>
                </div>
                {s.years ? (
                  <div>
                    <dt>勤務歴</dt>
                    <dd>{s.years}</dd>
                  </div>
                ) : null}
              </dl>
            </div>
          </div>
        </div>
      </section>

      <nav className="anchors" aria-label="インタビューの質問">
        <div className="container anchors__in">
          {s.qa.map((x, i) => (
            <a key={x.q} href={`#q${i + 1}`}>
              <span className="anchors__no">Q{i + 1}</span>
              <span>{x.q}</span>
            </a>
          ))}
        </div>
      </nav>

      <article className="narrow interview">
        {s.qa.map((x, i) => (
          <section key={x.q} id={`q${i + 1}`} className="qa rv">
            <h2>
              <span className="script">Q{i + 1}.</span>
              {x.q}
            </h2>
            {x.a.map((line, k) => (
              <p key={k}>{line}</p>
            ))}
            {i % 2 === 0 && i < s.qa.length - 1 ? <img className="qa__photo rv rv--zoom" src={photoFor(s, i + 1)} alt="" loading="lazy" /> : null}
          </section>
        ))}
        <p className="note">※ お名前はイニシャルで掲載しています。イラストはイメージで、写真は{s.brand}の店舗で撮影したものです（ご本人ではありません）。</p>
      </article>

      <section className="section container">
        <h2 className="subhead">
          <span className="en">Other Staff</span> ほかのスタッフ
        </h2>
        <div className="voices">
          {others.map((o) => (
            <Link key={o.slug} href={`/staff/${o.slug}`} className="vcard">
              <span className="vcard__top">
                <StaffFace s={o} size={96} />
                <span>
                  <span className="vcard__name">
                    {o.initial}
                    <small> さん</small>
                  </span>
                  <span className="vcard__role">
                    {o.brand}
                    <br />
                    {o.employment.split("／")[0]}
                  </span>
                </span>
              </span>
              <span className="vcard__lead">{o.lead}</span>
            </Link>
          ))}
        </div>
        <p className="center" style={{ marginTop: 40 }}>
          <Link href="/staff" className="btn btn--line">
            スタッフ紹介一覧へ →
          </Link>
        </p>
      </section>

      <EntryBand />
    </>
  );
}
