import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import company from "@content/company.json";
import stores from "@content/stores.json";

export const metadata: Metadata = { title: "会社概要・沿革" };

const BRANDS = ["サーティワン", "ビアードパパ", "ゴンチャ"];

export default function Page() {
  return (
    <>
      <PageHead en="Company" ja="会社概要・沿革" />
      <section className="section narrow">
        <h2>会社概要</h2>
        <table className="table">
          <tbody>
            {company.profile.map(([k, v]) => (
              <tr key={k}><th>{k}</th><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="section narrow">
        <h2>沿革</h2>
        <table className="table">
          <tbody>
            {company.history.map(([k, v], i) => (
              <tr key={i}><th>{k}</th><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="section narrow">
        <h2>店舗一覧</h2>
        {BRANDS.map((b) => (
          <div key={b}>
            <h3>{b}（{stores.filter((s) => s.brand === b).length}店舗）</h3>
            <table className="table">
              <tbody>
                {stores.filter((s) => s.brand === b).map((s) => (
                  <tr key={s.brand + s.name}><th style={{ whiteSpace: "normal", width: "40%" }}>{s.name}</th><td>{s.address}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        ))}
      </section>
    </>
  );
}
