import Link from "next/link";
import type { Faq, Service } from "@/content/types";
import { ContactButtons } from "./Cta";
import { ArrowIcon, PlusIcon, ServiceIcon } from "./Icons";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  id,
}: {
  eyebrow?: string;
  title: string;
  intro?: string;
  align?: "left" | "center";
  id?: string;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-2xl text-center" : "max-w-2xl"}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <h2 id={id} className="mt-3 text-3xl font-extrabold text-ink md:text-4xl">{title}</h2>
      {intro && <p className="mt-4 text-lg leading-relaxed text-muted">{intro}</p>}
    </div>
  );
}

export function PageHero({ eyebrow, title, intro, crumbs }: { eyebrow?: string; title: string; intro?: string; crumbs?: { name: string; href: string }[] }) {
  return (
    <section className="relative overflow-hidden bg-surface">
      <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-100 blur-3xl" />
      <div aria-hidden className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-accent-400/15 blur-3xl" />
      <div className="container-site relative py-14 md:py-20">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5 text-sm text-muted">
            <ol className="flex flex-wrap items-center gap-2">
              {crumbs.map((c, i) => (
                <li key={c.href} className="flex items-center gap-2">
                  {i > 0 && <span aria-hidden>/</span>}
                  {i === crumbs.length - 1 ? (
                    <span aria-current="page" className="font-semibold text-ink">{c.name}</span>
                  ) : (
                    <Link href={c.href} className="hover:text-brand-600 hover:underline">{c.name}</Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-ink md:text-5xl">{title}</h1>
        {intro && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>}
      </div>
    </section>
  );
}

export function ServiceCard({ service }: { service: Service }) {
  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 shadow-card transition hover:-translate-y-1 hover:border-brand-200"
    >
      <span className="grid h-14 w-14 place-items-center rounded-2xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
        <ServiceIcon name={service.icon} width={28} height={28} />
      </span>
      <h3 className="mt-6 text-xl font-bold text-ink">{service.title}</h3>
      <p className="mt-3 flex-1 leading-relaxed text-muted">{service.summary}</p>
      <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-brand-600">
        Learn more <ArrowIcon width={18} height={18} className="transition group-hover:translate-x-1" />
      </span>
    </Link>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="divide-y divide-line rounded-2xl border border-line bg-white">
      {faqs.map((f) => (
        <details key={f.question} className="group px-6 py-5">
          <summary className="flex cursor-pointer items-start justify-between gap-6 text-left text-lg font-bold text-ink">
            <h3 className="text-lg font-bold">{f.question}</h3>
            <span className="faq-icon mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-600 transition-transform">
              <PlusIcon width={18} height={18} />
            </span>
          </summary>
          <p className="mt-3 pr-12 leading-relaxed text-muted">{f.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  title = "Back pain, joint pain or an injury holding you back?",
  text = "Request a consultation and the clinic will call you back to confirm a time.",
  service,
  bookLabel,
}: {
  title?: string;
  text?: string;
  service?: string | null;
  bookLabel?: string;
} = {}) {
  return (
    <section className="container-site py-16">
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-brand-600 to-brand-900 px-8 py-12 text-white md:px-14">
        <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-accent-400/30 blur-2xl" />
        <div className="relative flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl font-extrabold">{title}</h2>
            <p className="mt-3 text-white/85">{text}</p>
          </div>
          <div className="shrink-0">
            <ContactButtons service={service} bookLabel={bookLabel} tone="dark" />
          </div>
        </div>
      </div>
    </section>
  );
}

/** Illustrated stand-in until a real, consented photo of the doctor is supplied. */
export function PortraitPlaceholder({ className = "" }: { className?: string }) {
  return (
    <div
      role="img"
      aria-label="Photo of Dr Aneesh M K coming soon"
      className={`relative grid place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-brand-100 via-surface-2 to-white ${className}`}
    >
      <svg viewBox="0 0 200 240" className="h-3/4 w-3/4 text-brand-200" aria-hidden>
        <circle cx="100" cy="78" r="44" fill="currentColor" />
        <path d="M20 240c0-55 36-92 80-92s80 37 80 92Z" fill="currentColor" />
        <path d="M80 150l20 40 20-40" fill="#fff" opacity=".8" />
      </svg>
      <span className="absolute right-4 top-4 whitespace-nowrap rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-muted">
        Photo coming soon
      </span>
    </div>
  );
}
