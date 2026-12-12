import type { Metadata, Viewport } from "next";
import { Figtree, Plus_Jakarta_Sans } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { telHref, whatsappHref } from "@/components/Cta";
import { JsonLd } from "@/components/JsonLd";
import { MobileCtaBar } from "@/components/MobileCtaBar";
import { doctorFullName, getDoctor, getPractice, getServices, siteUrl } from "@/lib/content";
import { physicianJsonLd } from "@/lib/jsonld";
import "./globals.css";

const body = Figtree({ subsets: ["latin"], variable: "--font-body", display: "swap" });
// Google Tag Manager container. The snippet below is Google's current single-snippet
// install (support.google.com/tagmanager/answer/14847097), placed as high in <head> as possible.
const GTM_ID = "GTM-PX9PD7C6";

const heading = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-heading", display: "swap", weight: ["600", "700", "800"] });

export async function generateMetadata(): Promise<Metadata> {
  const name = doctorFullName(await getDoctor());
  const description = `${name} is an orthopaedic and spine surgeon in Bengaluru (Medfine Hospital, Old Madiwala; Makam Multispecialty Clinic, HSR Layout) treating back and neck pain, disc problems, joint arthritis and fractures. Request an appointment online.`;
  return {
  metadataBase: new URL(siteUrl()),
  title: { default: `${name} | Orthopaedic & Spine Surgeon in Bengaluru`, template: `%s | ${name}` },
  description,
  applicationName: name,
  authors: [{ name }],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: name,
    title: `${name} | Orthopaedic & Spine Surgeon in Bengaluru`,
    description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title: `${name} | Orthopaedic & Spine Surgeon in Bengaluru`, description },
  robots: { index: true, follow: true, googleBot: { "max-image-preview": "large", "max-snippet": -1 } },
  formatDetection: { telephone: true, address: true, email: true },
  // Google Search Console ownership check for https://www.draneeshortho.com/ (URL-prefix property).
  // Keep this tag: removing it un-verifies the property.
  verification: { google: "-Vzr0N9VONERngLwdBeZMuZRJOyXHMFYramtebnmUpI" },
  };
}

export const viewport: Viewport = {
  themeColor: "#0a2540",
  width: "device-width",
  initialScale: 1,
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const [practice, doctor, services] = await Promise.all([getPractice(), getDoctor(), getServices()]);
  return (
    <html lang="en-IN" className={`${body.variable} ${heading.variable} h-full antialiased`}>
      <head>
        <script async src={`https://www.googletagmanager.com/gtm.js?id=${GTM_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: "window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag('js', new Date());",
          }}
        />
      </head>
      <body className="flex min-h-full flex-col">
        <a
          href="#main"
          className="sr-only z-50 rounded-full bg-brand-900 px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
        >
          Skip to content
        </a>
        <JsonLd data={physicianJsonLd(practice, doctor, services)} />
        <Header />
        <main id="main" className="flex-1">{children}</main>
        <Footer />
        <MobileCtaBar
          telHref={practice.phone ? telHref(practice.phone) : null}
          whatsappHref={practice.whatsapp ? whatsappHref(practice.whatsapp, "Hello, I would like to book a consultation with Dr Aneesh M K.") : null}
        />
      </body>
    </html>
  );
}
