import type { Metadata } from "next";
import { Suspense } from "react";
import { AppointmentForm, AppointmentFormWithPrefill } from "@/components/AppointmentForm";
import { telHref, whatsappHref } from "@/components/Cta";
import { AlertIcon, ChatIcon, ClockIcon, MailIcon, PhoneIcon, PinIcon } from "@/components/Icons";
import { Tbc } from "@/components/Tbc";
import { PageHero } from "@/components/ui";
import { doctorFullName, formatAddress, getDoctor, getPractice, getServices } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDoctor();
  return {
    title: "Book an Appointment",
    description: `Request an appointment with ${doctorFullName(d)}, orthopaedic surgeon. Find clinic address, consultation hours and phone number.`,
    alternates: { canonical: "/contact" },
  };
}

export default async function ContactPage() {
  const [practice, services] = await Promise.all([getPractice(), getServices()]);
  const options = services.map(({ slug, title }) => ({ slug, title }));

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Book an appointment"
        intro="Send a request and the clinic will call you to confirm a time. For urgent problems, please call."
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]}
      />

      <div className="container-site grid gap-10 py-16 md:py-24 lg:grid-cols-[1.3fr_0.7fr]">
        <section id="appointment" aria-labelledby="form-heading" className="scroll-mt-28 rounded-2xl border border-line bg-white p-6 shadow-card md:p-10">
          <h2 id="form-heading" className="text-2xl font-extrabold text-ink">Appointment request</h2>
          <p className="mb-8 mt-2 text-muted">Fields marked * are required.</p>
          {/* The prefill reads ?service= from treatment-page CTAs; the plain form renders until it is ready. */}
          <Suspense fallback={<AppointmentForm services={options} />}>
            <AppointmentFormWithPrefill services={options} />
          </Suspense>
        </section>

        <aside className="space-y-6">
          {(practice.phone || practice.whatsapp) && (
            <section aria-label="Talk to the clinic" className="rounded-2xl bg-brand-900 p-6 text-white">
              <h2 className="text-lg font-bold">Prefer to talk?</h2>
              <p className="mt-1 text-sm text-white/80">Speak to the clinic team to book or ask about timings.</p>
              <div className="mt-4 flex flex-col gap-3">
                {practice.phone && (
                  <a href={telHref(practice.phone)} className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-5 py-3 font-semibold text-brand-700 hover:bg-brand-50">
                    <PhoneIcon width={20} height={20} /> Call {practice.phone}
                  </a>
                )}
                {practice.whatsapp && (
                  <a href={whatsappHref(practice.whatsapp, "Hello, I would like to book a consultation with Dr Aneesh M K.")} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 px-5 py-3 font-semibold text-white hover:bg-white/10">
                    <ChatIcon width={20} height={20} /> Message on WhatsApp
                  </a>
                )}
              </div>
            </section>
          )}

          <div role="note" className="flex gap-3 rounded-2xl border border-amber-300 bg-amber-50 p-5 text-sm text-amber-950">
            <AlertIcon width={20} height={20} className="mt-0.5 shrink-0" />
            <p>{practice.emergencyNote}</p>
          </div>

          {practice.locations.map((loc) => (
            <section key={loc.id} aria-label={loc.name ?? "Clinic"} className="rounded-2xl bg-surface p-6">
              <h2 className="text-lg font-bold text-ink"><Tbc value={loc.name} label="Clinic name" /></h2>
              <ul className="mt-4 space-y-4 text-sm text-muted">
                <li className="flex gap-3"><PinIcon width={20} height={20} className="shrink-0 text-brand-600" />
                  <span>
                    <Tbc value={formatAddress(loc)} label="Address" />
                    {loc.mapUrl && <><br /><a href={loc.mapUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-brand-600 underline">Open in Google Maps</a></>}
                  </span>
                </li>
                <li className="flex gap-3"><ClockIcon width={20} height={20} className="shrink-0 text-brand-600" />
                  {loc.hours?.length ? (
                    <ul>{loc.hours.map((h) => <li key={h.days}>{h.days}: {h.opens}–{h.closes}</li>)}</ul>
                  ) : <Tbc value={null} label="Hours" />}
                </li>
              </ul>
            </section>
          ))}

          <section aria-label="Phone and email" className="rounded-2xl bg-surface p-6">
            <ul className="space-y-4 text-sm text-muted">
              <li className="flex gap-3"><PhoneIcon width={20} height={20} className="shrink-0 text-brand-600" />
                {practice.phone ? <a href={`tel:${practice.phone.replace(/\s/g, "")}`} className="font-semibold text-ink">{practice.phone}</a> : <Tbc value={null} label="Phone" />}
              </li>
              <li className="flex gap-3"><MailIcon width={20} height={20} className="shrink-0 text-brand-600" />
                {practice.email ? <a href={`mailto:${practice.email}`} className="font-semibold text-ink">{practice.email}</a> : <Tbc value={null} label="Email" />}
              </li>
            </ul>
          </section>
        </aside>
      </div>
    </>
  );
}
