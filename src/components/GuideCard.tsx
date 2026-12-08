import Link from "next/link";
import type { Guide } from "@/content/types";
import { ArrowIcon, ClockIcon } from "./Icons";

export function GuideCard({ guide, categoryTitle }: { guide: Guide; categoryTitle?: string }) {
  return (
    <Link
      href={`/guides/${guide.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-card transition hover:-translate-y-1 hover:border-brand-200"
    >
      <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
        {categoryTitle && <span className="rounded-full bg-brand-50 px-3 py-1 text-brand-700">{categoryTitle}</span>}
        {guide.status === "draft" && <span className="rounded-full bg-amber-100 px-3 py-1 text-amber-900">Draft, awaiting review</span>}
      </div>
      <h3 className="mt-4 text-xl font-bold text-ink group-hover:text-brand-600">{guide.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{guide.description}</p>
      <div className="mt-6 flex items-center justify-between text-sm">
        <span className="flex items-center gap-1.5 text-muted"><ClockIcon width={16} height={16} /> {guide.readingMinutes} min read</span>
        <span className="inline-flex items-center gap-1 font-semibold text-brand-600">Read <ArrowIcon width={16} height={16} className="transition group-hover:translate-x-1" /></span>
      </div>
    </Link>
  );
}
