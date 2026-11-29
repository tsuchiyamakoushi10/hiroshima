import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Sections from "@/components/Sections";
import CtaBand from "@/components/CtaBand";
import pages from "@content/pages.json";

export const metadata: Metadata = { title: "事業紹介" };

export default function Page() {
  return (
    <>
      <PageHead en="Our Brands" ja="事業紹介">
        3つのブランドを、運営しています。
      </PageHead>
      <Sections sections={pages.business} />
      <CtaBand />
    </>
  );
}
