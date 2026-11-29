/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import SectionHead, { Wave } from "@/components/SectionHead";
import HeroSlider, { type Slide } from "@/components/HeroSlider";
import { CountUp } from "@/components/Motion";
import { PhotoMarquee, TextMarquee } from "@/components/Parts";
import { IceCream, Choux, Tea, Stairs, Book, Shop } from "@/components/Illust";
import StaffFace from "@/components/StaffFace";
import site from "@content/site.json";
import news from "@content/news.json";
import staff from "@content/staff.json";

const SLIDES: Slide[] = [
  { src: "/photos/br-1025.jpg", pos: "55% 35%", brand: "サーティワン アイスクリーム", caption: "コーンを手に、いらっしゃいませ。" },
  { src: "/photos/gc-0906.jpg", pos: "45% 35%", brand: "ゴンチャ", caption: "できたての一杯を、笑顔で。" },
  { src: "/photos/bp-1263.jpg", pos: "50% 30%", brand: "ビアードパパ", caption: "つくりたてのお店の前で。" },
  { src: "/photos/br-1165.jpg", pos: "50% 40%", brand: "サーティワン アイスクリーム", caption: "店頭で、今日の段取りを確認。" },
  { src: "/photos/gc-0954.jpg", pos: "50% 45%", brand: "ゴンチャ", caption: "いつものカウンターに、ふたりで。" },
];
const SUBS = ["/photos/bp-1195.jpg", "/photos/gc-0933.jpg", "/photos/br-1013.jpg", "/photos/gc-0898.jpg", "/photos/bp-1230.jpg", "/photos/br-1085.jpg"];

const BRANDS = [
  { id: "baskin", name: "サーティワン アイスクリーム", logo: "/brands/baskin-robbins.png", logoH: 64, photo: "/photos/br-1095.jpg", photoAlt: "アイスクリームをすくうスクープ", stores: 33, since: "1989", text: "常時32種類のアイスクリームで、選ぶ楽しさもお届けしています。", Ill: IceCream },
  { id: "beardpapa", name: "ビアードパパ", logo: "/brands/beard-papa.png", logoH: 48, photo: "/photos/bp-1230.jpg", photoAlt: "シュークリームに粉糖をふる手元", stores: 8, since: "2001", text: "「MAKE FOR YOU NOW」。作りたてにこだわっています。", Ill: Choux },
  { id: "gongcha", name: "ゴンチャ", logo: "/brands/gong-cha.png", logoH: 40, photo: "/photos/gc-0898.jpg", photoAlt: "ミルクティーを注いでいるところ", stores: 10, since: "2021", text: "厳選した茶葉と、その日の気分でつくる自分だけの一杯を。", Ill: Tea },
];

const WORK = [
  { no: "01", title: "仕事内容", href: "/recruit#work", photo: "/photos/gc-0894.jpg", alt: "ドリンクをつくるスタッフ", text: "商品づくり、接客、レジ、清掃、在庫の管理。お店を回すために必要なことを、ひととおり覚えていきます。", Ill: Shop },
  { no: "02", title: "キャリアステップ", href: "/recruit#career", photo: "/photos/br-1156.jpg", alt: "店頭に並ぶ2人のスタッフ", text: "一般社員から副店長、店長、エリアマネージャーへ。お店を「まかされる」立場への道すじがはっきりしています。", Ill: Stairs },
  { no: "03", title: "教育体制", href: "/recruit#education", photo: "/photos/br-1112.jpg", alt: "レジの前で先輩に教わるスタッフ", text: "入社される方の90%以上が未経験者。トレーナー、店長、マネージャーが、ひとつずつ教えます。", Ill: Book },
];

const GALLERY = ["/photos/br-1040.jpg", "/photos/gc-0965.jpg", "/photos/bp-1202.jpg", "/photos/br-1004.jpg", "/photos/gc-0925.jpg", "/photos/bp-1247.jpg", "/photos/br-1144.jpg", "/photos/gc-0887.jpg", "/photos/bp-1190.jpg", "/photos/br-1082.jpg"];

export default function Home() {
  const voices = staff.filter((s) => s.top);
  return (
    <>
      {/* ---------- Hero ---------- */}
      <section className="hero">
        <Wave className="hero__wave" style={{ bottom: 0, height: 320 }} />
        <div className="hero__row">
          <div className="hero__copy">
            <h1 className="hero__title">
              <span className="hero__line">
                <span>笑顔をつくる、</span>
              </span>
              <span className="hero__line">
                <span>仕事。</span>
              </span>
            </h1>
            <svg aria-hidden="true" className="hero__script" viewBox="0 0 420 90">
              <text x="6" y="64">
                Make someone smile.
              </text>
            </svg>
            <p className="hero__text">
              アイスも、シューも、お茶も。
              <br />
              この街の「おいしい」を、{site.stores}店舗。
              <br />
              {site.staff}人のスタッフと一緒に、
              <br />
              毎日「おいしい」と「笑顔」を<span className="nb">お届けしています。</span>
            </p>
            <div className="hero__btns">
              <Link href="/recruit" className="btn">
                採用情報を見る →
              </Link>
              <Link href="/about" className="more">
                ヒロシマの想い →
              </Link>
            </div>
          </div>
          <div className="hero__visual">
            <HeroSlider slides={SLIDES} subs={SUBS} />
          </div>
        </div>
        <svg aria-hidden="true" className="hero__ribbon" viewBox="0 0 1000 300" preserveAspectRatio="none">
          <path d="M-10 190C210 345 470 200 650 105S895 -15 986 34" fill="none" stroke="#c91c35" strokeWidth="1.8" vectorEffect="non-scaling-stroke" strokeLinecap="round" pathLength={1} />
        </svg>
        <span aria-hidden="true" className="hero__ball" />
        <a href="#news" className="scrolldown" aria-label="下へスクロール">
          <span>Scroll</span>
        </a>
      </section>

      {/* ---------- News ---------- */}
      <div className="newsbar" id="news">
        <div className="container newsbar__in">
          <span className="newsbar__label">News</span>
          <ul className="newsbar__list">
            {news.slice(0, 3).map((n) => (
              <li key={n.date + n.title}>
                <Link href="/news" className="newsbar__item">
                  <span>{n.date.replace(/-/g, ".")}</span>
                  <span className="newsbar__cat">{n.category}</span>
                  <span>{n.title}</span>
                </Link>
              </li>
            ))}
          </ul>
          <Link href="/news" className="more">
            一覧を見る →
          </Link>
        </div>
      </div>

      {/* ---------- About ---------- */}
      <section className="container about">
        <div className="about__main">
          <SectionHead en="Our Mind" ja="ヒロシマの想い">
            「あの時が一番楽しかった」と、
            <br />
            思ってもらえる会社に。
          </SectionHead>
          <p className="rv" style={{ maxWidth: 560 }}>
            スキルや知識を覚えることも、もちろん大切です。でもわたしたちが最後に目指しているのは、思いやりや気配りといった、どこに行っても通用する人になってもらうこと。いつかこの会社を離れたとしても、「あの経験が役に立った」と思い出してもらえたら。それが一番うれしいことです。
          </p>
          <p className="rv" style={{ marginTop: 26 }}>
            <Link href="/about" className="more">
              ヒロシマの想いを読む →
            </Link>
          </p>
        </div>
        <div className="about__side rv">
          <div className="figures">
            <div>
              <small>運営店舗数</small>
              <b>
                <CountUp to={site.stores} />
                <span>店舗</span>
              </b>
            </div>
            <i aria-hidden="true" />
            <div>
              <small>スタッフ数</small>
              <b>
                <CountUp to={site.staff} />
                <span>名</span>
              </b>
            </div>
          </div>
          <img className="town" src="/illust/town.png" alt="" />
          <div className="facts">
            <p>創業<b>1989年</b></p>
            <p>社員の平均勤続<b>7〜8年</b></p>
            <p>未経験スタート<b>90%以上</b></p>
            <p>オールスターズ受賞<b>3年連続</b></p>
          </div>
        </div>
      </section>

      <TextMarquee />

      {/* ---------- Brands ---------- */}
      <section className="brands">
        <Wave style={{ top: -60, height: 260, transform: "scaleX(-1)", opacity: 0.7 }} />
        <div className="container" style={{ position: "relative" }}>
          <SectionHead en="Our Brands" ja="ブランド紹介">
            3つのブランドを、運営しています。
          </SectionHead>
          <div className="grid3">
            {BRANDS.map((b, i) => (
              <Link key={b.id} href={`/business#${b.id}`} className="brand rv" style={{ transitionDelay: `${i * 120}ms` }}>
                <span className="brand__logo">
                  <img src={b.logo} alt={b.name} style={{ height: b.logoH }} />
                </span>
                <span className="brand__photo">
                  <img src={b.photo} alt={b.photoAlt} loading="lazy" />
                </span>
                <b.Ill className="brand__ill float" />
                <span className="brand__meta">
                  <span>
                    <span className="en">Since {b.since}</span>
                  </span>
                  <span>
                    <span className="en brand__num">{b.stores}</span>店舗
                  </span>
                </span>
                <span className="brand__note">{b.text}</span>
              </Link>
            ))}
          </div>
          <p className="center rv" style={{ marginTop: 50 }}>
            <Link href="/business" className="btn btn--line">
              事業案内を見る →
            </Link>
          </p>
        </div>
      </section>

      {/* ---------- Work ---------- */}
      <section className="container work">
        <SectionHead en="Our Work" ja="ヒロシマの仕事">
          お店をまかされる人に、
          <br />
          なっていく。
        </SectionHead>
        <div className="grid3">
          {WORK.map((w, i) => (
            <Link key={w.no} href={w.href} className="wcard rv" style={{ transitionDelay: `${i * 120}ms` }}>
              <span className="wcard__photo">
                <img src={w.photo} alt={w.alt} loading="lazy" />
              </span>
              <w.Ill className="wcard__ill" />
              <span className="wcard__title">
                <span className="script">{w.no}</span>
                <span>{w.title}</span>
              </span>
              <span className="wcard__text">{w.text}</span>
            </Link>
          ))}
        </div>
      </section>

      <PhotoMarquee photos={GALLERY} />

      {/* ---------- Staff ---------- */}
      <section className="voice">
        <Wave style={{ bottom: 0, height: 280, opacity: 0.7 }} />
        <div className="container" style={{ position: "relative" }}>
          <SectionHead
            en="Staff"
            ja="スタッフ紹介"
            aside={
              <Link href="/staff" className="more">
                スタッフ紹介を見る →
              </Link>
            }
          >
            <span className="nb">「好き」が仕事になる。</span>
            <br />
            <span className="nb">ヒロシマで働く、</span>
            <span className="nb">先輩たちの想い。</span>
          </SectionHead>
          <div className="voices">
            {voices.map((s, i) => (
              <Link key={s.slug} href={`/staff/${s.slug}`} className="vcard rv" style={{ transitionDelay: `${i * 100}ms` }}>
                <span className="vcard__top">
                  <StaffFace s={s} />
                  <span>
                    <span className="vcard__name">
                      {s.name.split(" ")[0]}
                      <small> さん</small>
                    </span>
                    <span className="vcard__role">
                      {s.brand}
                      <br />
                      {s.employment.split("／")[0]}
                    </span>
                  </span>
                </span>
                <span className="vcard__lead">{s.lead}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Recruit ---------- */}
      <section className="recruit">
        <img className="recruit__bg" src="/photos/gc-0947.jpg" alt="" loading="lazy" />
        <div className="container" style={{ position: "relative" }}>
          <SectionHead en="Recruit" ja="採用情報">
            「おいしい」「うれしい」「また来たい」。
            <br />
            その笑顔のそばに、あなたの仕事があります。
          </SectionHead>
          <div className="jobcards">
            <Link href="/recruit?type=fulltime#jobs" className="jobcard rv">
              <img src="/photos/br-1052.jpg" alt="" loading="lazy" />
              <span>
                <span className="tag tag--red">正社員</span>
                <span className="jobcard__title">店長候補</span>
                <span className="jobcard__text">
                  <span className="nb">サーティワン・ゴンチャ・</span>
                  <span className="nb">ビアードパパ</span>
                </span>
                <span className="jobcard__text">
                  <span className="nb">月給27万円〜</span>
                  <span className="nb">（固定残業代5万円を含む）</span>
                </span>
              </span>
            </Link>
            <Link href="/recruit?type=parttime#jobs" className="jobcard rv" style={{ transitionDelay: "120ms" }}>
              <img src="/photos/gc-0925.jpg" alt="" loading="lazy" />
              <span>
                <span className="tag tag--navy">アルバイト・パート</span>
                <span className="jobcard__title">店舗スタッフ</span>
                <span className="jobcard__text">
                  <span className="nb">高校生・主婦（夫）歓迎</span>
                </span>
                <span className="jobcard__text">
                  <span className="nb">時給1,230円〜1,400円／</span>
                  <span className="nb">週2日・1日3時間〜</span>
                </span>
              </span>
            </Link>
          </div>
          <div className="recruit__cta rv">
            <Link href="/recruit" className="btn">
              採用情報を見る →
            </Link>
            <Link href="/entry" className="btn btn--red">
              採用エントリー →
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
