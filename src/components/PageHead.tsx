/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { Wave, Underline } from "./SectionHead";

type Props = {
  en: string;
  ja: string;
  lead?: React.ReactNode;
  /** 右側の写真（1枚） */
  photo?: string;
  /** パンくず（トップの次から） */
  crumbs?: { href?: string; label: string }[];
  children?: React.ReactNode;
};

/** 下層ページの見出し：英字タイトル＋日本語＋リード、右に写真1枚 */
export default function PageHead({ en, ja, lead, photo, crumbs = [], children }: Props) {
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
          <div className="ph__title">
          <p className="ph__en">
            {en.split("").map((ch, i) => (
              <span key={i} style={{ animationDelay: `${i * 45}ms` }}>
                {ch === " " ? " " : ch}
              </span>
            ))}
          </p>
          <h1 className="ph__ja">{ja}</h1>
            <Underline className="uline--ph" />
          </div>
          {lead ? <div className="ph__lead">{lead}</div> : null}
          {children}
        </div>
        {photo ? (
          <div className="ph__photo">
            <img src={photo} alt="" />
          </div>
        ) : null}
      </div>
    </section>
  );
}
