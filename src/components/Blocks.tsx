import type { Block } from "@/content/types";
import { AlertIcon } from "./Icons";

/** Renders CMS-style rich-text blocks. Headings get ids so they can be linked. */
export function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-5 text-lg leading-relaxed text-muted">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return <h2 key={i} id={slugify(b.text)} className="scroll-mt-28 pt-6 text-2xl font-extrabold text-ink">{b.text}</h2>;
          case "p":
            return <p key={i}>{b.text}</p>;
          case "ul":
            return (
              <ul key={i} className="list-disc space-y-2 pl-6 marker:text-accent-600">
                {b.items.map((it) => <li key={it}>{it}</li>)}
              </ul>
            );
          case "callout":
            return (
              <div
                key={i}
                role="note"
                className={`flex gap-3 rounded-xl border p-5 text-base ${b.tone === "warning" ? "border-amber-300 bg-amber-50 text-amber-950" : "border-brand-200 bg-brand-50 text-brand-900"}`}
              >
                <AlertIcon width={20} height={20} className="mt-0.5 shrink-0" />
                <p>{b.text}</p>
              </div>
            );
        }
      })}
    </div>
  );
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}
