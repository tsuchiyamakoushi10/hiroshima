import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Sections from "@/components/Sections";
import CtaBand from "@/components/CtaBand";
import pages from "@content/pages.json";

export const metadata: Metadata = { title: "私たちについて" };

export default function Page() {
  return (
    <>
      <PageHead en="About" ja="私たちについて">
        来た時よりも、楽しい気分で。
      </PageHead>
      <Sections sections={pages.about} />
      <CtaBand />
    </>
  );
}
