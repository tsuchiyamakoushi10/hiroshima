/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Wave } from "./SectionHead";

type Props = {
  en: string;
  ja: string;
  lead?: React.ReactNode;
  /** 右側に重ねる写真（2〜3枚） */
  photos?: string[];
  /** パンくず（トップの次から） */
  crumbs?: { href?: string; label: string }[];
  children?: React.ReactNode;
};

/** 下層ページの見出し：英字タイトル＋日本語＋リード、右に傾けた写真のコラージュ */
export default function PageHead({ en, ja, lead, photos = [], crumbs = [], children }: Props) {
  return (
    <section className="ph">
      <Wave style={{ bottom: 0, height: 200, opacity: 0.8 }} />
      <div className="container ph__in">
        <div className="ph__copy">
          <nav aria-label="パンくずリスト" className="crumbs">
            <Link href="/">トップ</Link>
            {crumbs.map((c) => (
              <span key={c.label}>
                {" "}/{" "}
                {c.href ? <Link href={c.href}>{c.label}</Link> : <span aria-current="page">{c.label}</span>}
              </span>
            ))}
          </nav>
          <p className="ph__en">
            {en.split("").map((ch, i) => (
              <span key={i} style={{ animationDelay: `${i * 45}ms` }}>
                {ch === " " ? " " : ch}
              </span>
            ))}
          </p>
          <h1 className="ph__ja">{ja}</h1>
          <svg aria-hidden="true" className="ph__swoosh draw" viewBox="0 0 300 36">
            <path d="M2 28C90 40 196 28 298 4" stroke="#c91c35" strokeWidth="1.4" fill="none" strokeLinecap="round" pathLength={1} />
          </svg>
          {lead ? <div className="ph__lead">{lead}</div> : null}
          {children}
        </div>
        {photos.length ? (
          <div className={`ph__photos ph__photos--${photos.length}`}>
            {photos.map((p, i) => (
              <img key={p} src={p} alt="" style={{ animationDelay: `${200 + i * 160}ms` }} />
            ))}
            <span className="ph__ball" aria-hidden="true" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
