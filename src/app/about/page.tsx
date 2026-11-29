/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import SectionHead, { Wave } from "@/components/SectionHead";
import { AnchorNav, EntryBand, PhotoMarquee, Split } from "@/components/Parts";
import { CountUp } from "@/components/Motion";
import { sec, heading, texts, Paras } from "@/lib/pages";
import company from "@content/company.json";
import site from "@content/site.json";
import message from "@content/message.json";

export const metadata: Metadata = {
  title: "ヒロシマの想い",
  description: "来た時よりも、楽しい気分で。有限会社ヒロシマが大切にしている使命・目指す姿・4つの価値観と、1989年からの歩みをご紹介します。代表挨拶も掲載しています。",
};

const VALUES = [
  { key: "VALUE 01", photo: "/photos/br-1165.jpg" },
  { key: "VALUE 02", photo: "/photos/gc-0965.jpg" },
  { key: "VALUE 03", photo: "/photos/bp-1202.jpg" },
  { key: "VALUE 04", photo: "/photos/br-1004.jpg" },
];

export default function Page() {
  const intro = texts(sec("about", "ページ導入"));
  const mission = sec("about", "MISSION｜わたしたちの使命");
  const vision = sec("about", "VISION｜目指す姿");
  const valueIntro = texts(sec("about", "VALUE｜大切にしている4つのこと"));

  return (
    <>
      <PageHead en="Our Mind" ja="ヒロシマの想い" crumbs={[{ label: "ヒロシマの想い" }]} photos={["/photos/br-1025.jpg", "/photos/gc-0906.jpg", "/photos/bp-1263.jpg"]} lead={<Paras text={intro} />} />

      <AnchorNav
        items={[
          { id: "mission", en: "Mission", label: "使命" },
          { id: "vision", en: "Vision", label: "目指す姿" },
          { id: "value", en: "Value", label: "大切にしていること" },
          { id: "numbers", en: "Numbers", label: "数字で見る" },
          { id: "history", en: "History", label: "あゆみ" },
          { id: "message", en: "Message", label: "代表挨拶" },
        ]}
      />

      {/* Mission */}
      <section className="section container" id="mission">
        <SectionHead en="Mission" ja="わたしたちの使命" />
        <Split photo="/photos/br-1052.jpg" sub="/photos/gc-0933.jpg" alt="カウンター越しにアイスを手渡すスタッフ">
          <h2 className="catch">{heading(mission)}</h2>
          <Paras text={texts(mission)} />
        </Split>
      </section>

      {/* Vision */}
      <section className="section container" id="vision">
        <SectionHead en="Vision" ja="目指す姿" />
        <Split photo="/photos/gc-0947.jpg" sub="/photos/br-1112.jpg" alt="店頭に並ぶゴンチャのスタッフ" reverse>
          <h2 className="catch">{heading(vision)}</h2>
          <Paras text={texts(vision)} />
        </Split>
      </section>

      {/* Value */}
      <section className="band band--pink" id="value">
        <div className="container">
          <SectionHead en="Value" ja="大切にしている4つのこと">
            フランチャイズは、どこがやっても同じ──
            <br />
            ではありません。
          </SectionHead>
          <div className="lead-box rv">
            <Paras text={valueIntro} />
          </div>
          <div className="values">
            {VALUES.map((v, i) => {
              const items = sec("about", v.key);
              const [no, ...rest] = heading(items).split(". ");
              return (
                <article key={v.key} className="value rv" style={{ transitionDelay: `${(i % 2) * 120}ms` }}>
                  <div className="value__media">
                    <img src={v.photo} alt="" loading="lazy" />
                  </div>
                  <div className="value__body">
                    <p className="value__no">
                      <span className="en">Value</span>
                      <span className="script">{no}</span>
                    </p>
                    <h3>{rest.join(". ")}</h3>
                    <Paras text={texts(items)} />
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="section container" id="numbers">
        <SectionHead en="Numbers" ja="数字で見るヒロシマ" />
        <div className="nums">
          <div className="num rv">
            <small>運営店舗数</small>
            <b>
              <CountUp to={site.stores} />
              <span>店舗</span>
            </b>
            <p>サーティワン33／ビアードパパ8／ゴンチャ10</p>
          </div>
          <div className="num rv">
            <small>スタッフ数</small>
            <b>
              <CountUp to={site.staff} />
              <span>名</span>
            </b>
            <p>正社員70名／アルバイト・パート860名</p>
          </div>
          <div className="num rv">
            <small>創業</small>
            <b>
              <CountUp to={1989} />
              <span>年</span>
            </b>
            <p>北戸田ジャスコ店から</p>
          </div>
          <div className="num rv">
            <small>社員の平均勤続年数</small>
            <b>
              7〜8<span>年</span>
            </b>
            <p>長く続けやすい環境です</p>
          </div>
          <div className="num rv">
            <small>未経験からのスタート</small>
            <b>
              <CountUp to={90} />
              <span>%以上</span>
            </b>
            <p>ほとんどの人が未経験から</p>
          </div>
          <div className="num rv">
            <small>サーティワン オールスターズ</small>
            <b>
              <CountUp to={3} />
              <span>年連続</span>
            </b>
            <p>2023・2024・2025年に受賞</p>
          </div>
        </div>
        <div className="women rv">
          <p>
            スタッフの<b className="en">約9割</b>が女性です。
            <br />
            学生さんも、主婦（夫）の方も、年代も働き方もさまざまな人が集まっています。
          </p>
        </div>
      </section>

      <PhotoMarquee photos={["/photos/br-1013.jpg", "/photos/gc-0887.jpg", "/photos/bp-1176.jpg", "/photos/br-1085.jpg", "/photos/gc-0996.jpg", "/photos/bp-1221.jpg", "/photos/br-0979.jpg", "/photos/gc-0970.jpg"]} reverse />

      {/* History */}
      <section className="section history" id="history">
        <Wave style={{ top: 0, height: 220, transform: "scaleY(-1)", opacity: 0.6 }} />
        <div className="container" style={{ position: "relative" }}>
          <SectionHead en="History" ja="ヒロシマのあゆみ">
            北戸田の1号店から、
            <br />
            {site.stores}店舗へ。
          </SectionHead>
          <ol className="timeline">
            {company.history.map(([year, text], i) => (
              <li key={year} className="rv" style={{ transitionDelay: `${(i % 3) * 80}ms` }}>
                <span className="timeline__year en">{year.replace("年", "")}</span>
                <span className="timeline__dot" aria-hidden="true" />
                <p>{text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Message */}
      <section className="section container" id="message">
        <div className="msg rv">
          <div className="msg__side">
            <p className="msg__en">Message</p>
            <p className="msg__ja">代表挨拶</p>
            <img className="msg__logo" src="/logo.png" alt="" />
          </div>
          <div className="msg__body">
            <h2 className="msg__title">{message.title}</h2>
            {message.body.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
            <p className="msg__sign">
              <span>有限会社ヒロシマ　{message.position}</span>
              <span className="msg__name">{message.name}</span>
            </p>
          </div>
        </div>
      </section>

      <EntryBand />
    </>
  );
}
