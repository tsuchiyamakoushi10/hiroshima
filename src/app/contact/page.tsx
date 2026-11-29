import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import Form, { type Field } from "@/components/Form";
import { Shop, Smile, Hands } from "@/components/Illust";
import site from "@content/site.json";

export const metadata: Metadata = {
  title: "お問い合わせ",
  description: "有限会社ヒロシマへのお問い合わせ。出店のご相談、取引に関するお問い合わせ、採用に関するご質問はこちらから。",
};

const FIELDS: Field[] = [
  {
    kind: "radio",
    name: "kind",
    label: "お問い合わせの種類",
    required: true,
    options: ["出店・物件のご相談", "お取引について", "採用について", "その他"].map((v) => ({ value: v, label: v })),
  },
  { kind: "text", name: "name", label: "お名前", required: true, autoComplete: "name" },
  { kind: "text", name: "company", label: "会社名・団体名", autoComplete: "organization" },
  { kind: "email", name: "email", label: "メールアドレス", required: true, autoComplete: "email" },
  { kind: "tel", name: "tel", label: "電話番号", autoComplete: "tel" },
  { kind: "textarea", name: "message", label: "お問い合わせ内容", required: true },
];

export default function Page() {
  return (
    <>
      <PageHead
        en="Contact"
        ja="お問い合わせ"
        crumbs={[{ label: "お問い合わせ" }]}
        photos={["/photos/gc-0968.jpg", "/photos/bp-1268.jpg"]}
        lead={
          <>
            <span className="nb">出店のご相談、お取引について、</span>
            <span className="nb">採用についてのご質問など、</span>
            <span className="nb">お気軽にお問い合わせください。</span>
          </>
        }
      />

      <section className="section container">
        <div className="contactcards">
          <div className="ccard rv">
            <Shop className="ccard__ill" />
            <h2>出店・お取引のご相談</h2>
            <p>商業施設・ブランド本部の皆さまからのご相談を承ります。</p>
            <p className="ccard__tel">
              <span>代表</span>
              <a href={`tel:${site.tel.replace(/-/g, "")}`} className="en">
                {site.tel}
              </a>
            </p>
          </div>
          <div className="ccard rv" style={{ transitionDelay: "120ms" }}>
            <Smile className="ccard__ill" />
            <h2>採用について</h2>
            <p>
              募集内容や働き方のご質問は、担当（{site.recruitContact}）まで。
            </p>
            <p className="ccard__tel">
              <span>採用</span>
              <a href={`tel:${site.recruitTel.replace(/-/g, "")}`} className="en">
                {site.recruitTel}
              </a>
            </p>
          </div>
          <div className="ccard ccard--red rv" style={{ transitionDelay: "240ms" }}>
            <Hands className="ccard__ill" />
            <h2>応募する</h2>
            <p>ご応募は採用エントリーのフォームからどうぞ。</p>
            <Link href="/entry" className="btn btn--red">
              採用エントリー →
            </Link>
          </div>
        </div>
      </section>

      <section className="section narrow" id="form">
        <h2 className="subhead">
          <span className="en">Form</span> お問い合わせフォーム
        </h2>
        <Form
          endpoint="/api/contact"
          fields={FIELDS}
          submitLabel="この内容で送信する →"
          doneTitle="お問い合わせを受け付けました。"
          doneText="内容を確認のうえ、担当者からご連絡します。しばらくお待ちください。"
          fallback={
            <p>
              お手数ですが、お電話（代表 <a href={`tel:${site.tel.replace(/-/g, "")}`}>{site.tel}</a>）でお問い合わせください。
            </p>
          }
        />
        <p className="note" style={{ marginTop: 30 }}>
          {site.name}　{site.address}
        </p>
      </section>
    </>
  );
}
