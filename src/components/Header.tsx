import Link from "next/link";
import { doctorFullName, getDoctor, getPractice } from "@/lib/content";
import { ClockIcon, PhoneIcon, PinIcon } from "./Icons";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";
import { Tbc } from "./Tbc";

export async function Header() {
  const [practice, doctor] = await Promise.all([getPractice(), getDoctor()]);
  const loc = practice.locations[0];
  const hours = loc?.hours?.[0];

  return (
    <>
      <div className="hidden bg-brand-900 text-sm text-white/85 md:block">
        <div className="container-site flex h-10 items-center justify-between gap-6">
          <p className="flex items-center gap-2">
            <PinIcon width={16} height={16} className="text-accent-400" />
            <Tbc value={loc?.locality ? `${loc.name ?? "Clinic"}, ${loc.locality}` : null} label="Clinic location" />
          </p>
          <div className="flex items-center gap-6">
            <p className="flex items-center gap-2">
              <ClockIcon width={16} height={16} className="text-accent-400" />
              <Tbc value={hours ? `${hours.days}: ${hours.opens}–${hours.closes}` : null} label="Hours" />
            </p>
            <p className="flex items-center gap-2">
              <PhoneIcon width={16} height={16} className="text-accent-400" />
              {practice.phone ? (
                <a href={`tel:${practice.phone.replace(/\s/g, "")}`} className="font-semibold text-white hover:underline">
                  {practice.phone}
                </a>
              ) : (
                <Tbc value={null} label="Phone" />
              )}
            </p>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
        <nav aria-label="Main" className="container-site relative flex h-18 items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-3" aria-label={`${doctorFullName(doctor)}, home`}>
            <span
              aria-hidden
              className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 font-display text-lg font-extrabold text-white"
            >
              A
            </span>
            <span className="leading-tight">
              <span className="block font-display text-lg font-extrabold text-ink">{doctorFullName(doctor)}</span>
              <span className="block whitespace-nowrap text-xs font-semibold uppercase tracking-wider text-muted">{doctor.role}</span>
            </span>
          </Link>
          <NavLinks />
          <div className="flex items-center gap-3">
            <Link
              href="/contact#appointment"
              className="hidden whitespace-nowrap rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700 sm:inline-flex"
            >
              Book appointment
            </Link>
            <MobileNav />
          </div>
        </nav>
      </header>
    </>
  );
}
