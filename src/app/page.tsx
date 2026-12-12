import type { Metadata } from "next";
import Link from "next/link";
import { CalendarIcon, CheckIcon, ClockIcon, PhoneIcon, ShieldIcon, StethoscopeIcon, UsersIcon } from "@/components/Icons";
import { InlineCta } from "@/components/Cta";
import { Tbc } from "@/components/Tbc";
import { CtaBand, FaqList, PortraitPlaceholder, SectionHeading, ServiceCard } from "@/components/ui";
import { doctorFullName, getDoctor, getGeneralFaqs, getPractice, getServices } from "@/lib/content";
import Image from "next/image";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const approach = [
  { icon: StethoscopeIcon, title: "Careful diagnosis", text: "A thorough history, examination and the right imaging, so treatment is based on the actual cause of your symptoms." },
  { icon: ShieldIcon, title: "Non-surgical care first", text: "Medication, physiotherapy and lifestyle changes are considered before surgery, wherever they are appropriate." },
  { icon: UsersIcon, title: "Decisions made together", text: "Clear explanations of options, benefits, risks and recovery, so you can make an informed choice." },
];

const journey = [
  { title: "Request a visit", text: "Use the form or call the clinic. The team calls back to confirm a time." },
  { title: "Consultation", text: "Bring previous scans and reports. You will be examined and your concerns discussed." },
  { title: "Treatment plan", text: "You receive a clear plan: tests if needed, non-surgical care, or surgery when it is the right option." },
  { title: "Recovery & follow-up", text: "Progress is reviewed at follow-up visits, with physiotherapy guidance along the way." },
];

export default async function Home() {
  const [practice, doctor, services, faqs] = await Promise.all([getPractice(), getDoctor(), getServices(), getGeneralFaqs()]);
  const name = doctorFullName(doctor);
  const loc = practice.locations[0];
  const hours = loc?.hours;

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-surface to-white">
        <div aria-hidden className="absolute -left-40 top-10 h-96 w-96 rounded-full bg-brand-100/70 blur-3xl" />
        <div aria-hidden className="absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-accent-400/20 blur-3xl" />
        <div className="container-site relative grid items-center gap-12 pb-24 pt-14 md:pt-20 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1.5 text-sm font-semibold text-brand-700 shadow-card">
              <span className="h-2 w-2 rounded-full bg-accent-500" aria-hidden /> {doctor.role}
            </p>
            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] text-ink sm:text-5xl lg:text-6xl">
              Expert care for your <span className="text-brand-600">spine, joints</span> and <span className="text-accent-600">mobility</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              {name} is an orthopaedic and spine surgeon in Bengaluru treating back and neck problems, joint arthritis and complex fractures, with a clear plan and surgery only when it is the right option.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact#appointment" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-sm transition hover:bg-brand-700">
                <CalendarIcon width={20} height={20} /> Request an appointment
              </Link>
              <Link href="/services" className="inline-flex items-center rounded-full border border-line bg-white px-7 py-3.5 font-semibold text-ink transition hover:border-brand-200 hover:text-brand-600">
                View treatments
              </Link>
            </div>
            <ul className="mt-8 grid gap-2 text-sm text-muted sm:grid-cols-2">
              {doctor.focusAreas.map((f) => (
                <li key={f} className="flex items-center gap-2"><CheckIcon width={18} height={18} className="text-accent-600" /> {f}</li>
              ))}
            </ul>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div aria-hidden className="absolute -inset-4 rotate-3 rounded-[2rem] bg-gradient-to-br from-brand-500 to-accent-500 opacity-90" />
            {doctor.photo ? (
              <Image src={doctor.photo.src} alt={doctor.photo.alt} width={doctor.photo.width} height={doctor.photo.height} priority sizes="(min-width: 1024px) 28rem, 90vw" className="relative aspect-[4/5] w-full rounded-2xl bg-surface object-cover object-top" />
            ) : (
              <PortraitPlaceholder className="relative aspect-[4/5] w-full" />
            )}
            <div className="absolute -bottom-6 -left-4 rounded-2xl bg-white px-5 py-4 shadow-card sm:-left-10">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Consultant</p>
              <p className="font-display text-lg font-extrabold text-ink">{name}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick info strip */}
      <section aria-label="Clinic information" className="container-site relative z-10 -mt-12">
        <div className="grid overflow-hidden rounded-2xl bg-white shadow-card md:grid-cols-3">
          <div className="flex gap-4 p-6 md:border-r md:border-line">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><ClockIcon /></span>
            <div>
              <h2 className="font-bold text-ink">Consultation hours</h2>
              {hours?.length ? (
                <ul className="mt-1 text-sm text-muted">{hours.map((h) => <li key={h.days}>{h.days}: {h.opens}–{h.closes}</li>)}</ul>
              ) : (
                <p className="mt-1 text-sm"><Tbc value={null} /></p>
              )}
            </div>
          </div>
          <div className="flex gap-4 p-6 md:border-r md:border-line">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><PhoneIcon /></span>
            <div>
              <h2 className="font-bold text-ink">Call the clinic</h2>
              <p className="mt-1 text-sm text-muted">
                {practice.phone ? <a className="font-semibold text-brand-600" href={`tel:${practice.phone.replace(/\s/g, "")}`}>{practice.phone}</a> : <Tbc value={null} />}
              </p>
            </div>
          </div>
          <div className="flex gap-4 bg-brand-600 p-6 text-white">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white/15"><CalendarIcon /></span>
            <div>
              <h2 className="font-bold">Book online</h2>
              <p className="mt-1 text-sm text-white/85">Send a request and the clinic will call you back.</p>
              <Link href="/contact#appointment" className="mt-2 inline-block text-sm font-semibold underline underline-offset-4">Request a time</Link>
            </div>
          </div>
        </div>
      </section>

      {/* About intro */}
      <section className="container-site grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
        <div className="order-2 lg:order-1">
          <SectionHeading eyebrow="About the doctor" title={`Meet ${name}`} />
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            {doctor.bio.slice(0, 2).map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>
          <dl className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-surface p-4">
              <dt className="text-sm font-semibold text-muted">Qualifications</dt>
              <dd className="mt-1 font-semibold text-ink"><Tbc value={doctor.qualifications?.map((q) => q.title).join(", ")} /></dd>
            </div>
            <div className="rounded-xl bg-surface p-4">
              <dt className="text-sm font-semibold text-muted">Experience</dt>
              <dd className="mt-1 font-semibold text-ink"><Tbc value={doctor.yearsOfExperience} /></dd>
            </div>
          </dl>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/contact#appointment" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-brand-700">
              <CalendarIcon width={20} height={20} /> Consult {name}
            </Link>
            <Link href="/about" className="inline-flex items-center gap-2 font-semibold text-brand-600 hover:underline">Read full profile →</Link>
          </div>
        </div>
        <div className="order-1 grid gap-4 lg:order-2">
          {approach.map(({ icon: Icon, title, text }) => (
            <div key={title} className="flex gap-5 rounded-2xl border border-line bg-white p-6 shadow-card">
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-accent-400/15 text-accent-600"><Icon /></span>
              <div>
                <h3 className="text-lg font-bold text-ink">{title}</h3>
                <p className="mt-1 leading-relaxed text-muted">{text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section className="bg-surface py-20 md:py-28" aria-labelledby="services-heading">
        <div className="container-site">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <SectionHeading id="services-heading" eyebrow="Treatments" title="Spine and orthopaedic care" intro="From back pain and disc problems to joint arthritis and fractures, care is matched to your condition and your goals." />
            <Link href="/services" className="shrink-0 font-semibold text-brand-600 hover:underline">All treatments →</Link>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
          </div>
          <div className="mt-10">
            <InlineCta
              title="Not sure which treatment you need?"
              text="Many patients start with a general consultation. Tell us your symptoms and the clinic will arrange an assessment with the right next step."
              bookLabel="Book a general consultation"
            />
          </div>
        </div>
      </section>

      {/* Patient journey */}
      <section className="container-site py-20 md:py-28" aria-labelledby="journey-heading">
        <SectionHeading id="journey-heading" align="center" eyebrow="Your visit" title="What to expect" intro="A simple, transparent path from your first call to recovery." />
        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {journey.map((step, i) => (
            <li key={step.title} className="relative rounded-2xl border border-line bg-white p-7">
              <span className="font-display text-5xl font-extrabold text-brand-100">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-bold text-ink">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-col items-center gap-3 text-center">
          <Link href="/contact#appointment" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-7 py-3.5 font-semibold text-white shadow-sm transition hover:bg-brand-700">
            <CalendarIcon width={20} height={20} /> Start with step 1: request a visit
          </Link>
          <p className="text-sm text-muted">It takes about a minute. The clinic calls you back to confirm.</p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-surface py-20 md:py-28" aria-labelledby="faq-heading">
        <div className="container-site grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <SectionHeading id="faq-heading" eyebrow="FAQs" title="Common questions" intro="General information to help you prepare. Your own situation is best discussed in a consultation." />
            <Link href="/faq" className="mt-6 inline-block font-semibold text-brand-600 hover:underline">See all FAQs →</Link>
            <div className="mt-8 rounded-2xl border border-line bg-white p-6">
              <p className="font-bold text-ink">Have a question about your own symptoms?</p>
              <p className="mt-1 text-sm text-muted">The best answers come from an examination.</p>
              <Link href="/contact#appointment" className="mt-4 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700">
                <CalendarIcon width={18} height={18} /> Ask in a consultation
              </Link>
            </div>
          </div>
          <FaqList faqs={faqs.slice(0, 4)} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
