type Props = { en: string; ja: string; children?: React.ReactNode; aside?: React.ReactNode; as?: "h1" | "h2"; id?: string; /** 赤い下線を付ける（多用しない。TOPの一部の見出しだけ） */ line?: boolean };

/** 英字見出し＋日本語ラベル（line で赤い下線）。children はリード文 */
export default function SectionHead({ en, ja, children, aside, as = "h2", id, line = false }: Props) {
  const Lead = as;
  return (
    <div className={`head rv${line ? " head--line" : ""}`} id={id}>
      <div>
        <div className="head__en">{en}</div>
        <p className="head__ja">{ja}</p>
        {line ? <Underline /> : null}
      </div>
      {children ? <Lead className="head__lead">{children}</Lead> : null}
      {aside}
    </div>
  );
}

export function Wave({ style, className }: { style?: React.CSSProperties; className?: string }) {
  return (
    <svg aria-hidden="true" className={`wave${className ? ` ${className}` : ""}`} viewBox="0 0 1000 300" preserveAspectRatio="none" style={style}>
      <path d="M0 160C260 50 400 270 700 110S920 10 1000 40V300H0Z" fill="#fbecee" />
    </svg>
  );
}

/** 見出しの下の赤い線（public/deco/underline.svg と同じ形）。見出しの幅いっぱいに伸びる。表示時に線が引かれる */
export function Underline({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" className={`uline ${className}`} viewBox="0 12 700 92" preserveAspectRatio="none">
      <path d="M5 75C160 130 320 5 500 25S670 60 695 40" stroke="#c91c35" strokeWidth="2" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
