/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import site from "@content/site.json";
import { Wave } from "./SectionHead";

/** ページ内リンク（アンカー）。番号付きで横並び、スクロール中は上に固定 */
export function AnchorNav({ items }: { items: { id: string; label: string; en?: string }[] }) {
  return (
    <nav className="anchors" aria-label="このページの内容">
      <div className="container anchors__in">
        {items.map((it, i) => (
          <a key={it.id} href={`#${it.id}`}>
            <span className="anchors__no">{String(i + 1).padStart(2, "0")}</span>
            <span>
              {it.en ? <span className="anchors__en">{it.en}</span> : null}
              {it.label}
            </span>
            <svg aria-hidden="true" viewBox="0 0 12 12">
              <path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.4" />
            </svg>
          </a>
        ))}
      </div>
    </nav>
  );
}

/** 写真が横に流れ続ける帯 */
export function PhotoMarquee({ photos, reverse = false }: { photos: string[]; reverse?: boolean }) {
  const list = [...photos, ...photos];
  return (
    <div className={`pm${reverse ? " pm--rev" : ""}`} aria-hidden="true">
      <div className="pm__track">
        {list.map((p, i) => (
          <img key={i} src={p} alt="" loading="lazy" />
        ))}
      </div>
    </div>
  );
}

/** 筆記体の英字が流れる帯 */
export function TextMarquee({ text = "Make someone smile." }: { text?: string }) {
  const items = Array.from({ length: 8 });
  return (
    <div className="tm" aria-hidden="true">
      <div className="tm__track">
        {items.map((_, i) => (
          <span key={i}>
            {text}
            <i />
          </span>
        ))}
      </div>
    </div>
  );
}

/** 下層ページ最下部の「採用エントリー」帯 */
export function EntryBand() {
  return (
    <section className="eb">
      <img className="eb__bg" src="/photos/gc-0954.jpg" alt="" loading="lazy" />
      <Wave style={{ top: -1, height: 120, transform: "scaleY(-1)" }} />
      <div className="container eb__in rv">
        <p className="script eb__script">Join our team!</p>
        <h2 className="eb__title">
          <span className="nb">一緒に働く仲間を、</span>
          <span className="nb">募集しています。</span>
        </h2>
        <p className="eb__text">
          <span className="nb">応募するかどうかは、</span>
          <span className="nb">話を聞いてから決めていただいて構いません。</span>
        </p>
        <div className="eb__btns">
          <Link href="/entry" className="btn btn--red">
            採用エントリー →
          </Link>
          <Link href="/recruit#jobs" className="btn btn--line">
            募集要項を探す →
          </Link>
        </div>
        <p className="tel tel--center">
          <span className="nb">採用に関するお問い合わせ</span>
          <a href={`tel:${site.recruitTel.replace(/-/g, "")}`} className="nb">
            {site.recruitTel}
          </a>
          <span className="nb">（担当：{site.recruitContact}）</span>
        </p>
      </div>
    </section>
  );
}

/** 写真＋文章の2カラム（左右を交互に） */
export function Split({ photo, alt = "", sub, reverse = false, children, id }: { photo: string; alt?: string; sub?: string; reverse?: boolean; children: React.ReactNode; id?: string }) {
  return (
    <div className={`split${reverse ? " split--rev" : ""}`} id={id}>
      <div className="split__media rv rv--zoom">
        <img src={photo} alt={alt} loading="lazy" />
        {sub ? <img className="split__sub" src={sub} alt="" loading="lazy" /> : null}
      </div>
      <div className="split__body rv">{children}</div>
    </div>
  );
}
