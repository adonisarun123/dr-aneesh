"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarIcon, ChatIcon, PhoneIcon } from "./Icons";

/** Sticky booking bar on small screens. Hidden where the form or thank-you message already is. */
export function MobileCtaBar({ telHref, whatsappHref }: { telHref: string | null; whatsappHref: string | null }) {
  const pathname = usePathname();
  if (pathname.startsWith("/contact") || pathname.startsWith("/thank-you")) return null;
  const service = pathname.match(/^\/services\/([^/]+)/)?.[1];
  const book = service ? `/contact?service=${service}#appointment` : "/contact#appointment";

  return (
    <>
      {/* Spacer so the bar never covers the footer. */}
      <div aria-hidden className="h-20 bg-brand-900 md:hidden" />
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-4 py-3 shadow-[0_-8px_24px_-12px_rgb(11_31_51/0.25)] backdrop-blur md:hidden">
        <div className="flex gap-2">
          <Link href={book} className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-brand-600 px-4 py-3 font-semibold text-white">
            <CalendarIcon width={20} height={20} /> Book appointment
          </Link>
          {telHref && (
            <a href={telHref} aria-label="Call the clinic" className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-brand-600">
              <PhoneIcon width={22} height={22} />
            </a>
          )}
          {whatsappHref && (
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" aria-label="Message the clinic on WhatsApp" className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-line text-accent-600">
              <ChatIcon width={22} height={22} />
            </a>
          )}
        </div>
      </div>
    </>
  );
}
