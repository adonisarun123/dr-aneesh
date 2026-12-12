import type { Metadata } from "next";
import { InlineCta } from "@/components/Cta";
import { CtaBand, PageHero, ServiceCard } from "@/components/ui";
import { getServices } from "@/lib/content";

export const metadata: Metadata = {
  title: "Spine & Orthopaedic Treatments",
  description:
    "Spine surgery, knee and hip replacement, fracture and trauma care, and osteoarthritis treatment by Dr Aneesh M K, orthopaedic and spine surgeon in Bengaluru.",
  alternates: { canonical: "/services" },
};

export default async function ServicesPage() {
  const services = await getServices();
  return (
    <>
      <PageHero
        eyebrow="Treatments"
        title="Orthopaedic treatments"
        intro="Care for bones, joints, ligaments and muscles. Each page explains the condition, the options, and what to expect."
        crumbs={[{ name: "Home", href: "/" }, { name: "Treatments", href: "/services" }]}
      />
      <section className="container-site py-16 md:py-24">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => <ServiceCard key={s.slug} service={s} />)}
        </div>
        <div className="mt-12">
          <InlineCta
            title="Not sure which treatment fits your problem?"
            text="You do not need a diagnosis to book. Describe your symptoms in the form and the clinic will arrange an assessment."
            bookLabel="Book an assessment"
          />
        </div>
      </section>
      <CtaBand title="Get a clear diagnosis and a treatment plan" text="Request a consultation to find out which treatment, if any, is right for you. The clinic will call you back to confirm a time." />
    </>
  );
}
