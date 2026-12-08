"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV } from "./nav";

export function NavLinks() {
  const pathname = usePathname();
  return (
    <ul className="hidden items-center gap-1 lg:flex">
      {NAV.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="rounded-full px-4 py-2 text-[0.95rem] font-semibold text-ink/80 transition-colors hover:text-brand-600 aria-[current=page]:text-brand-600"
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
