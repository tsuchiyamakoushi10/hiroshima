"use client";
import { useEffect, useState } from "react";

/** オープニングが消えきるまで（ms、ページ表示から）。CSS の opening / --op と合わせる */
const TOTAL = 4800;

/**
 * TOP のオープニング。1回の訪問（タブ）で最初の1度だけ流れる。
 * 表示するかどうかは layout の <head> のスクリプトが html に `op-run` を付けて決める
 * （描画前に決めるので、2回目以降や「動きを減らす」設定では一瞬も出ない）。
 * 参考サイトと同じく、白い画面でキャッチがぼかしからピントが合い、画面ごとゆっくり溶けてメイン画像が現れる。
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
      <p className="opening__catch">
        <span>笑顔をつくる、</span>
        <span>仕事。</span>
      </p>
      <p className="opening__script">Make someone smile.</p>
    </div>
  );
}
