import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { telHref, whatsappHref } from "@/components/Cta";
import { GuideCard } from "@/components/GuideCard";
import { AlertIcon, ArrowIcon, ChatIcon, CheckIcon, PhoneIcon, PinIcon, ServiceIcon } from "@/components/Icons";
import { doctorFullName, getDoctor, getGuideCategories, getGuides, getPractice, getService } from "@/lib/content";

// Reached only after a successful appointment request: keep it out of search results and the sitemap.
export const metadata: Metadata = {
  title: "Thank you",
  description: "Your appointment request has been received.",
  robots: { index: false, follow: false },
  alternates: { canonical: "/thank-you" },
};

const nextSteps = [
  { title: "The clinic will call you", text: "The team will contact you on the phone number you gave to confirm a date and time." },
  { title: "Gather your reports", text: "Keep any previous X-rays, MRI or CT scans, reports and a list of your current medicines ready for the visit." },
  { title: "Attend your consultation", text: "You will be examined, your concerns discussed, and a clear plan explained." },
];

export default async function ThankYouPage({ searchParams }: PageProps<"/thank-you">) {
  const [practice, doctor] = await Promise.all([getPractice(), getDoctor()]);
  const name = doctorFullName(doctor);
  const mapped = practice.locations.filter((l) => l.mapUrl);

  return (
    <>
      <section className="relative overflow-hidden bg-surface">
        <div aria-hidden className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-brand-100 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 left-10 h-72 w-72 rounded-full bg-accent-400/15 blur-3xl" />
        <div className="container-site relative flex flex-col items-center py-16 text-center md:py-24">
          <span className="grid h-16 w-16 place-items-center rounded-full bg-accent-500 text-white shadow-card">
            <CheckIcon width={32} height={32} />
          </span>
          <p className="eyebrow mt-6">Request received</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold text-ink md:text-5xl">Thank you. We have your request.</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">
            The clinic will call you to confirm a time with {name}. This is a request, not a confirmed booking yet.
          </p>
        </div>
      </section>

      <section aria-labelledby="next-heading" className="container-site py-16 md:py-20">
        <h2 id="next-heading" className="text-center text-3xl font-extrabold text-ink">What happens next</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-3">
          {nextSteps.map((step, i) => (
            <li key={step.title} className="rounded-2xl border border-line bg-white p-7 shadow-card">
              <span className="font-display text-5xl font-extrabold text-brand-100">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>

        <div role="note" className="mx-auto mt-10 flex max-w-3xl gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950">
          <AlertIcon width={20} height={20} className="mt-0.5 shrink-0" />
          <p>{practice.emergencyNote}</p>
        </div>
      </section>

      <section aria-labelledby="meanwhile-heading" className="bg-surface py-16 md:py-20">
        <div className="container-site">
          <h2 id="meanwhile-heading" className="text-3xl font-extrabold text-ink">While you wait</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {(practice.phone || practice.whatsapp) && (
              <div className="flex flex-col rounded-2xl bg-brand-900 p-7 text-white">
                <h3 className="text-xl font-bold">Need to change something?</h3>
                <p className="mt-2 flex-1 text-sm text-white/80">Contact the clinic if your details or availability have changed.</p>
                <div className="mt-5 flex flex-col gap-3">
                  {practice.phone && (
                    <a href={telHref(practice.phone)} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50">
                      <PhoneIcon width={20} height={20} /> Call the clinic
                    </a>
                  )}
                  {practice.whatsapp && (
                    <a href={whatsappHref(practice.whatsapp, "Hello, I sent an appointment request on the website.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 font-semibold text-white hover:bg-white/10">
                      <ChatIcon width={20} height={20} /> WhatsApp us
                    </a>
                  )}
                </div>
              </div>
            )}

            {mapped.length > 0 && (
              <div className="flex flex-col rounded-2xl border border-line bg-white p-7 shadow-card">
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-50 text-brand-600"><PinIcon /></span>
                <h3 className="mt-5 text-xl font-bold text-ink">Plan your visit</h3>
                <p className="mt-2 flex-1 text-muted">Check the route to the clinic before your appointment.</p>
                <ul className="mt-5 space-y-2">
                  {mapped.map((l) => (
                    <li key={l.id}>
                      <a href={l.mapUrl!} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 font-semibold text-brand-600 hover:underline">
                        Directions to {l.name ?? "the clinic"} <ArrowIcon width={16} height={16} />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-col rounded-2xl border border-line bg-white p-7 shadow-card">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-400/15 text-accent-600"><CheckIcon /></span>
              <h3 className="mt-5 text-xl font-bold text-ink">Get to know {name}</h3>
              <p className="mt-2 flex-1 text-muted">Read about his training, experience and approach to care.</p>
              <Link href="/about" className="mt-5 inline-flex items-center gap-2 font-semibold text-brand-600 hover:underline">
                Read the profile <ArrowIcon width={16} height={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Suspense fallback={null}>
        <RelatedReading searchParams={searchParams} />
      </Suspense>

      <section className="container-site flex flex-col items-center py-16 text-center">
        <p className="text-muted">Want to book for a family member too?</p>
        <div className="mt-4 flex flex-wrap justify-center gap-3">
          <Link href="/contact#appointment" className="rounded-full bg-brand-600 px-6 py-3 font-semibold text-white hover:bg-brand-700">Send another request</Link>
          <Link href="/" className="rounded-full border border-line px-6 py-3 font-semibold text-ink hover:border-brand-200 hover:text-brand-600">Back to home</Link>
        </div>
      </section>
    </>
  );
}

/** Treatment page and guides that match the reason for visit chosen in the form. */
async function RelatedReading({ searchParams }: { searchParams: PageProps<"/thank-you">["searchParams"] }) {
  const raw = (await searchParams).service;
  const slug = typeof raw === "string" ? raw : null;
  const [service, guides, categories] = await Promise.all([slug ? getService(slug) : undefined, getGuides(), getGuideCategories()]);
  const related = (service ? guides.filter((g) => g.relatedServices.includes(service.slug)) : guides).slice(0, 3);

  return (
    <section aria-labelledby="reading-heading" className="container-site pt-16 md:pt-20">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="eyebrow">Prepare for your visit</p>
          <h2 id="reading-heading" className="mt-3 text-3xl font-extrabold text-ink">
            {service ? `Read up on ${service.title.toLowerCase()}` : "Helpful patient guides"}
          </h2>
        </div>
        {service ? (
          <Link href={`/services/${service.slug}`} className="inline-flex shrink-0 items-center gap-2 font-semibold text-brand-600 hover:underline">
            <ServiceIcon name={service.icon} width={20} height={20} /> About {service.title} →
          </Link>
        ) : (
          <Link href="/guides" className="shrink-0 font-semibold text-brand-600 hover:underline">All patient guides →</Link>
        )}
      </div>
      {related.length > 0 && (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((g) => <GuideCard key={g.slug} guide={g} categoryTitle={categories.find((c) => c.slug === g.category)?.title} />)}
        </div>
      )}
    </section>
  );
}
