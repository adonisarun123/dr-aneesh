import Link from "next/link";
import { doctorFullName, formatAddress, getDoctor, getPractice, getServices } from "@/lib/content";
import { MailIcon, PhoneIcon, PinIcon } from "./Icons";
import { NAV } from "./nav";
import { Tbc } from "./Tbc";

export async function Footer() {
  const [practice, doctor, services] = await Promise.all([getPractice(), getDoctor(), getServices()]);
  const loc = practice.locations[0];

  return (
    <footer className="mt-auto bg-brand-900 text-white/80">
      <div className="container-site grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-xl font-extrabold text-white">{doctorFullName(doctor)}</p>
          <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-accent-400">{doctor.role}</p>
          <p className="mt-4 text-sm leading-relaxed">{practice.tagline}.</p>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Treatments</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className="hover:text-white hover:underline">
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Quick links</h2>
          <ul className="mt-4 space-y-2 text-sm">
            {NAV.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white hover:underline">{n.label}</Link>
              </li>
            ))}
            <li><Link href="/privacy" className="hover:text-white hover:underline">Privacy policy</Link></li>
            <li><Link href="/disclaimer" className="hover:text-white hover:underline">Medical disclaimer</Link></li>
          </ul>
        </div>

        <div>
          <h2 className="text-sm font-bold uppercase tracking-wider text-white">Contact</h2>
          <address className="mt-4 space-y-3 text-sm not-italic">
            <p className="flex gap-3"><PinIcon width={18} height={18} className="mt-0.5 shrink-0 text-accent-400" /><Tbc value={loc ? formatAddress(loc) : null} label="Address" /></p>
            <p className="flex gap-3"><PhoneIcon width={18} height={18} className="mt-0.5 shrink-0 text-accent-400" />
              {practice.phone ? <a href={`tel:${practice.phone.replace(/\s/g, "")}`} className="hover:text-white">{practice.phone}</a> : <Tbc value={null} label="Phone" />}
            </p>
            <p className="flex gap-3"><MailIcon width={18} height={18} className="mt-0.5 shrink-0 text-accent-400" />
              {practice.email ? <a href={`mailto:${practice.email}`} className="hover:text-white">{practice.email}</a> : <Tbc value={null} label="Email" />}
            </p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="container-site flex flex-col gap-2 py-6 text-xs text-white/60 md:flex-row md:items-center md:justify-between">
          <p>© {doctorFullName(doctor)}. Information on this site is general and is not a substitute for a medical consultation.</p>
          <p>{practice.emergencyNote.split(".")[0]}.</p>
        </div>
      </div>
    </footer>
  );
}
