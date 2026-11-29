"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";

/** オープニングが消えきるまで（ms、ページ表示から）。CSS の ophide / --op と合わせる */
const TOTAL = 3300;

/**
 * TOP のオープニング。1回の訪問（タブ）で最初の1度だけ流れる。
 * 表示するかどうかは layout の <head> のスクリプトが html に `op-run` を付けて決める
 * （描画前に決めるので、2回目以降や「動きを減らす」設定では一瞬も出ない）。
 * 動きはすべて CSS で、表示した瞬間から時間を数える。ここでは終わったあとの片付けだけ行う。
 */
export default function Opening() {
  const [state, setState] = useState<"run" | "done">("run");

  useEffect(() => {
    const html = document.documentElement;
    if (!html.classList.contains("op-run")) {
      setState("done");
      return;
    }
    try {
      sessionStorage.setItem("op", "1");
    } catch {}
    const elapsed = performance.now();
    const t1 = setTimeout(() => setState("done"), Math.max(0, TOTAL - elapsed));
    // ヒーローの登場アニメーションが終わったら遅延を戻す（別ページから戻ったときに待たせない）
    const t2 = setTimeout(() => html.classList.remove("op-run"), Math.max(0, TOTAL + 4500 - elapsed));
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  if (state === "done") return null;

  return (
    <div className="opening" aria-hidden="true" onClick={() => setState("done")}>
      <div className="opening__in">
        <img className="opening__logo" src="/logo.png" alt="" />
        <svg className="opening__line" viewBox="0 0 1000 300" preserveAspectRatio="none">
          <path d="M0 195C210 345 470 200 650 105S895 -15 990 33" fill="none" stroke="#c91c35" strokeWidth="2" vectorEffect="non-scaling-stroke" strokeLinecap="round" />
        </svg>
        <span className="opening__ball" />
        <svg className="opening__script" viewBox="0 0 420 90">
          <text x="210" y="62" textAnchor="middle">
            Make someone smile.
          </text>
        </svg>
      </div>
      <span className="opening__curtain" />
    </div>
  );
}
