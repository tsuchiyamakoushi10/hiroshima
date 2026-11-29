type Item = { kind: string; label: string; text: string };
type Section = { title: string; items: Item[] };

/** 原稿シート由来のセクション（content/pages.json）をそのまま描画する */
export default function Sections({ sections }: { sections: Section[] }) {
  return (
    <>
      {sections.map((sec, i) => (
        <section className="section narrow" key={i}>
          {sec.title !== "ページ導入" && sec.title !== "応募CTA" ? <h2>{sec.title}</h2> : null}
          {sec.items.map((it, j) => {
            if (it.kind === "heading") return <h3 key={j}>{it.text}</h3>;
            if (it.kind === "steps")
              return (
                <ol className="steps" key={j}>
                  {it.text.split("→").map((s) => (
                    <li key={s}>{s.trim()}</li>
                  ))}
                </ol>
              );
            return (
              <div key={j}>
                {it.label ? <span className="label">{it.label}</span> : null}
                {it.text.split("\n").map((line, k) => (
                  <p key={k}>{line}</p>
                ))}
              </div>
            );
          })}
        </section>
      ))}
    </>
  );
}
