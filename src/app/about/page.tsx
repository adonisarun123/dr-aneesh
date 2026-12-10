import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { InlineCta } from "@/components/Cta";
import { Tbc } from "@/components/Tbc";
import { CtaBand, PageHero, PortraitPlaceholder } from "@/components/ui";
import { doctorFullName, getDoctor } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const d = await getDoctor();
  return {
    title: `About ${doctorFullName(d)}`,
    description: d.shortBio,
    alternates: { canonical: "/about" },
  };
}

export default async function AboutPage() {
  const d = await getDoctor();
  const name = doctorFullName(d);

  const facts: { label: string; value: string | null }[] = [
    { label: "Specialty", value: "Orthopaedics and spine surgery" },
    { label: "Qualifications", value: d.qualifications?.map((q) => [q.title, q.institution].filter(Boolean).join(", ")).join("; ") ?? null },
    { label: "Medical registration", value: d.registration },
    { label: "Experience", value: d.yearsOfExperience },
    { label: "Hospital affiliations", value: d.hospitalAffiliations?.join(", ") ?? null },
    { label: "Professional memberships", value: d.memberships?.join(", ") ?? null },
    { label: "Languages", value: d.languages?.join(", ") ?? null },
  ];

  return (
    <>
      <PageHero
        eyebrow="About"
        title={name}
        intro={d.shortBio}
        crumbs={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]}
      />
      <section className="container-site grid gap-12 py-16 md:py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          {d.photo ? (
            <Image src={d.photo.src} alt={d.photo.alt} width={d.photo.width} height={d.photo.height} sizes="(min-width: 1024px) 30vw, 90vw" className="aspect-[4/5] w-full rounded-2xl bg-surface object-cover object-top" />
          ) : (
            <PortraitPlaceholder className="aspect-[4/5] w-full" />
          )}
        </div>
        <div>
          <h2 className="text-3xl font-extrabold text-ink">Profile</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-muted">
            {d.bio.map((p) => <p key={p.slice(0, 24)}>{p}</p>)}
          </div>

          <h2 className="mt-12 text-2xl font-extrabold text-ink">At a glance</h2>
          <dl className="mt-5 divide-y divide-line rounded-2xl border border-line">
            {facts.map((f) => (
              <div key={f.label} className="grid gap-1 px-6 py-4 sm:grid-cols-[14rem_1fr]">
                <dt className="font-semibold text-ink">{f.label}</dt>
                <dd className="text-muted"><Tbc value={f.value} /></dd>
              </div>
            ))}
          </dl>

          <h2 className="mt-12 text-2xl font-extrabold text-ink">Areas of focus</h2>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2">
            {d.focusAreas.map((f) => (
              <li key={f} className="rounded-xl bg-surface px-5 py-4 font-semibold text-ink">{f}</li>
            ))}
          </ul>

          <div className="mt-12">
            <InlineCta
              title={`Consult ${name}`}
              text={`${name} consults at ${d.hospitalAffiliations?.slice(0, 2).join(" and ") ?? "clinics in Bengaluru"}. Request a consultation and the clinic will call you to confirm a time.`}
              bookLabel={`Book with ${name}`}
            >
              <Link href="/contact" className="font-semibold text-brand-600 hover:underline">See clinic locations and directions →</Link>
            </InlineCta>
          </div>
        </div>
      </section>
      <CtaBand title={`Ready to discuss your spine or joint problem with ${name}?`} />
    </>
  );
}
