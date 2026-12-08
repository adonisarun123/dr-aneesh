import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Blocks, slugify } from "@/components/Blocks";
import { GuideCard } from "@/components/GuideCard";
import { AlertIcon, CheckIcon, ClockIcon, ServiceIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, PageHero } from "@/components/ui";
import { doctorFullName, getDoctor, getGuide, getGuideCategories, getGuides, getServices, siteUrl } from "@/lib/content";
import { breadcrumbJsonLd, guideJsonLd } from "@/lib/jsonld";

export async function generateStaticParams() {
  return (await getGuides()).map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = await getGuide(slug);
  if (!g) return {};
  const name = doctorFullName(await getDoctor());
  return {
    title: g.title,
    description: g.description,
    alternates: { canonical: `/guides/${g.slug}` },
    authors: [{ name, url: "/about" }],
    openGraph: {
      type: "article",
      title: g.title,
      description: g.description,
      url: `/guides/${g.slug}`,
      ...(g.publishedAt ? { publishedTime: g.publishedAt } : {}),
      ...(g.reviewedAt ? { modifiedTime: g.reviewedAt } : {}),
      authors: [name],
    },
    // Drafts are visible for review but kept out of search until the doctor has reviewed them.
    ...(g.status === "draft" ? { robots: { index: false, follow: true } } : {}),
  };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default async function GuidePage({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  const [g, doctor, services, categories, all] = await Promise.all([getGuide(slug), getDoctor(), getServices(), getGuideCategories(), getGuides()]);
  if (!g) notFound();
  const base = siteUrl();
  const name = doctorFullName(doctor);
  const category = categories.find((c) => c.slug === g.category);
  const related = services.filter((s) => g.relatedServices.includes(s.slug));
  const more = all.filter((o) => o.slug !== g.slug && (o.category === g.category || o.relatedServices.some((r) => g.relatedServices.includes(r)))).slice(0, 3);
  const toc = g.body.filter((b) => b.type === "h2");

  return (
    <>
      <JsonLd data={guideJsonLd(base, g, name, category?.title ?? "Patient Guides")} />
      <JsonLd data={breadcrumbJsonLd(base, [{ name: "Home", path: "/" }, { name: "Patient Guides", path: "/guides" }, { name: g.title, path: `/guides/${g.slug}` }])} />

      <PageHero
        eyebrow={category?.title ?? "Patient Guide"}
        title={g.title}
        intro={g.description}
        crumbs={[{ name: "Home", href: "/" }, { name: "Patient Guides", href: "/guides" }, { name: g.title, href: `/guides/${g.slug}` }]}
      />

      <div className="container-site grid gap-12 py-12 md:py-16 lg:grid-cols-[1fr_20rem]">
        <article className="min-w-0 max-w-3xl">
          {g.status === "draft" && (
            <div role="note" className="mb-8 flex gap-3 rounded-xl border border-amber-300 bg-amber-50 p-5 text-amber-950">
              <AlertIcon width={20} height={20} className="mt-0.5 shrink-0" />
              <p><strong>Draft:</strong> this guide is awaiting medical review by {name} before it is published.</p>
            </div>
          )}

          {/* Byline: author + review status (E-E-A-T) */}
          <div className="flex flex-wrap items-center gap-4 border-b border-line pb-6">
            {doctor.photo && (
              <Image src={doctor.photo.src} alt="" width={56} height={56} sizes="56px" className="h-14 w-14 rounded-full bg-surface object-cover object-top" />
            )}
            <div className="text-sm">
              <p className="font-semibold text-ink">
                Written by <Link href="/about" className="text-brand-600 hover:underline">{name}</Link>, {doctor.role}
              </p>
              <p className="mt-0.5 flex flex-wrap items-center gap-x-3 text-muted">
                {g.status === "reviewed" && g.reviewedAt ? <span>Medically reviewed {fmt(g.reviewedAt)}</span> : <span>Not yet medically reviewed</span>}
                <span className="flex items-center gap-1"><ClockIcon width={14} height={14} /> {g.readingMinutes} min read</span>
              </p>
            </div>
          </div>

          <section aria-labelledby="takeaways" className="mt-8 rounded-2xl bg-surface p-6 md:p-8">
            <h2 id="takeaways" className="text-lg font-bold text-ink">Key takeaways</h2>
            <ul className="mt-4 space-y-3">
              {g.keyTakeaways.map((k) => (
                <li key={k} className="flex gap-3 text-ink"><CheckIcon width={20} height={20} className="mt-0.5 shrink-0 text-accent-600" /> {k}</li>
              ))}
            </ul>
          </section>

          <div className="mt-6">
            <Blocks blocks={g.body} />
          </div>

          <p className="mt-12 rounded-xl border border-line bg-surface p-5 text-sm text-muted">
            This guide is general information and does not replace advice from a doctor who has examined you. If you are worried about your symptoms, book a consultation. In an emergency, call 112.
          </p>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          {toc.length > 1 && (
            <nav aria-label="On this page" className="rounded-2xl border border-line p-6">
              <h2 className="font-bold text-ink">On this page</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {toc.map((h) => h.type === "h2" && (
                  <li key={h.text}><a href={`#${slugify(h.text)}`} className="text-muted hover:text-brand-600">{h.text}</a></li>
                ))}
              </ul>
            </nav>
          )}
          {related.length > 0 && (
            <nav aria-label="Related treatments" className="rounded-2xl border border-line p-6">
              <h2 className="font-bold text-ink">Related treatments</h2>
              <ul className="mt-3 space-y-1">
                {related.map((s) => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`} className="flex items-center gap-3 rounded-lg px-2 py-2 text-muted hover:bg-surface hover:text-brand-600">
                      <ServiceIcon name={s.icon} width={20} height={20} /> {s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <div className="rounded-2xl bg-brand-900 p-7 text-white">
            <h2 className="text-xl font-bold">Need advice for your situation?</h2>
            <p className="mt-2 text-sm text-white/80">Request a consultation and the clinic will call you back.</p>
            <Link href="/contact#appointment" className="mt-5 inline-flex w-full justify-center rounded-full bg-white px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50">Request appointment</Link>
          </div>
        </aside>
      </div>

      {more.length > 0 && (
        <section aria-labelledby="more-guides" className="bg-surface py-16">
          <div className="container-site">
            <h2 id="more-guides" className="text-2xl font-extrabold text-ink">More patient guides</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((o) => <GuideCard key={o.slug} guide={o} categoryTitle={categories.find((c) => c.slug === o.category)?.title} />)}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
