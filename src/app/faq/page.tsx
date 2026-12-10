import type { Metadata } from "next";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { InlineCta } from "@/components/Cta";
import { CtaBand, FaqList, PageHero } from "@/components/ui";
import { getGeneralFaqs, getServices } from "@/lib/content";
import { faqJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: "Answers to common questions about orthopaedic consultations, treatments, appointments and what to bring to your visit.",
  alternates: { canonical: "/faq" },
};

export default async function FaqPage() {
  const [general, services] = await Promise.all([getGeneralFaqs(), getServices()]);
  const all = [...general, ...services.flatMap((s) => s.faqs)];

  return (
    <>
      <JsonLd data={faqJsonLd(all)} />
      <PageHero
        eyebrow="FAQs"
        title="Frequently asked questions"
        intro="General information about orthopaedic care and visiting the clinic. For advice about your own condition, please book a consultation."
        crumbs={[{ name: "Home", href: "/" }, { name: "FAQs", href: "/faq" }]}
      />
      <div className="container-site max-w-4xl space-y-14 py-16 md:py-24">
        <section aria-labelledby="general">
          <h2 id="general" className="mb-6 text-2xl font-extrabold text-ink">Visiting the clinic</h2>
          <FaqList faqs={general} />
          <div className="mt-8">
            <InlineCta
              title="Did not find your answer?"
              text="Ask the clinic directly, or request a consultation to discuss your own situation."
              bookLabel="Request a consultation"
            />
          </div>
        </section>
        {services.filter((s) => s.faqs.length).map((s) => (
          <section key={s.slug} aria-labelledby={`faq-${s.slug}`}>
            <div className="mb-6 flex items-baseline justify-between gap-4">
              <h2 id={`faq-${s.slug}`} className="text-2xl font-extrabold text-ink">{s.title}</h2>
              <span className="flex shrink-0 flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
                <Link href={`/services/${s.slug}`} className="text-brand-600 hover:underline">About this treatment →</Link>
                <Link href={`/contact?service=${s.slug}#appointment`} className="text-accent-600 hover:underline">Book a consultation →</Link>
              </span>
            </div>
            <FaqList faqs={s.faqs} />
          </section>
        ))}
      </div>
      <CtaBand title="Have a question about your own condition?" text="Request a consultation and get answers specific to you. The clinic will call you back to confirm a time." />
    </>
  );
}
