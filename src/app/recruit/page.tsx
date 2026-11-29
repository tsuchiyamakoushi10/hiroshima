import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import Sections from "@/components/Sections";
import CtaBand from "@/components/CtaBand";
import pages from "@content/pages.json";

export const metadata: Metadata = {
  title: "採用情報",
  description:
    "店舗スタッフから店長、エリアマネージャーへ。未経験90%以上、平均勤続7〜8年。サーティワン・ビアードパパ・ゴンチャを運営する有限会社ヒロシマの採用情報です。",
};

export default function Page() {
  return (
    <>
      <PageHead en="Recruit" ja="採用情報">
        お店をまかされる人に、
        <br />
        なっていく。
      </PageHead>
      <Sections sections={pages.recruit} />
      <CtaBand />
    </>
  );
}
