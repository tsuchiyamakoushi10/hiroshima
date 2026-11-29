import SectionHead from "./SectionHead";

export default function PageHead({ en, ja, children }: { en: string; ja: string; children?: React.ReactNode }) {
  return (
    <div className="pagehead">
      <div className="container">
        <SectionHead en={en} ja={ja} as="h1">
          {children}
        </SectionHead>
      </div>
    </div>
  );
}
