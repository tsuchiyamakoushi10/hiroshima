import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PageHead from "@/components/PageHead";
import CtaBand from "@/components/CtaBand";
import staff from "@content/staff.json";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return staff.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const s = staff.find((x) => x.slug === slug);
  return { title: s ? `${s.name}（${s.brand}）｜スタッフの声` : "スタッフの声" };
}

export default async function Page({ params }: { params: Params }) {
  const { slug } = await params;
  const s = staff.find((x) => x.slug === slug);
  if (!s) notFound();
  return (
    <>
      <PageHead en="Staff Voice" ja="スタッフの声">
        {s.lead}
      </PageHead>
      <section className="section narrow qa">
        <h2>
          {s.name}
          <span className="note">　{s.brand}・{s.employment}／{s.store}／勤務歴 {s.years}</span>
        </h2>
        {s.qa.map((x) => (
          <div key={x.q}>
            <h3>{x.q}</h3>
            {x.a.map((line, i) => (
              <p key={i}>{line}</p>
            ))}
          </div>
        ))}
        <p style={{ marginTop: 40 }}>
          <Link href="/voice" className="more">スタッフの声一覧へ →</Link>
        </p>
      </section>
      <CtaBand />
    </>
  );
}
