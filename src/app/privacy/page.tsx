import type { Metadata } from "next";
import PageHead from "@/components/PageHead";

export const metadata: Metadata = { title: "プライバシーポリシー", robots: { index: false } };

/* 本文は未作成。応募フォーム公開前に作成する（docs/01_requirements.md 8-3） */
export default function Page() {
  return (
    <>
      <PageHead en="Privacy Policy" ja="プライバシーポリシー" crumbs={[{ label: "プライバシーポリシー" }]} />
      <section className="section narrow">
        <p>準備中です。</p>
      </section>
    </>
  );
}
