import pages from "@content/pages.json";

type Item = { kind: string; label: string; text: string };
type Page = keyof typeof pages;

/** content/pages.json から、セクション名で本文を取り出す */
export function sec(page: Page, title: string): Item[] {
  const s = (pages[page] as { title: string; items: Item[] }[]).find((x) => x.title === title);
  if (!s) throw new Error(`pages.json: ${page} / ${title} がありません`);
  return s.items;
}

export const heading = (items: Item[]) => items.find((i) => i.kind === "heading")?.text ?? "";
export const texts = (items: Item[], label = "") => items.filter((i) => i.kind === "text" && i.label === label).map((i) => i.text);
export const lines = (text: string) => text.split("\n");

/** 段落ごとに <p> で出す */
export function Paras({ text, className }: { text: string | string[]; className?: string }) {
  const list = (Array.isArray(text) ? text : [text]).flatMap(lines);
  return (
    <>
      {list.map((l, i) => (
        <p key={i} className={className}>
          {l}
        </p>
      ))}
    </>
  );
}
