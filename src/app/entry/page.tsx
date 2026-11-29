/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Form, { type Field } from "@/components/Form";
import { JOBS } from "@/lib/jobs";
import site from "@content/site.json";

export const metadata: Metadata = {
  title: "採用エントリー",
  description: "有限会社ヒロシマの採用エントリーフォームです。正社員・アルバイト・パートのご応募はこちらから。",
};

const FIELDS: Field[] = [
  {
    kind: "radio",
    name: "type",
    label: "希望の雇用形態",
    required: true,
    options: [
      { value: "正社員", label: "正社員" },
      { value: "アルバイト・パート", label: "アルバイト・パート" },
      { value: "未定（話を聞いてから）", label: "まだ決めていない" },
    ],
  },
  { kind: "select", name: "job", label: "希望の求人", options: JOBS.map((j) => ({ value: j.id, label: `${j.type === "fulltime" ? "【正社員】" : "【アルバイト】"}${j.title}` })) },
  {
    kind: "radio",
    name: "brand",
    label: "希望ブランド",
    options: ["サーティワン", "ビアードパパ", "ゴンチャ", "どこでも"].map((v) => ({ value: v, label: v })),
  },
  { kind: "text", name: "store", label: "希望の店舗・エリア", placeholder: "例：川口駅の近く、イオンモール成田店" },
  { kind: "text", name: "name", label: "お名前", required: true, autoComplete: "name", placeholder: "例：広島 花子" },
  { kind: "text", name: "kana", label: "ふりがな", required: true, placeholder: "例：ひろしま はなこ" },
  { kind: "tel", name: "tel", label: "電話番号", required: true, autoComplete: "tel", placeholder: "例：090-1234-5678" },
  { kind: "email", name: "email", label: "メールアドレス", autoComplete: "email", placeholder: "例：hanako@example.com" },
  {
    kind: "radio",
    name: "student",
    label: "高校生ですか？",
    options: [
      { value: "高校生", label: "はい（高校生）" },
      { value: "高校生ではない", label: "いいえ" },
    ],
  },
  { kind: "textarea", name: "message", label: "ご質問・ご希望（勤務日数・時間帯など）", placeholder: "例：週3日、平日の夕方から働きたいです。" },
];

export default function Page() {
  const tel = site.recruitTel.replace(/-/g, "");
  return (
    <>
      <PageHead
        en="Entry"
        ja="採用エントリー"
        crumbs={[{ href: "/recruit", label: "採用情報" }, { label: "採用エントリー" }]}
        photos={["/photos/br-1052.jpg", "/photos/gc-0907.jpg"]}
        lead={
          <>
            <span className="nb">応募するかどうかは、</span>
            <span className="nb">話を聞いてから決めていただいて構いません。</span>
            <br />
            <span className="nb">入力は3分ほどで終わります。</span>
          </>
        }
      />
      <section className="section container formwrap">
        <aside className="formside rv">
          <ol className="steps3">
            <li className="is-on">
              <span className="en">01</span>エントリー
            </li>
            <li>
              <span className="en">02</span>面接
            </li>
            <li>
              <span className="en">03</span>採否のご連絡
            </li>
          </ol>
          <div className="telbox">
            <p>お電話でも受け付けています</p>
            <a href={`tel:${tel}`} className="en">
              {site.recruitTel}
            </a>
            <p className="note">担当：{site.recruitContact}</p>
          </div>
          <p className="note">
            募集の内容は<Link href="/recruit#jobs">募集要項</Link>で探せます。
          </p>
        </aside>
        <div className="formmain">
          <Form
            endpoint="/api/entry"
            fields={FIELDS}
            fromQuery={["job"]}
            submitLabel="この内容でエントリーする →"
            doneTitle="エントリーを受け付けました。"
            doneText="担当者から、ご入力の電話番号またはメールアドレスにご連絡します。しばらくお待ちください。"
            fallback={
              <p>
                お手数ですが、お電話（<a href={`tel:${tel}`}>{site.recruitTel}</a>／担当：{site.recruitContact}）またはメール（{site.recruitMail}）でご応募ください。
              </p>
            }
          />
        </div>
      </section>
    </>
  );
}
