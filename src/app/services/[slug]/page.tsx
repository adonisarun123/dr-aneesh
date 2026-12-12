import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { InlineCta } from "@/components/Cta";
import { CheckIcon, ServiceIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { CtaBand, FaqList, PageHero } from "@/components/ui";
import { GuideCard } from "@/components/GuideCard";
import { doctorFullName, getDoctor, getGuides, getService, getServices, siteUrl } from "@/lib/content";
import { breadcrumbJsonLd, faqJsonLd, medicalWebPageJsonLd } from "@/lib/jsonld";

export async function generateStaticParams() {
  return (await getServices()).map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = await getService(slug);
  if (!s) return {};
  return {
    title: s.title,
    description: s.summary,
    alternates: { canonical: `/services/${s.slug}` },
    openGraph: { title: s.title, description: s.summary, url: `/services/${s.slug}` },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const [s, all, guides, doctor] = await Promise.all([getService(slug), getServices(), getGuides(), getDoctor()]);
  if (!s) notFound();
  const name = doctorFullName(doctor);
  const wa = `Hello, I would like to book a consultation with ${name} about ${s.title.toLowerCase()}.`;
  const base = siteUrl();

  return (
    <>
      <JsonLd data={medicalWebPageJsonLd(base, s)} />
      <JsonLd data={breadcrumbJsonLd(base, [{ name: "Home", path: "/" }, { name: "Treatments", path: "/services" }, { name: s.title, path: `/services/${s.slug}` }])} />
      {s.faqs.length > 0 && <JsonLd data={faqJsonLd(s.faqs)} />}

      <PageHero
        eyebrow="Treatment"
        title={s.title}
        intro={s.summary}
        crumbs={[{ name: "Home", href: "/" }, { name: "Treatments", href: "/services" }, { name: s.title, href: `/services/${s.slug}` }]}
      />

      <div className="container-site grid gap-12 py-16 md:py-24 lg:grid-cols-[1fr_20rem]">
        <article className="min-w-0">
          <section aria-labelledby="overview">
            <h2 id="overview" className="text-3xl font-extrabold text-ink">Overview</h2>
            <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
              {s.overview.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
            </div>
          </section>

          <section aria-labelledby="conditions" className="mt-14">
            <h2 id="conditions" className="text-2xl font-extrabold text-ink">Conditions commonly treated</h2>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {s.conditions.map((c) => (
                <li key={c} className="flex items-start gap-3 rounded-xl bg-surface px-5 py-4 text-ink">
                  <CheckIcon width={20} height={20} className="mt-0.5 shrink-0 text-accent-600" /> {c}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <InlineCta
                title="Living with one of these conditions?"
                text={`Get it assessed by ${name}. Your request will be marked for ${s.title.toLowerCase()}, so the clinic knows what you need.`}
                service={s.slug}
                bookLabel="Book an assessment"
                whatsappText={wa}
              />
            </div>
          </section>

          <section aria-labelledby="expect" className="mt-14">
            <h2 id="expect" className="text-2xl font-extrabold text-ink">What to expect</h2>
            <ol className="mt-6 space-y-5 border-l-2 border-brand-100 pl-8">
              {s.whatToExpect.map((step, i) => (
                <li key={step.title} className="relative">
                  <span aria-hidden className="absolute -left-[2.6rem] top-0 grid h-8 w-8 place-items-center rounded-full bg-brand-600 text-sm font-bold text-white">{i + 1}</span>
                  <h3 className="text-lg font-bold text-ink">{step.title}</h3>
                  <p className="mt-1 leading-relaxed text-muted">{step.text}</p>
                </li>
              ))}
            </ol>
            <p className="mt-8 text-muted">
              The first step is always a consultation.{" "}
              <Link href={`/contact?service=${s.slug}#appointment`} className="font-semibold text-brand-600 underline">
                Request yours now
              </Link>{" "}
              and the clinic will call you to confirm a time.
            </p>
          </section>

          {s.faqs.length > 0 && (
            <section aria-labelledby="faqs" className="mt-14">
              <h2 id="faqs" className="mb-6 text-2xl font-extrabold text-ink">Questions about {s.title.toLowerCase()}</h2>
              <FaqList faqs={s.faqs} />
            </section>
          )}

          <p className="mt-12 rounded-xl border border-line bg-surface p-5 text-sm text-muted">
            This page is general information and does not replace a consultation. Treatment choices and recovery vary from person to person.
          </p>
        </article>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          <InlineCta
            variant="dark"
            title="Discuss your options"
            text={`Request a consultation about ${s.title.toLowerCase()} and the clinic will call you back.`}
            service={s.slug}
            bookLabel="Request appointment"
            whatsappText={wa}
          />
          <nav aria-label="Other treatments" className="rounded-2xl border border-line p-6">
            <h2 className="font-bold text-ink">Other treatments</h2>
            <ul className="mt-3 space-y-1">
              {all.filter((o) => o.slug !== s.slug).map((o) => (
                <li key={o.slug}>
                  <Link href={`/services/${o.slug}`} className="flex items-center gap-3 rounded-lg px-2 py-2 text-muted hover:bg-surface hover:text-brand-600">
                    <ServiceIcon name={o.icon} width={20} height={20} /> {o.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </aside>
      </div>
      {(() => {
        const related = guides.filter((g) => g.relatedServices.includes(s.slug)).slice(0, 3);
        return related.length ? (
          <section aria-labelledby="related-guides" className="bg-surface py-16">
            <div className="container-site">
              <h2 id="related-guides" className="text-2xl font-extrabold text-ink">Patient guides</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((g) => <GuideCard key={g.slug} guide={g} />)}
              </div>
            </div>
          </section>
        ) : null;
      })()}
      <CtaBand
        title={`Talk to ${name} about ${s.title.toLowerCase()}`}
        text="Get a proper examination, a clear diagnosis and an honest view of your options, including non-surgical care."
        service={s.slug}
        bookLabel="Book a consultation"
      />
    </>
  );
}
