/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import SectionHead, { Wave } from "@/components/SectionHead";
import site from "@content/site.json";
import news from "@content/news.json";
import staff from "@content/staff.json";

const HERO = [
  { src: "/images/br-smile.jpg", pos: "34% 30%" },
  { src: "/images/gc-smile.jpg", pos: "42% 30%" },
  { src: "/images/bp-staff.jpg", pos: "50% 30%" },
  { src: "/images/gc-serve.jpg", pos: "72% 30%" },
];

const BRANDS = [
  { name: "サーティワン アイスクリーム", logo: "/brands/baskin-robbins.png", logoH: 68, alt: "BASKIN ROBBINS サーティワン", photo: "/images/br-ice.jpg", photoAlt: "アイスクリームをすくうスクープ", note: "1989年から。いまは33店舗。" },
  { name: "ビアードパパ", logo: "/brands/beard-papa.png", logoH: 50, alt: "beard papa", photo: "/images/bp-sugar.jpg", photoAlt: "シュークリームに粉糖をふる手元", note: "2001年から、いまは8店舗。" },
  { name: "ゴンチャ", logo: "/brands/gong-cha.png", logoH: 42, alt: "Gong cha 貢茶", photo: "/images/gc-pour.jpg", photoAlt: "ミルクティーを注いでいるところ", note: "2021年から、いまは10店舗。" },
];

const WORK = [
  { no: "01", title: "仕事内容", photo: "/images/gc-make.jpg", alt: "ドリンクをつくるスタッフ", text: "入社後はまず、店舗スタッフとして現場に立ちます。商品づくり、接客、レジ、清掃、在庫の管理。お店を回すために必要なことを、ひととおり覚えていただきます。" },
  { no: "02", title: "キャリアステップ", photo: "/images/br-two.jpg", alt: "店頭に並ぶ2人のスタッフ", text: "一般社員から、副店長、店長、アシスタントマネージャー、エリアマネージャー、統括マネージャーへ。店舗を「まかされる」立場への道すじが、はっきりしています。" },
  { no: "03", title: "教育体制", photo: "/images/br-talk.jpg", alt: "レジの前で先輩に教わるスタッフ", text: "入社される方の90%以上が、この業界の未経験者です。トレーナー、店長、各マネージャーが教育を担当し、ひとつずつ覚えていただきます。" },
];

export default function Home() {
  const latest = news[0];
  const voices = staff.filter((s) => s.top);
  return (
    <>
      <section className="hero">
        <Wave style={{ bottom: 0, height: 300 }} />
        <div className="hero__row">
          <div className="hero__copy">
            <h1>
              <span className="nb">笑顔をつくる、</span>
              <br />
              仕事。
            </h1>
            <p className="script hero__script">Make someone smile.</p>
            <p className="hero__text">
              アイスも、シューも、お茶も。
              <br />
              この街の「おいしい」を、{site.stores}店舗。
              <br />
              {site.staff}人のスタッフと一緒に、
              <br />
              毎日「おいしい」と「笑顔」を<span className="nb">お届けしています。</span>
            </p>
          </div>
          <div className="hero__visual">
            <img className="hero__bg" src="/images/br-two.jpg" alt="" />
            <span aria-hidden="true" className="hero__bokeh" style={{ left: "13%", top: "9%", width: 72, height: 72, opacity: 0.55 }} />
            <span aria-hidden="true" className="hero__bokeh" style={{ right: "11%", top: "42%", width: 54, height: 54, opacity: 0.6 }} />
            <div className="hero__slide" role="img" aria-label="3つのブランドで働くスタッフの笑顔">
              {HERO.map((h) => (
                <img key={h.src} src={h.src} alt="" style={{ objectPosition: h.pos }} />
              ))}
            </div>
          </div>
        </div>
        <svg aria-hidden="true" className="hero__ribbon" viewBox="0 0 1000 300" preserveAspectRatio="none">
          <path d="M-10 190C210 345 470 200 650 105S895 -15 986 34" fill="none" stroke="#c91c35" strokeWidth="1.8" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        </svg>
        <span aria-hidden="true" className="hero__ball" />
      </section>

      <div className="newsbar">
        <div className="container newsbar__in">
          <span className="newsbar__label">News</span>
          <Link href="/news" className="newsbar__item">
            <span>{latest.date.replace(/-/g, ".")}</span>
            <span>{latest.category}</span>
            <span>{latest.title}</span>
          </Link>
          <Link href="/news" className="more">
            一覧を見る →
          </Link>
        </div>
      </div>

      <section className="container about">
        <div className="about__main">
          <SectionHead en="About" ja="ヒロシマについて">
            「あの時が一番楽しかった」と、
            <br />
            思ってもらえる会社に。
          </SectionHead>
          <p style={{ fontSize: 14, maxWidth: 560 }}>
            スキルや知識を覚えることも、もちろん大切です。でもわたしたちが最後に目指しているのは、思いやりや気配りといった、どこに行っても通用する人になってもらうこと。いつかこの会社を離れたとしても、「あの経験が役に立った」と思い出してもらえたら。それが一番うれしいことです。
          </p>
          <p style={{ marginTop: 26 }}>
            <Link href="/about" className="more">
              私たちについて →
            </Link>
          </p>
        </div>
        <div className="about__side">
          <div className="figures">
            <div>
              <small>運営店舗数</small>
              <b>
                {site.stores}
                <span>店舗</span>
              </b>
            </div>
            <i aria-hidden="true" />
            <div>
              <small>スタッフ数</small>
              <b>
                {site.staff}
                <span>名</span>
              </b>
            </div>
          </div>
          <img className="town" src="/illust/town.png" alt="街並みのイラスト" />
          <div className="facts">
            <p>創業<b>1989年</b></p>
            <p>社員の平均勤続<b>7〜8年</b></p>
            <p>未経験スタート<b>90%以上</b></p>
            <p>オールスターズ受賞<b>3年連続</b></p>
          </div>
        </div>
      </section>

      <section className="brands">
        <Wave style={{ top: -60, height: 260, transform: "scaleX(-1)", opacity: 0.7 }} />
        <div className="container" style={{ position: "relative" }}>
          <SectionHead en="Our Brands" ja="ブランド紹介">
            3つのブランドを、運営しています。
          </SectionHead>
          <div className="grid3">
            {BRANDS.map((b) => (
              <Link key={b.name} href="/business" className="brand">
                <span className="brand__logo">
                  <img src={b.logo} alt={b.alt} style={{ height: b.logoH }} />
                </span>
                <span className="brand__name">{b.name}</span>
                <img className="brand__photo" src={b.photo} alt={b.photoAlt} />
                <span className="brand__note">{b.note}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="container work">
        <SectionHead en="Our Work" ja="ヒロシマの仕事">
          お店をまかされる人に、
          <br />
          なっていく。
        </SectionHead>
        <div className="grid3">
          {WORK.map((w) => (
            <Link key={w.no} href="/recruit" style={{ display: "block" }}>
              <img className="work__photo" src={w.photo} alt={w.alt} />
              <p className="work__title">
                <span className="script">{w.no}</span>
                <span>{w.title}</span>
              </p>
              <p className="work__text">{w.text}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="voice">
        <Wave style={{ bottom: 0, height: 280, opacity: 0.7 }} />
        <div className="container" style={{ position: "relative" }}>
          <SectionHead
            en="Staff Voice"
            ja="先輩の声"
            aside={
              <Link href="/voice" className="more">
                先輩の声一覧を見る →
              </Link>
            }
          >
            <span className="nb">「好き」が仕事になる。</span>
            <br />
            <span className="nb">ヒロシマで働く、</span>
            <span className="nb">先輩たちの想い。</span>
          </SectionHead>
          <div className="voices">
            {voices.map((s) => (
              <Link key={s.slug} href={`/voice/${s.slug}`} className="vcard">
                <span className="vcard__top">
                  {s.illust ? <img className="vcard__illust" src={s.illust} alt="" /> : <span className="vcard__blank" aria-hidden="true" />}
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

      <section className="recruit">
        <img className="recruit__bg" src="/images/gc-two.jpg" alt="" />
        <div className="container" style={{ position: "relative" }}>
          <SectionHead en="Recruit" ja="採用情報">
            「おいしい」「うれしい」「また来たい」。
            <br />
            その笑顔のそばに、あなたの仕事があります。
          </SectionHead>
          <div className="jobcards">
            <Link href="/recruit/jobs#fulltime" className="jobcard">
              <img src="/images/br-serve.jpg" alt="" />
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
            <Link href="/recruit/jobs#parttime" className="jobcard">
              <img src="/images/gc-counter.jpg" alt="" />
              <span>
                <span className="tag tag--navy">アルバイト・パート</span>
                <span className="jobcard__title">店舗スタッフ</span>
                <span className="jobcard__text">
                  <span className="nb">高校生・主婦（夫）歓迎</span>
                </span>
                <span className="jobcard__text">
                  <span className="nb">時給1,250円〜1,400円／</span>
                  <span className="nb">週2日・1日3時間〜</span>
                </span>
              </span>
            </Link>
          </div>
          <div className="recruit__cta">
            <Link href="/recruit" className="btn">
              採用情報を見る →
            </Link>
            <p className="tel">
              <span className="nb">採用に関するお問い合わせ</span>
              <a href={`tel:${site.recruitTel.replace(/-/g, "")}`} className="nb">
                {site.recruitTel}
              </a>
              <span className="nb">（担当：{site.recruitContact}）</span>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
