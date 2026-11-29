type Props = { en: string; ja: string; children?: React.ReactNode; aside?: React.ReactNode; as?: "h1" | "h2" };

/** 英字見出し＋日本語ラベル＋赤い筆線。children はリード文。 */
export default function SectionHead({ en, ja, children, aside, as = "h2" }: Props) {
  const Lead = as;
  return (
    <div className="head">
      <div>
        <div className="head__en">{en}</div>
        <p className="head__ja">{ja}</p>
        <svg aria-hidden="true" className="head__swoosh" viewBox="0 0 300 36">
          <path d="M2 28C90 40 196 28 298 4" stroke="#c91c35" strokeWidth="1.4" fill="none" strokeLinecap="round" />
        </svg>
      </div>
      {children ? <Lead className="head__lead">{children}</Lead> : null}
      {aside}
    </div>
  );
}

export function Wave({ style }: { style?: React.CSSProperties }) {
  return (
    <svg aria-hidden="true" className="wave" viewBox="0 0 1000 300" preserveAspectRatio="none" style={style}>
      <path d="M0 160C260 50 400 270 700 110S920 10 1000 40V300H0Z" fill="#fbecee" />
    </svg>
  );
}
