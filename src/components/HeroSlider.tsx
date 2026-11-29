"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";

export type Slide = { src: string; pos?: string; brand: string; caption: string; tint: string };

/**
 * TOP のメイン画像（参考サイト風）。
 * 背景に同じ写真をぼかして淡く色を乗せ、中央にピントの合った写真を1枚、額のように置く。
 * 切り替えは背景ごとゆっくりフェード。番号のインジケーター付き。
 */
export default function HeroSlider({ slides, interval = 5600 }: { slides: Slide[]; interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [paused, slides.length, interval]);

  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div className="hs" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} role="region" aria-roledescription="carousel" aria-label="3つのブランドで働くスタッフ">
      <div className="hs__bg" aria-hidden="true">
        {slides.map((s, k) => (
          <div key={s.src} className={`hs__bgitem${k === i ? " is-on" : ""}`} style={{ background: s.tint }}>
            <img src={s.src} alt="" />
          </div>
        ))}
      </div>
      <div className="hs__frame">
        {slides.map((s, k) => (
          <figure key={s.src} className={`hs__slide${k === i ? " is-on" : ""}`} aria-hidden={k !== i}>
            <img src={s.src} alt={s.caption} style={{ objectPosition: s.pos ?? "50% 30%" }} />
          </figure>
        ))}
      </div>
      <p className="hs__cap" aria-live="polite">
        <span className="hs__brand">{slides[i].brand}</span>
        <span>{slides[i].caption}</span>
      </p>
      <div className="hs__nums">
        {slides.map((s, k) => (
          <button key={s.src} type="button" aria-label={`${k + 1}枚目を表示`} aria-current={k === i} onClick={() => setI(k)} className={k === i ? "is-on" : ""}>
            <span className="hs__num">{pad(k + 1)}</span>
            <span className="hs__bar">
              <span style={{ animationDuration: `${interval}ms`, animationPlayState: paused ? "paused" : "running" }} />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
