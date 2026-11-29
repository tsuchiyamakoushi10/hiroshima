"use client";
/* eslint-disable @next/next/no-img-element */
import { useEffect, useState } from "react";

export type Slide = { src: string; pos?: string; brand: string; caption: string };

/**
 * TOP のメイン画像。フェードで切り替え、表示中はゆっくりズーム（Ken Burns）。
 * 右下の小窓2枚も1枚ずつずらして切り替える。
 */
export default function HeroSlider({ slides, subs, interval = 5600 }: { slides: Slide[]; subs: string[]; interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % slides.length), interval);
    return () => clearInterval(t);
  }, [paused, slides.length, interval]);

  const subA = subs[i % subs.length];
  const subB = subs[(i + 2) % subs.length];

  return (
    <div className="hs" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="hs__main" role="region" aria-roledescription="carousel" aria-label="3つのブランドで働くスタッフ">
        {slides.map((s, k) => (
          <figure key={s.src} className={`hs__slide${k === i ? " is-on" : ""}`} aria-hidden={k !== i}>
            <img src={s.src} alt={s.caption} style={{ objectPosition: s.pos ?? "50% 40%" }} />
          </figure>
        ))}
        <p className="hs__cap" aria-live="polite">
          <span className="hs__brand">{slides[i].brand}</span>
          <span>{slides[i].caption}</span>
        </p>
      </div>
      <div className="hs__sub hs__sub--a" aria-hidden="true">
        {subs.map((src) => (
          <img key={src} src={src} alt="" className={src === subA ? "is-on" : ""} />
        ))}
      </div>
      <div className="hs__sub hs__sub--b" aria-hidden="true">
        {subs.map((src) => (
          <img key={src} src={src} alt="" className={src === subB ? "is-on" : ""} />
        ))}
      </div>
      <div className="hs__dots">
        {slides.map((s, k) => (
          <button key={s.src} type="button" aria-label={`${k + 1}枚目を表示`} aria-current={k === i} onClick={() => setI(k)} className={k === i ? "is-on" : ""}>
            <span style={{ animationDuration: `${interval}ms`, animationPlayState: paused ? "paused" : "running" }} />
          </button>
        ))}
      </div>
    </div>
  );
}
