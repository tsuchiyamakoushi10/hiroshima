/**
 * 福利厚生の線画アイコン（紺の線＋ピンク・赤のアクセント）。装飾なので aria-hidden。
 * すべて viewBox 120×120。大きさは className / style で指定する。
 */
type P = { className?: string; style?: React.CSSProperties };

const S = { fill: "none", stroke: "#142c49", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function Svg({ className, style, children }: P & { children: React.ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 120 120" className={className ? `illust ${className}` : "illust"} style={style}>
      {children}
    </svg>
  );
}

/* ---------- 福利厚生アイコン ---------- */
export function IcShield(p: P) {
  return (
    <Svg {...p}>
      <path d="M60 18l34 12v26c0 22-14 38-34 46-20-8-34-24-34-46V30z" {...S} fill="#fbecee" />
      <path d="M46 60l10 10 20-22" {...S} stroke="#c91c35" strokeWidth={2.6} />
    </Svg>
  );
}
export function IcTrain(p: P) {
  return (
    <Svg {...p}>
      <rect x="34" y="20" width="52" height="64" rx="12" {...S} fill="#fbecee" />
      <path d="M34 52h52" {...S} />
      <rect x="42" y="30" width="36" height="16" rx="3" {...S} fill="#fffdf9" />
      <circle cx="46" cy="68" r="4" fill="#c91c35" />
      <circle cx="74" cy="68" r="4" fill="#c91c35" />
      <path d="M44 84l-10 16M76 84l10 16M40 96h40" {...S} />
    </Svg>
  );
}
export function IcCoupon(p: P) {
  return (
    <Svg {...p}>
      <path d="M18 40h84v12a8 8 0 000 16v12H18V68a8 8 0 000-16z" {...S} fill="#fbecee" />
      <path d="M44 40v40" {...S} strokeDasharray="4 5" />
      <text x="73" y="67" textAnchor="middle" fontSize="20" fontFamily="Georgia,serif" fontStyle="italic" fill="#c91c35">%</text>
    </Svg>
  );
}
export function IcShirt(p: P) {
  return (
    <Svg {...p}>
      <path d="M44 22l-24 14 10 18 8-4v48h44V50l8 4 10-18-24-14c-2 8-8 12-16 12s-14-4-16-12z" {...S} fill="#fbecee" />
      <path d="M52 30l8 8 8-8" {...S} stroke="#c91c35" />
    </Svg>
  );
}
export function IcFamily(p: P) {
  return (
    <Svg {...p}>
      <circle cx="44" cy="40" r="10" {...S} fill="#fbecee" />
      <circle cx="78" cy="40" r="10" {...S} fill="#fbecee" />
      <circle cx="61" cy="66" r="7" {...S} fill="#f7c9d1" />
      <path d="M26 96c0-18 8-30 18-30M96 96c0-18-8-30-18-30M48 98c0-10 6-16 13-16s13 6 13 16" {...S} />
    </Svg>
  );
}
export function IcBonus(p: P) {
  return (
    <Svg {...p}>
      <rect x="22" y="36" width="76" height="50" rx="6" {...S} fill="#fbecee" />
      <circle cx="60" cy="61" r="13" {...S} fill="#fffdf9" />
      <text x="60" y="67" textAnchor="middle" fontSize="16" fontFamily="Georgia,serif" fill="#c91c35">¥</text>
      <path d="M30 28h60M38 20h44" {...S} />
    </Svg>
  );
}
export function IcCalendar(p: P) {
  return (
    <Svg {...p}>
      <rect x="22" y="28" width="76" height="70" rx="8" {...S} fill="#fbecee" />
      <path d="M22 48h76M42 20v16M78 20v16" {...S} />
      <path d="M60 64c-4-6-14-4-12 4 1 5 12 12 12 12s11-7 12-12c2-8-8-10-12-4z" fill="#c91c35" />
    </Svg>
  );
}
export function IcHouse(p: P) {
  return (
    <Svg {...p}>
      <path d="M20 58L60 24l40 34" {...S} />
      <path d="M30 50v46h60V50" {...S} fill="#fbecee" />
      <path d="M52 96V72h16v24" {...S} fill="#fffdf9" />
      <path d="M78 34v-8h8v15" {...S} />
    </Svg>
  );
}
export function IcTraining(p: P) {
  return (
    <Svg {...p}>
      <rect x="20" y="24" width="80" height="52" rx="6" {...S} fill="#fbecee" />
      <path d="M34 42h34M34 54h22" {...S} />
      <path d="M78 48l6 6 10-12" {...S} stroke="#c91c35" strokeWidth={2.4} />
      <path d="M48 76l-8 22M72 76l8 22" {...S} />
    </Svg>
  );
}
export function IcUp(p: P) {
  return (
    <Svg {...p}>
      <path d="M22 98h76" {...S} />
      <rect x="28" y="70" width="14" height="28" {...S} fill="#fbecee" />
      <rect x="53" y="54" width="14" height="44" {...S} fill="#fbecee" />
      <rect x="78" y="36" width="14" height="62" {...S} fill="#f7c9d1" />
      <path d="M26 54l26-20 14 10 26-22M80 22h12v12" {...S} stroke="#c91c35" />
    </Svg>
  );
}
export function IcClock(p: P) {
  return (
    <Svg {...p}>
      <circle cx="60" cy="60" r="38" {...S} fill="#fbecee" />
      <path d="M60 36v24l16 10" {...S} stroke="#c91c35" strokeWidth={2.4} />
    </Svg>
  );
}
