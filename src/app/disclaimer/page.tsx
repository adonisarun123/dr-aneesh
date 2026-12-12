import type { Metadata } from "next";
import { CtaBand, PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Medical Disclaimer",
  description: "The information on this website is general and does not replace professional medical advice.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <>
      <PageHero title="Medical disclaimer" crumbs={[{ name: "Home", href: "/" }, { name: "Disclaimer", href: "/disclaimer" }]} />
      <div className="container-site max-w-3xl space-y-6 py-16 text-lg leading-relaxed text-muted">
        <p>The content on this website is for general information only. It is not medical advice and does not replace a consultation, diagnosis or treatment by a qualified doctor.</p>
        <p>Every patient is different. Treatment options, risks, recovery times and outcomes vary from person to person and can only be discussed properly after an examination.</p>
        <p>Do not delay seeking medical care because of something you read on this website. In an emergency, go to the nearest emergency department or call 112.</p>
        <p>Submitting a form on this website does not create a doctor–patient relationship and is not a confirmed appointment.</p>
      </div>
      <CtaBand title="Want advice that is specific to you?" text="Request a consultation and the clinic will call you back to confirm a time." />
    </>
  );
}
