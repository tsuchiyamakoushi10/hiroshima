"use client";
import { useMemo, useState } from "react";

type Store = { brand: string; name: string; area: string; address: string };

const BRANDS = ["すべて", "サーティワン", "ビアードパパ", "ゴンチャ"];

/** 店舗一覧：ブランド・都県・キーワードで絞り込み */
export default function StoreList({ stores }: { stores: Store[] }) {
  const prefs = useMemo(() => ["すべて", ...Array.from(new Set(stores.map((s) => s.area)))], [stores]);
  const [brand, setBrand] = useState("すべて");
  const [pref, setPref] = useState("すべて");
  const [q, setQ] = useState("");

  const list = stores.filter(
    (s) => (brand === "すべて" || s.brand === brand) && (pref === "すべて" || s.area === pref) && (!q || (s.name + s.address).includes(q.trim())),
  );

  return (
    <div className="stores">
      <div className="filters">
        <div className="chips" role="group" aria-label="ブランド">
          {BRANDS.map((b) => (
            <button key={b} type="button" aria-pressed={brand === b} onClick={() => setBrand(b)}>
              {b}
            </button>
          ))}
        </div>
        <div className="chips" role="group" aria-label="都県">
          {prefs.map((p) => (
            <button key={p} type="button" aria-pressed={pref === p} onClick={() => setPref(p)}>
              {p}
            </button>
          ))}
        </div>
        <label className="search">
          <span className="sr">店舗名・住所で探す</span>
          <input type="search" placeholder="店舗名・地名で探す（例：川口）" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>
      <p className="stores__count" aria-live="polite">
        <b className="en">{list.length}</b> 店舗
      </p>
      <ul className="stores__list">
        {list.map((s) => (
          <li key={s.brand + s.name}>
            <span className={`bdot bdot--${s.brand}`}>{s.brand}</span>
            <b>{s.name}</b>
            <span className="note">{s.address}</span>
          </li>
        ))}
      </ul>
      {list.length === 0 ? <p className="note">条件に合う店舗がありません。</p> : null}
    </div>
  );
}
