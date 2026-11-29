/* eslint-disable @next/next/no-img-element */
import type { Metadata } from "next";
import Link from "next/link";
import PageHead from "@/components/PageHead";
import CtaBand from "@/components/CtaBand";
import staff from "@content/staff.json";

export const metadata: Metadata = { title: "スタッフの声" };

export default function Page() {
  return (
    <>
      <PageHead en="Staff Voice" ja="スタッフの声">
        「好き」が仕事になる。
      </PageHead>
      <section className="section container">
        <div className="voices">
          {staff.map((s) => (
            <Link key={s.slug} href={`/voice/${s.slug}`} className="vcard">
              <span className="vcard__top">
                {s.illust ? <img className="vcard__illust" src={s.illust} alt="" /> : <span className="vcard__blank" aria-hidden="true" />}
                <span>
                  <span className="vcard__name">{s.name}<small> さん</small></span>
                  <span className="vcard__role">{s.brand}<br />{s.employment}</span>
                </span>
              </span>
              <span className="vcard__lead">{s.lead}</span>
            </Link>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
