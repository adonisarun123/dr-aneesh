import type { Metadata } from "next";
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
      </section>
      <CtaBand />
    </>
  );
}
