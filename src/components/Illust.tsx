/**
 * 線画イラスト（紺の線＋ピンク・赤のアクセント）。装飾なので aria-hidden。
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

export function IceCream(p: P) {
  return (
    <Svg {...p}>
      <circle cx="60" cy="58" r="40" fill="#fbecee" />
      <path d="M40 54l20 52 20-52" {...S} fill="#f6e3c8" />
      <path d="M46 62l26 14M44 72l20 10M52 58l22 30M48 66l8 20" {...S} strokeWidth={1.1} />
      <circle cx="60" cy="36" r="17" {...S} fill="#f7c9d1" />
      <circle cx="47" cy="50" r="12" {...S} fill="#dcefe0" />
      <circle cx="73" cy="50" r="12" {...S} fill="#fff4e0" />
      <path d="M54 28l3 2M64 32l2-3M58 40l3 1M44 48l2 2M75 46l2 2" {...S} stroke="#c91c35" />
    </Svg>
  );
}

export function Choux(p: P) {
  return (
    <Svg {...p}>
      <circle cx="60" cy="62" r="40" fill="#fbecee" />
      <path d="M26 74c0-22 15-36 34-36s34 14 34 36" {...S} fill="#f3d39b" />
      <path d="M30 70c8 6 20 8 30 8s22-2 30-8" {...S} fill="#fff8e6" />
      <path d="M24 76c4 12 18 18 36 18s32-6 36-18c-8 6-20 8-36 8s-28-2-36-8z" {...S} fill="#e9b872" />
      <path d="M40 50c4-4 8-4 12 0M60 44c4-4 8-4 12 0M48 60c3-3 7-3 10 0" {...S} strokeWidth={1.2} />
      <circle cx="44" cy="44" r="1.3" fill="#142c49" />
      <circle cx="78" cy="52" r="1.3" fill="#142c49" />
      <circle cx="66" cy="58" r="1.3" fill="#142c49" />
    </Svg>
  );
}

export function Tea(p: P) {
  return (
    <Svg {...p}>
      <circle cx="60" cy="62" r="40" fill="#fbecee" />
      <path d="M66 10l-6 34" {...S} stroke="#c91c35" strokeWidth={3} />
      <path d="M36 34h48" {...S} />
      <path d="M38 34l6 64h32l6-64" {...S} fill="#f3e0c9" />
      <path d="M40 54c10 4 30 4 40 0" {...S} strokeWidth={1.2} />
      <circle cx="50" cy="88" r="3.6" fill="#142c49" />
      <circle cx="60" cy="91" r="3.6" fill="#142c49" />
      <circle cx="70" cy="88" r="3.6" fill="#142c49" />
      <circle cx="55" cy="82" r="3.6" fill="#142c49" />
      <circle cx="66" cy="82" r="3.6" fill="#142c49" />
      <rect x="54" y="62" width="12" height="15" rx="2" fill="#c91c35" />
    </Svg>
  );
}

export function Shop(p: P) {
  return (
    <Svg {...p}>
      <circle cx="60" cy="62" r="42" fill="#fbecee" />
      <path d="M24 46h72v54H24z" {...S} fill="#fffdf9" />
      <path d="M20 46l8-18h64l8 18" {...S} fill="#fffdf9" />
      <path d="M20 46c0 6 5 9 10 9s10-3 10-9c0 6 5 9 10 9s10-3 10-9c0 6 5 9 10 9s10-3 10-9c0 6 5 9 10 9s10-3 10-9" {...S} fill="#f7c9d1" />
      <path d="M34 66h22v34H34z" {...S} />
      <path d="M64 66h22v18H64z" {...S} fill="#eaf1f7" />
      <circle cx="52" cy="84" r="1.6" fill="#142c49" />
      <path d="M42 28l-4 18M60 28v18M78 28l4 18" {...S} strokeWidth={1.2} />
    </Svg>
  );
}

export function Smile(p: P) {
  return (
    <Svg {...p}>
      <circle cx="60" cy="60" r="42" fill="#fbecee" />
      <circle cx="60" cy="60" r="30" {...S} fill="#fffdf9" />
      <path d="M48 54c2-3 6-3 8 0M64 54c2-3 6-3 8 0" {...S} />
      <path d="M46 66c6 10 22 10 28 0" {...S} stroke="#c91c35" />
      <circle cx="44" cy="64" r="4" fill="#f7c9d1" />
      <circle cx="76" cy="64" r="4" fill="#f7c9d1" />
    </Svg>
  );
}

export function Team(p: P) {
  return (
    <Svg {...p}>
      <circle cx="60" cy="62" r="42" fill="#fbecee" />
      <circle cx="40" cy="48" r="10" {...S} fill="#fffdf9" />
      <circle cx="80" cy="48" r="10" {...S} fill="#fffdf9" />
      <circle cx="60" cy="40" r="11" {...S} fill="#fffdf9" />
      <path d="M24 92c0-14 8-24 16-24s12 4 14 8M96 92c0-14-8-24-16-24s-12 4-14 8" {...S} />
      <path d="M42 98c0-18 8-30 18-30s18 12 18 30" {...S} fill="#f7c9d1" />
    </Svg>
  );
}

export function Rocket(p: P) {
  return (
    <Svg {...p}>
      <circle cx="60" cy="62" r="42" fill="#fbecee" />
      <path d="M60 16c14 12 18 30 14 52H46c-4-22 0-40 14-52z" {...S} fill="#fffdf9" />
      <circle cx="60" cy="42" r="7" {...S} fill="#eaf1f7" />
      <path d="M46 56l-12 16 14-2M74 56l12 16-14-2" {...S} fill="#f7c9d1" />
      <path d="M52 74c2 10 6 18 8 22 2-4 6-12 8-22" {...S} stroke="#c91c35" />
    </Svg>
  );
}

export function Bolt(p: P) {
  return (
    <Svg {...p}>
      <circle cx="60" cy="62" r="42" fill="#fbecee" />
      <path d="M66 18L36 66h22l-6 36 32-50H62z" {...S} fill="#fff4e0" />
      <path d="M90 30l6-6M96 46h8M22 46h-6M28 30l-6-6" {...S} stroke="#c91c35" />
    </Svg>
  );
}

export function Hands(p: P) {
  return (
    <Svg {...p}>
      <circle cx="60" cy="62" r="42" fill="#fbecee" />
      <path d="M60 46c-8-14-30-10-26 8 3 12 26 28 26 28s23-16 26-28c4-18-18-22-26-8z" {...S} fill="#f7c9d1" />
      <path d="M22 92c10-2 18-8 26-8h12M98 92c-10-2-18-8-26-8H60" {...S} />
    </Svg>
  );
}

export function Book(p: P) {
  return (
    <Svg {...p}>
      <circle cx="60" cy="62" r="42" fill="#fbecee" />
      <path d="M60 36c-10-6-24-6-34-2v58c10-4 24-4 34 2 10-6 24-6 34-2V34c-10-4-24-4-34 2z" {...S} fill="#fffdf9" />
      <path d="M60 36v58M34 48c6-2 12-2 18 0M34 58c6-2 12-2 18 0M68 48c6-2 12-2 18 0M68 58c6-2 12-2 18 0" {...S} strokeWidth={1.2} />
    </Svg>
  );
}

export function Stairs(p: P) {
  return (
    <Svg {...p}>
      <circle cx="60" cy="62" r="42" fill="#fbecee" />
      <path d="M22 96h20V80h18V64h18V48h20" {...S} />
      <path d="M86 48V22l14 6-14 6" {...S} stroke="#c91c35" fill="#f7c9d1" />
      <circle cx="50" cy="60" r="5" {...S} fill="#fffdf9" />
      <path d="M50 66v8M46 70h8" {...S} />
    </Svg>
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
