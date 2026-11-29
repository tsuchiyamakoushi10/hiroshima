/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import SectionHead, { Wave } from "@/components/SectionHead";
import { AnchorNav, EntryBand, Split } from "@/components/Parts";
import JobSearch from "@/components/JobSearch";
import * as I from "@/components/Illust";
import { sec, heading, texts, Paras } from "@/lib/pages";
import { JOBS, COMMON, UPDATED } from "@/lib/jobs";
import site from "@content/site.json";

export const metadata: Metadata = {
  title: "採用情報",
  description: "サーティワン・ビアードパパ・ゴンチャの店舗で働く仲間を募集しています。採用理念、仕事内容、キャリア、福利厚生、募集要項（検索）をご覧いただけます。",
};

type Benefit = { Ill: (p: { className?: string }) => React.ReactNode; title: string; text: string; for: ("正社員" | "アルバイト")[] };

const BENEFITS: Benefit[] = [
  { Ill: I.IcShield, title: "社会保険完備", text: "厚生年金、健康保険、雇用保険、労災保険に加入します。", for: ["正社員"] },
  { Ill: I.IcTrain, title: "交通費支給", text: "正社員は公共交通機関の交通費を全額支給。アルバイト・パートは月1万円まで（他店の応援時は別途全額）。車・バイクは1kmあたり15円。", for: ["正社員", "アルバイト"] },
  { Ill: I.IcCoupon, title: "従業員割引", text: "サーティワンもゴンチャも、お得に。スタッフの間では「ヒロシマ割」と呼ばれています。", for: ["正社員", "アルバイト"] },
  { Ill: I.IcShirt, title: "制服貸与", text: "お店の制服をお貸しします（ゴンチャはズボンと靴を各自でご用意ください）。", for: ["正社員", "アルバイト"] },
  { Ill: I.IcBonus, title: "賞与 年2回", text: "9月と3月。基本給の0.5か月分が基準で、業績や勤務実績などにより決まります。", for: ["正社員"] },
  { Ill: I.IcCalendar, title: "年間休日110日", text: "有給休暇は入社6か月後に10日。夏期2日・冬期3日は有給休暇として取得します。", for: ["正社員"] },
  { Ill: I.IcFamily, title: "家族手当", text: "配偶者5,000円、お子さま1人につき3,000円。副店長手当（一律1万円）、店長手当もあります。", for: ["正社員"] },
  { Ill: I.IcHouse, title: "住宅補助", text: "会社都合で引越しを伴う転勤になった場合、2年間の住宅補助があります。", for: ["正社員"] },
  { Ill: I.IcTraining, title: "研修制度", text: "トレーナーや店長によるOJT。ブランド本部の店長研修に参加することもあります。", for: ["正社員", "アルバイト"] },
  { Ill: I.IcUp, title: "能力給・各種手当", text: "評価に応じた能力給、他店への応援手当、早朝手当（一部店舗）、残業・深夜手当（25%増し）。", for: ["アルバイト"] },
  { Ill: I.IcClock, title: "1日3時間からOK", text: "週2日（ゴンチャは週3日）から。高校生も働けます（18歳未満は残業・深夜なし）。", for: ["アルバイト"] },
];

const FLOW = [
  { no: "01", title: "エントリー", text: "フォームまたはお電話でご応募ください。まずは話を聞くだけでも大丈夫です。" },
  { no: "02", title: "面接", text: "ご希望の店舗やブランド、働き方をうかがいます。" },
  { no: "03", title: "採否のご連絡", text: "面接後3日以内にご連絡します（アルバイトはショートメール）。" },
  { no: "04", title: "研修スタート", text: "トレーナーと一緒に、ひとつずつ覚えていきます。" },
];

export default function Page() {
  const intro = sec("recruit", "ページ導入");
  const work = sec("recruit", "仕事内容");
  const career = sec("recruit", "キャリアステップ");
  const edu = sec("recruit", "教育体制");
  const env = sec("recruit", "働く環境");
  const person = sec("recruit", "求める人物像");
  const steps = (career.find((x) => x.kind === "steps")?.text ?? "").split("→").map((s) => s.trim());

  return (
    <>
      <PageHead
        en="Recruit"
        ja="採用情報"
        crumbs={[{ label: "採用情報" }]}
        photos={["/photos/br-1144.jpg", "/photos/gc-0960.jpg", "/photos/bp-1260.jpg"]}
        lead={
          <>
            <span className="ph__catch">{heading(intro)}</span>
            <Paras text={texts(intro)} />
          </>
        }
      >
        <div className="ph__btns">
          <Link href="#jobs" className="btn">
            募集要項を探す →
          </Link>
          <Link href="/entry" className="btn btn--red">
            採用エントリー →
          </Link>
        </div>
      </PageHead>

      <AnchorNav
        items={[
          { id: "philosophy", en: "Philosophy", label: "採用理念" },
          { id: "work", en: "Work", label: "仕事内容" },
          { id: "career", en: "Career", label: "キャリア・教育" },
          { id: "benefits", en: "Benefits", label: "福利厚生" },
          { id: "jobs", en: "Jobs", label: "募集要項" },
          { id: "flow", en: "Flow", label: "応募の流れ" },
        ]}
      />

      {/* 採用理念 */}
      <section className="section philosophy" id="philosophy">
        <div className="container">
          <SectionHead en="Philosophy" ja="採用理念" />
          <div className="philo rv">
            <I.Hands className="philo__ill float" />
            <p className="philo__catch">
              <span className="nb">「好き」な気持ちさえあれば、</span>
              <span className="nb">あとは入ってから覚えられる。</span>
            </p>
            <div className="philo__text">
              <Paras text={texts(person)} />
            </div>
          </div>
          <div className="philo__points">
            <div className="ppoint rv">
              <I.IceCream className="ppoint__ill" />
              <h3>ブランドが好きな人</h3>
              <p>サーティワン、ビアードパパ、ゴンチャ。どれでもかまいません。</p>
            </div>
            <div className="ppoint rv" style={{ transitionDelay: "120ms" }}>
              <I.Team className="ppoint__ill" />
              <h3>みんなで動ける人</h3>
              <p>得意なことを持ち寄り、苦手なところは誰かがカバーします。</p>
            </div>
            <div className="ppoint rv" style={{ transitionDelay: "240ms" }}>
              <I.Stairs className="ppoint__ill" />
              <h3>お店をまかされたい人</h3>
              <p>やってみたいという方には、早い段階で任せられる環境です。</p>
            </div>
          </div>
        </div>
      </section>

      {/* 仕事内容 */}
      <section className="section container" id="work">
        <SectionHead en="Work" ja="仕事内容">
          {heading(work)}
        </SectionHead>
        <Split photo="/photos/gc-0894.jpg" sub="/photos/br-1013.jpg" alt="ドリンクをつくるゴンチャのスタッフ">
          <Paras text={texts(work)} />
        </Split>
        <div className="pros">
          <div className="pros__card pros__card--good rv">
            <p className="pros__label">
              <I.Smile className="pros__ill" />
              楽しさ
            </p>
            <Paras text={texts(work, "楽しさ")} />
          </div>
          <div className="pros__card rv" style={{ transitionDelay: "120ms" }}>
            <p className="pros__label">
              <I.Bolt className="pros__ill" />
              大変さ
            </p>
            <Paras text={texts(work, "大変さ")} />
          </div>
        </div>
      </section>

      {/* キャリア・教育 */}
      <section className="band band--pink" id="career">
        <div className="container">
          <SectionHead en="Career" ja="キャリアステップ">
            {heading(career)}
          </SectionHead>
          <ol className="ladder rv">
            {steps.map((s, i) => (
              <li key={s} style={{ "--i": i } as React.CSSProperties}>
                <span className="ladder__no en">{String(i + 1).padStart(2, "0")}</span>
                <span className="ladder__name">{s}</span>
              </li>
            ))}
          </ol>
          <div className="lead-box rv">
            <Paras text={texts(career)} />
          </div>
          <div id="education" className="edu">
            <Split photo="/photos/br-1112.jpg" sub="/photos/bp-1186.jpg" alt="レジの前で先輩に教わるスタッフ" reverse>
              <p className="kicker">
                <span className="en">Education</span> 教育体制
              </p>
              <h3 className="catch">{heading(edu)}</h3>
              <Paras text={texts(edu)} />
              <div className="edu__stats">
                <p>
                  <b className="en">90%</b>
                  <span>以上が未経験から</span>
                </p>
                <p>
                  <b className="en">7〜8</b>
                  <span>年 社員の平均勤続</span>
                </p>
              </div>
            </Split>
          </div>
        </div>
      </section>

      {/* 働く環境 */}
      <section className="section container">
        <SectionHead en="Environment" ja="働く環境について" />
        <div className="envgrid">
          <div className="rv">
            <img src="/photos/br-1004.jpg" alt="お客様にメニューを案内するスタッフ" loading="lazy" />
            <Paras text={texts(env)[0]} />
          </div>
          <div className="notice rv">
            <p className="notice__title">事前にお伝えしておきたいこと</p>
            <Paras text={texts(env)[1]} />
          </div>
        </div>
      </section>

      {/* 福利厚生 */}
      <section className="section benefits-wrap" id="benefits">
        <Wave style={{ top: 0, height: 200, transform: "scaleY(-1)", opacity: 0.6 }} />
        <div className="container" style={{ position: "relative" }}>
          <SectionHead en="Benefits" ja="福利厚生・待遇">
            長く、安心して働けるように。
          </SectionHead>
          <ul className="benefits">
            {BENEFITS.map((b, i) => (
              <li key={b.title} className="benefit rv" style={{ transitionDelay: `${(i % 4) * 80}ms` }}>
                <b.Ill className="benefit__icon" />
                <h3>{b.title}</h3>
                <p className="benefit__tags">
                  {b.for.map((f) => (
                    <span key={f} className={`tag ${f === "正社員" ? "tag--red" : "tag--navy"}`}>
                      {f}
                    </span>
                  ))}
                </p>
                <p className="benefit__text">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 募集要項 */}
      <section className="section container" id="jobs">
        <SectionHead en="Jobs" ja="募集要項を探す">
          ブランド・エリア・働き方から、
          <br />
          あなたに合う募集を探せます。
        </SectionHead>
        <JobSearch jobs={JOBS} common={COMMON} updated={UPDATED} />
      </section>

      {/* 応募の流れ */}
      <section className="section container" id="flow">
        <SectionHead en="Flow" ja="応募の流れ" />
        <ol className="flow">
          {FLOW.map((f, i) => (
            <li key={f.no} className="rv" style={{ transitionDelay: `${i * 100}ms` }}>
              <span className="script">{f.no}</span>
              <h3>{f.title}</h3>
              <p>{f.text}</p>
            </li>
          ))}
        </ol>
        <p className="center note" style={{ marginTop: 20 }}>
          お電話でのご応募・ご質問は {site.recruitTel}（担当：{site.recruitContact}）まで。
        </p>
      </section>

      <EntryBand />
    </>
  );
}
