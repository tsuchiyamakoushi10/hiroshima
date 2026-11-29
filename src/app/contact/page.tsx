import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import site from "@content/site.json";

export const metadata: Metadata = { title: "お問い合わせ・ご応募" };

/* 応募フォーム（Route Handler ＋ Resend）は未実装。docs/01_requirements.md の5章を参照 */
export default function Page() {
  return (
    <>
      <PageHead en="Contact" ja="お問い合わせ・ご応募">
        まずは、話を聞くところから。
      </PageHead>
      <section className="section narrow">
        <p>応募するかどうかは、話を聞いてから決めていただいて構いません。気になることがあれば、お気軽にお問い合わせください。</p>
        <table className="table">
          <tbody>
            <tr><th>採用について</th><td><a href={`tel:${site.recruitTel.replace(/-/g, "")}`}>{site.recruitTel}</a>（担当：{site.recruitContact}）<br /><a href={`mailto:${site.recruitMail}`}>{site.recruitMail}</a></td></tr>
            <tr><th>代表</th><td><a href={`tel:${site.tel.replace(/-/g, "")}`}>{site.tel}</a></td></tr>
          </tbody>
        </table>
      </section>
    </>
  );
}
