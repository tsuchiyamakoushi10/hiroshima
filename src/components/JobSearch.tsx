"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { Job } from "@/lib/jobs";

const TYPES = [
  { v: "all", label: "すべて" },
  { v: "fulltime", label: "正社員" },
  { v: "parttime", label: "アルバイト・パート" },
] as const;
const BRANDS = ["サーティワン", "ビアードパパ", "ゴンチャ"];
const PREFS = ["埼玉", "東京", "千葉", "茨城"];

type Common = { fulltime: [string, string][]; parttime: [string, string][] };

/** 募集要項の検索：雇用形態・ブランド・エリア・キーワード・並び順 */
export default function JobSearch({ jobs, common, updated }: { jobs: Job[]; common: Common; updated: string }) {
  const [type, setType] = useState<(typeof TYPES)[number]["v"]>("all");
  const [brands, setBrands] = useState<string[]>([]);
  const [prefs, setPrefs] = useState<string[]>([]);
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<"default" | "pay">("default");

  // TOP などから ?type=fulltime / parttime で来たときの初期値
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("type");
    if (t === "fulltime" || t === "parttime") setType(t);
  }, []);

  const toggle = (list: string[], v: string, set: (x: string[]) => void) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v]);

  const result = useMemo(() => {
    const kw = q.trim();
    const r = jobs.filter(
      (j) =>
        (type === "all" || j.type === type) &&
        (!brands.length || j.brands.some((b) => brands.includes(b))) &&
        (!prefs.length || j.prefs.some((p) => prefs.includes(p))) &&
        (!kw || (j.title + j.summary + j.rows.map((x) => x[1]).join("")).includes(kw)),
    );
    if (sort === "pay") r.sort((a, b) => (a.type === b.type ? b.pay - a.pay : a.type === "fulltime" ? -1 : 1));
    return r;
  }, [jobs, type, brands, prefs, q, sort]);

  const reset = () => {
    setType("all");
    setBrands([]);
    setPrefs([]);
    setQ("");
    setSort("default");
  };

  const [y, m] = updated.split("-");

  return (
    <div className="jobsearch">
      <div className="js__panel">
        <div className="js__row">
          <span className="js__label">雇用形態</span>
          <div className="chips" role="radiogroup" aria-label="雇用形態">
            {TYPES.map((t) => (
              <button key={t.v} type="button" role="radio" aria-checked={type === t.v} aria-pressed={type === t.v} onClick={() => setType(t.v)}>
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="js__row">
          <span className="js__label">ブランド</span>
          <div className="chips" role="group" aria-label="ブランド">
            {BRANDS.map((b) => (
              <button key={b} type="button" aria-pressed={brands.includes(b)} onClick={() => toggle(brands, b, setBrands)}>
                {b}
              </button>
            ))}
          </div>
        </div>
        <div className="js__row">
          <span className="js__label">エリア</span>
          <div className="chips" role="group" aria-label="エリア">
            {PREFS.map((p) => (
              <button key={p} type="button" aria-pressed={prefs.includes(p)} onClick={() => toggle(prefs, p, setPrefs)}>
                {p}
              </button>
            ))}
          </div>
        </div>
        <div className="js__row">
          <span className="js__label">キーワード</span>
          <label className="search">
            <span className="sr">キーワード</span>
            <input type="search" placeholder="地名・店舗名など（例：成田、池袋）" value={q} onChange={(e) => setQ(e.target.value)} />
          </label>
        </div>
      </div>

      <div className="js__bar">
        <p aria-live="polite">
          <b className="en js__count">{result.length}</b> 件の募集
        </p>
        <div className="js__tools">
          <label>
            <span className="sr">並び順</span>
            <select value={sort} onChange={(e) => setSort(e.target.value as "default" | "pay")}>
              <option value="default">標準の並び</option>
              <option value="pay">給与の高い順</option>
            </select>
          </label>
          <button type="button" className="more" onClick={reset}>
            条件をクリア
          </button>
        </div>
      </div>

      <ul className="js__list">
        {result.map((j) => (
          <li key={j.id} className="job">
            <details>
              <summary>
                <span className={`tag ${j.type === "fulltime" ? "tag--red" : "tag--navy"}`}>{j.type === "fulltime" ? "正社員" : "アルバイト・パート"}</span>
                <span className="job__title">{j.title}</span>
                <span className="job__meta">
                  <span className="job__pay">{j.payLabel}{j.type === "fulltime" ? "" : "〜"}</span>
                  <span>{j.prefs.join("・")}</span>
                  <span className="job__sum">{j.summary}</span>
                </span>
                <span className="job__open" aria-hidden="true" />
              </summary>
              <div className="job__detail">
                <table className="table">
                  <tbody>
                    {j.rows.map(([k, v]) => (
                      <tr key={k}>
                        <th>{k}</th>
                        <td>{v}</td>
                      </tr>
                    ))}
                    {common[j.type].map(([k, v]) => (
                      <tr key={k}>
                        <th>{k}</th>
                        <td>{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="job__cta">
                  <Link href={`/entry?job=${j.id}`} className="btn btn--red">
                    この求人にエントリー →
                  </Link>
                </p>
              </div>
            </details>
          </li>
        ))}
      </ul>
      {result.length === 0 ? (
        <p className="js__empty">
          条件に合う募集が見つかりませんでした。
          <button type="button" className="more" onClick={reset}>
            条件をクリア
          </button>
        </p>
      ) : null}
      <p className="note" style={{ marginTop: 16 }}>
        アルバイト・パートの時給は{y}年{Number(m)}月からの金額です。正社員の月給には営業手当（固定残業代）5万円を含みます。
      </p>
    </div>
  );
}
