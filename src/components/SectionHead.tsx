type Props = { en: string; ja: string; children?: React.ReactNode; aside?: React.ReactNode; as?: "h1" | "h2"; id?: string };

/** 英字見出し＋日本語ラベル＋赤い筆線。children はリード文。スクロールで筆線が引かれる */
export default function SectionHead({ en, ja, children, aside, as = "h2", id }: Props) {
  const Lead = as;
  return (
    <div className="head rv" id={id}>
      <div>
        <div className="head__en">{en}</div>
        <p className="head__ja">{ja}</p>
        <svg aria-hidden="true" className="head__swoosh draw" viewBox="0 0 300 36">
          <path d="M2 28C90 40 196 28 298 4" stroke="#c91c35" strokeWidth="1.4" fill="none" strokeLinecap="round" pathLength={1} />
        </svg>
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
