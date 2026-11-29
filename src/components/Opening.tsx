"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";

/** オープニングが消えきるまで（ms、ページ表示から）。CSS の opening / --op と合わせる */
const TOTAL = 5000;

/**
 * TOP のオープニング。1回の訪問（タブ）で最初の1度だけ流れる。
 * 表示するかどうかは layout の <head> のスクリプトが html に `op-run` を付けて決める
 * （描画前に決めるので、2回目以降や「動きを減らす」設定では一瞬も出ない）。
 * ロゴがぼかしからピントが合い、赤い線→コピー（1文字ずつ）→筆記体→3ブランドのロゴ。
 * 最後は参考サイトのように、画面ごとゆっくり溶けてメイン画像が現れる。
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

  const catchText = "笑顔をつくる、仕事。";
  return (
    <div className="opening" aria-hidden="true" onClick={() => setState("done")}>
      <span className="opening__glow" />
      <div className="opening__center">
        <img className="opening__logo" src="/logo.png" alt="" />
        <span className="opening__rule" />
        <p className="opening__catch">
          {catchText.split("").map((ch, i) => (
            <span key={i} style={{ animationDelay: `${1.45 + i * 0.07}s` }}>
              {ch}
            </span>
          ))}
        </p>
        <p className="opening__script">Make someone smile.</p>
      </div>
      <div className="opening__brands">
        <img src="/brands/baskin-robbins.png" alt="" style={{ height: 34 }} />
        <img src="/brands/beard-papa.png" alt="" style={{ height: 26 }} />
        <img src="/brands/gong-cha.png" alt="" style={{ height: 22 }} />
      </div>
    </div>
  );
}
