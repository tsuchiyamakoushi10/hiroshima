import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import news from "@content/news.json";

export const metadata: Metadata = { title: "お知らせ" };

export default function Page() {
  return (
    <>
      <PageHead en="News" ja="お知らせ" crumbs={[{ label: "お知らせ" }]} />
      <section className="section narrow">
        <table className="table">
          <tbody>
            {news.map((n) => (
              <tr key={n.date + n.title}><th>{n.date.replace(/-/g, ".")}</th><td><span className="note">{n.category}</span><br />{n.title}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
