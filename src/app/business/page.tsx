/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import SectionHead from "@/components/SectionHead";
import { AnchorNav, EntryBand } from "@/components/Parts";
import StoreList from "@/components/StoreList";
import { IceCream, Choux, Tea, Shop, Smile } from "@/components/Illust";
import { sec, heading, texts, Paras } from "@/lib/pages";
import company from "@content/company.json";
import stores from "@content/stores.json";
import site from "@content/site.json";

export const metadata: Metadata = {
  title: "事業案内",
  description: "サーティワン アイスクリーム、ビアードパパ、ゴンチャの3ブランドを51店舗運営するフランチャイズ企業です。ブランド紹介、フランチャイズの仕組み、店舗一覧、会社概要。",
};

const BRANDS = [
  { id: "baskin", key: "サーティワン アイスクリーム", logo: "/brands/baskin-robbins.png", logoH: 74, Ill: IceCream, photos: ["/photos/br-1095.jpg", "/photos/br-1040.jpg", "/photos/br-1085.jpg", "/photos/br-0979.jpg"], color: "#f7c9d1" },
  { id: "beardpapa", key: "ビアードパパ", logo: "/brands/beard-papa.png", logoH: 56, Ill: Choux, photos: ["/photos/bp-1195.jpg", "/photos/bp-1221.jpg", "/photos/bp-1247.jpg", "/photos/bp-1268.jpg"], color: "#f3e0c9" },
  { id: "gongcha", key: "ゴンチャ", logo: "/brands/gong-cha.png", logoH: 46, Ill: Tea, photos: ["/photos/gc-0898.jpg", "/photos/gc-0887.jpg", "/photos/gc-0925.jpg", "/photos/gc-0968.jpg"], color: "#f6d4d4" },
];

export default function Page() {
  const intro = texts(sec("business", "ページ導入"));
  const fc = texts(sec("business", "フランチャイズとは"));

  return (
    <>
      <PageHead en="Business" ja="事業案内" crumbs={[{ label: "事業案内" }]} photos={["/photos/br-1013.jpg", "/photos/bp-1230.jpg", "/photos/gc-0933.jpg"]} lead={<Paras text={intro} />} />

      <AnchorNav
        items={[
          { id: "brands", en: "Brands", label: "3つのブランド" },
          { id: "franchise", en: "Franchise", label: "フランチャイズとは" },
          { id: "stores", en: "Stores", label: "店舗一覧" },
          { id: "company", en: "Company", label: "会社概要" },
        ]}
      />

      {/* Brands */}
      <section className="section container" id="brands">
        <SectionHead en="Our Brands" ja="3つのブランド">
          扱っているものは違っても、
          <br />
          やっていることは同じです。
        </SectionHead>
        {BRANDS.map((b, i) => {
          const items = sec("business", b.key);
          const [name, count] = heading(items).split("｜");
          return (
            <article key={b.id} id={b.id} className={`bz${i % 2 ? " bz--rev" : ""}`}>
              <div className="bz__photos rv rv--zoom">
                {b.photos.map((p) => (
                  <img key={p} src={p} alt="" loading="lazy" />
                ))}
              </div>
              <div className="bz__body rv">
                <b.Ill className="bz__ill float" />
                <img className="bz__logo" src={b.logo} alt={name} style={{ height: b.logoH }} />
                <h3 className="bz__name">
                  {name}
                  <span className="bz__count" style={{ background: b.color }}>
                    {count}
                  </span>
                </h3>
                <Paras text={texts(items)} />
              </div>
            </article>
          );
        })}
      </section>

      {/* Franchise */}
      <section className="band band--pink" id="franchise">
        <div className="container">
          <SectionHead en="Franchise" ja="フランチャイズとは">
            <span className="nb">本部がブランドをつくり、</span>
            <br />
            <span className="nb">わたしたちがお店を運営します。</span>
          </SectionHead>
          <div className="fc rv" aria-label="フランチャイズの仕組み">
            <div className="fc__box">
              <span className="fc__label">ブランド本部</span>
              <div className="fc__logos">
                <img src="/brands/baskin-robbins.png" alt="サーティワン" />
                <img src="/brands/beard-papa.png" alt="ビアードパパ" />
                <img src="/brands/gong-cha.png" alt="ゴンチャ" />
              </div>
              <p>商品・レシピ・運営のノウハウ／新商品の企画・CM</p>
            </div>
            <div className="fc__arrow">
              <span>ノウハウ・商品を提供</span>
              <svg viewBox="0 0 60 24" aria-hidden="true">
                <path d="M0 12h54M46 4l8 8-8 8" fill="none" stroke="#c91c35" strokeWidth="1.6" />
              </svg>
            </div>
            <div className="fc__box fc__box--us">
              <span className="fc__label fc__label--red">有限会社ヒロシマ</span>
              <Shop className="fc__ill" />
              <p>{site.stores}店舗の運営／接客・商品づくり・スタッフの育成</p>
            </div>
            <div className="fc__arrow">
              <span>おいしい体験を届ける</span>
              <svg viewBox="0 0 60 24" aria-hidden="true">
                <path d="M0 12h54M46 4l8 8-8 8" fill="none" stroke="#c91c35" strokeWidth="1.6" />
              </svg>
            </div>
            <div className="fc__box">
              <span className="fc__label">お客様</span>
              <Smile className="fc__ill" />
              <p>来た時よりも、楽しい気分で</p>
            </div>
          </div>
          <div className="fc__text">
            <div className="rv">
              <Paras text={fc[0]} />
            </div>
            <div className="notice rv">
              <p className="notice__title">応募の前に、知っておいてほしいこと</p>
              <Paras text={fc[1]} />
            </div>
            <div className="rv">
              <Paras text={fc[2]} />
            </div>
          </div>
        </div>
      </section>

      {/* Stores */}
      <section className="section container" id="stores">
        <SectionHead en="Stores" ja="店舗一覧">
          埼玉・東京・千葉・茨城に、{stores.length}店舗。
        </SectionHead>
        <StoreList stores={stores} />
      </section>

      {/* Company */}
      <section className="section company" id="company">
        <div className="container company__in">
          <div>
            <SectionHead en="Company" ja="会社概要" />
            <img className="company__photo rv rv--zoom" src="/photos/br-1156.jpg" alt="サーティワンの店頭に立つスタッフ" loading="lazy" />
          </div>
          <table className="table rv">
            <tbody>
              {company.profile.map(([k, v]) => (
                <tr key={k}>
                  <th>{k}</th>
                  <td>{v}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <EntryBand />
    </>
  );
}
