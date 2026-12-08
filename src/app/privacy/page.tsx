import type { Metadata } from "next";
import { PageHero } from "@/components/ui";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How appointment request information submitted on this website is collected, used and stored.",
  alternates: { canonical: "/privacy" },
};

// DRAFT: have this reviewed for compliance with India's Digital Personal Data Protection Act, 2023 before launch.
export default function PrivacyPage() {
  return (
    <>
      <PageHero title="Privacy policy" crumbs={[{ name: "Home", href: "/" }, { name: "Privacy", href: "/privacy" }]} />
      <div className="container-site max-w-3xl space-y-6 py-16 text-lg leading-relaxed text-muted [&_h2]:mt-10 [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-ink">
        <p className="placeholder-text not-italic">Draft policy, to be reviewed by the practice before launch.</p>
        <h2>What we collect</h2>
        <p>When you request an appointment, we collect the details you enter: your name, phone number, and optionally your email, preferred date, reason for visit and a short message. We also record the page you submitted from and your browser type to help prevent spam.</p>
        <h2>How we use it</h2>
        <p>Your details are used only to contact you about your appointment request. They are not sold or shared for marketing.</p>
        <h2>Storage and retention</h2>
        <p>Requests are stored in a secured database hosted by our service providers. We keep requests only as long as needed to arrange your care and meet legal obligations.</p>
        <h2>Your choices</h2>
        <p>You can ask us to access, correct or delete the details you submitted by contacting the clinic.</p>
        <h2>Analytics and cookies</h2>
        <p>This website does not use advertising cookies.</p>
      </div>
    </>
  );
}
