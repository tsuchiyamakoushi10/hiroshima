/* eslint-disable @next/next/no-img-element */

type Staff = { slug: string; brand: string; illust?: string; name: string };

const CAP: Record<string, string> = { サーティワン: "#e8e9ee", ゴンチャ: "#c91c35", ビアードパパ: "#173454" };
const SHIRT: Record<string, string> = { サーティワン: "#dfe6ef", ゴンチャ: "#e2424f", ビアードパパ: "#9fb0c6" };

/**
 * スタッフのイラスト。支給イラストがある人はそれを使い、
 * ない人はブランドの制服の色で描いた線画を出す（仮。ご本人に似せたものではない）。
 */
export default function StaffFace({ s, size = 120 }: { s: Staff; size?: number }) {
  if (s.illust) return <img className="face" src={s.illust} alt="" style={{ width: size, height: size }} />;
  const cap = CAP[s.brand] ?? "#e8e9ee";
  const shirt = SHIRT[s.brand] ?? "#dfe6ef";
  const seed = s.slug.length % 3;
  return (
    <svg className="face" viewBox="0 0 120 120" aria-hidden="true" style={{ width: size, height: size }}>
      <circle cx="60" cy="62" r="50" fill="#fbecee" />
      <path d="M24 118c2-22 16-32 36-32s34 10 36 32" fill={shirt} stroke="#142c49" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M50 88l10 10 10-10" fill="none" stroke="#142c49" strokeWidth="1.6" strokeLinecap="round" />
      {seed === 1 ? <path d="M40 50c-6 14-6 30 2 40" fill="none" stroke="#142c49" strokeWidth="1.8" strokeLinecap="round" /> : null}
      <ellipse cx="60" cy="58" rx="21" ry="24" fill="#fffaf3" stroke="#142c49" strokeWidth="1.8" />
      {seed === 2 ? <circle cx="80" cy="44" r="7" fill="#3b3a44" stroke="#142c49" strokeWidth="1.6" /> : null}
      <path d="M37 50c0-16 10-24 23-24s23 8 23 24c-6-6-16-8-23-8s-17 2-23 8z" fill={cap} stroke="#142c49" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M36 50c-6 0-10 2-12 4 6 1 12 0 16-2" fill={cap} stroke="#142c49" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M51 60c1.5-2 4.5-2 6 0M63 60c1.5-2 4.5-2 6 0" fill="none" stroke="#142c49" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M53 70c4 4 10 4 14 0" fill="none" stroke="#c91c35" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="47" cy="67" r="3.2" fill="#f7c9d1" />
      <circle cx="73" cy="67" r="3.2" fill="#f7c9d1" />
    </svg>
  );
}
