import Link from "next/link";
import type { ReactNode } from "react";
import { getPractice } from "@/lib/content";
import { CalendarIcon, ChatIcon, PhoneIcon } from "./Icons";

/**
 * Calls to action used inside page content.
 * Call and WhatsApp buttons only appear once `practice.phone` / `practice.whatsapp`
 * are set in src/content/data.ts, so no unconfirmed number is ever shown.
 */

/** Link to the appointment form, optionally with a treatment pre-selected. */
export function bookHref(service?: string | null): string {
  return service ? `/contact?service=${encodeURIComponent(service)}#appointment` : "/contact#appointment";
}

export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

/** WhatsApp click-to-chat link. `number` must include the country code, e.g. "+91 98xxxxxxxx". */
export function whatsappHref(number: string, text?: string): string {
  const n = number.replace(/\D/g, "");
  return `https://wa.me/${n}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

type Tone = "light" | "dark";

const btn = {
  primary: {
    light: "bg-brand-600 text-white hover:bg-brand-700 shadow-sm",
    dark: "bg-white text-brand-700 hover:bg-brand-50",
  },
  secondary: {
    light: "border border-line bg-white text-ink hover:border-brand-200 hover:text-brand-600",
    dark: "border border-white/30 text-white hover:bg-white/10",
  },
};
const btnBase = "inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold transition";

/** Book + (Call, WhatsApp when configured). */
export async function ContactButtons({
  service,
  bookLabel = "Request an appointment",
  whatsappText,
  tone = "light",
  stacked = false,
}: {
  service?: string | null;
  bookLabel?: string;
  whatsappText?: string;
  tone?: Tone;
  stacked?: boolean;
}) {
  const practice = await getPractice();
  const wrap = stacked ? "flex flex-col gap-3" : "flex flex-wrap gap-3";
  const full = stacked ? " w-full" : "";
  return (
    <div className={wrap}>
      <Link href={bookHref(service)} className={`${btnBase} ${btn.primary[tone]}${full}`}>
        <CalendarIcon width={20} height={20} /> {bookLabel}
      </Link>
      {practice.phone && (
        <a href={telHref(practice.phone)} className={`${btnBase} ${btn.secondary[tone]}${full}`}>
          <PhoneIcon width={20} height={20} /> Call the clinic
        </a>
      )}
      {practice.whatsapp && (
        <a
          href={whatsappHref(practice.whatsapp, whatsappText ?? "Hello, I would like to book a consultation with Dr Aneesh M K.")}
          target="_blank"
          rel="noopener noreferrer"
          className={`${btnBase} ${btn.secondary[tone]}${full}`}
        >
          <ChatIcon width={20} height={20} /> WhatsApp us
        </a>
      )}
    </div>
  );
}

/**
 * A call-to-action card placed inside page content.
 * `soft` sits in the reading flow; `dark` is for sidebars.
 */
export function InlineCta({
  title,
  text,
  service,
  bookLabel,
  whatsappText,
  variant = "soft",
  children,
}: {
  title: string;
  text?: string;
  service?: string | null;
  bookLabel?: string;
  whatsappText?: string;
  variant?: "soft" | "dark";
  children?: ReactNode;
}) {
  if (variant === "dark") {
    return (
      <div className="rounded-2xl bg-brand-900 p-7 text-white">
        <h2 className="text-xl font-bold">{title}</h2>
        {text && <p className="mt-2 text-sm text-white/80">{text}</p>}
        <div className="mt-5">
          <ContactButtons service={service} bookLabel={bookLabel} whatsappText={whatsappText} tone="dark" stacked />
        </div>
        {children && <div className="mt-4 text-sm text-white/80">{children}</div>}
      </div>
    );
  }
  return (
    <aside className="rounded-2xl border border-brand-200 bg-brand-50 p-6 md:p-8">
      <p className="text-xl font-bold text-ink">{title}</p>
      {text && <p className="mt-2 leading-relaxed text-muted">{text}</p>}
      <div className="mt-5">
        <ContactButtons service={service} bookLabel={bookLabel} whatsappText={whatsappText} />
      </div>
      {children && <div className="mt-4 text-sm text-muted">{children}</div>}
    </aside>
  );
}
