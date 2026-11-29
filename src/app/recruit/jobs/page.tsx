import type { Metadata } from "next";
import PageHead from "@/components/PageHead";
import CtaBand from "@/components/CtaBand";
import jobs from "@content/jobs.json";

export const metadata: Metadata = { title: "募集要項" };

const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

export default function Page() {
  return (
    <>
      <PageHead en="Jobs" ja="募集要項">
        正社員、アルバイト・パートを募集しています。
      </PageHead>

      <section className="section narrow" id="fulltime">
        <h2>正社員（店長候補）</h2>
        {jobs.fulltime.map((j) => (
          <div key={j.slug} style={{ marginBottom: 40 }}>
            <h3>{j.title}</h3>
            <table className="table">
              <tbody>
                <tr><th>勤務地</th><td>{j.area}</td></tr>
                <tr><th>給与</th><td>{j.salary}<br /><span className="note">{j.salaryNote}</span></td></tr>
                <tr><th>店長手当</th><td>{j.managerAllowance}</td></tr>
                <tr><th>就業時間</th><td>{j.hours}</td></tr>
              </tbody>
            </table>
          </div>
        ))}
        <h3>共通の条件</h3>
        <table className="table">
          <tbody>
            {jobs.fulltimeCommon.map(([k, v]) => (
              <tr key={k}><th>{k}</th><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="section narrow" id="parttime">
        <h2>アルバイト・パート</h2>
        <p className="note">時給は{jobs.updated.slice(0, 4)}年{Number(jobs.updated.slice(5, 7))}月からの金額です。</p>
        <div className="tablewrap">
          <table className="table table--wage">
            <thead>
              <tr><th>ブランド</th><th>店舗</th><th>時給</th><th>高校生</th><th>研修中</th><th>勤務日数</th></tr>
            </thead>
            <tbody>
              {jobs.parttime.map((p) => (
                <tr key={p.brand + p.stores}>
                  <td>{p.brand}</td>
                  <td>{p.stores}{p.note ? <><br /><span className="note">{p.note}</span></> : null}</td>
                  <td>{yen(p.wage)}</td>
                  <td>{yen(p.wageHighSchool)}</td>
                  <td>{yen(p.wageTraining)}</td>
                  <td>週{p.daysPerWeek}日〜</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <h3>共通の条件</h3>
        <table className="table">
          <tbody>
            {jobs.parttimeCommon.map(([k, v]) => (
              <tr key={k}><th>{k}</th><td>{v}</td></tr>
            ))}
          </tbody>
        </table>
      </section>
      <CtaBand />
    </>
  );
}
