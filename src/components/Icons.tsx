import type { IconName } from "@/content/types";
import type { SVGProps } from "react";

type P = SVGProps<SVGSVGElement>;
const base = (p: P) => ({
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  ...p,
});

export const PhoneIcon = (p: P) => (
  <svg {...base(p)}><path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
);
export const ChatIcon = (p: P) => (
  <svg {...base(p)}><path d="M4 20l1.4-4.2A8 8 0 1 1 8.6 19L4 20Z" /><path d="M9 10h6M9 13h4" /></svg>
);
export const MailIcon = (p: P) => (
  <svg {...base(p)}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>
);
export const PinIcon = (p: P) => (
  <svg {...base(p)}><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></svg>
);
export const ClockIcon = (p: P) => (
  <svg {...base(p)}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
);
export const CalendarIcon = (p: P) => (
  <svg {...base(p)}><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M3 10h18M8 3v4M16 3v4" /></svg>
);
export const ArrowIcon = (p: P) => (
  <svg {...base(p)}><path d="M5 12h14M13 6l6 6-6 6" /></svg>
);
export const CheckIcon = (p: P) => (
  <svg {...base(p)}><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
);
export const PlusIcon = (p: P) => (
  <svg {...base(p)}><path d="M12 5v14M5 12h14" /></svg>
);
export const MenuIcon = (p: P) => (
  <svg {...base(p)}><path d="M4 7h16M4 12h16M4 17h16" /></svg>
);
export const AlertIcon = (p: P) => (
  <svg {...base(p)}><path d="M12 3 2 20h20L12 3Z" /><path d="M12 10v4M12 17h.01" /></svg>
);
export const StethoscopeIcon = (p: P) => (
  <svg {...base(p)}><path d="M6 3v6a4 4 0 0 0 8 0V3" /><path d="M10 13v2a5 5 0 0 0 10 0v-2" /><circle cx="20" cy="11" r="2" /></svg>
);
export const ShieldIcon = (p: P) => (
  <svg {...base(p)}><path d="M12 3 4 6v6c0 4.5 3.4 8.3 8 9 4.6-.7 8-4.5 8-9V6l-8-3Z" /><path d="m9 12 2 2 4-4" /></svg>
);
export const UsersIcon = (p: P) => (
  <svg {...base(p)}><circle cx="9" cy="8" r="3.5" /><path d="M2.5 20a6.5 6.5 0 0 1 13 0" /><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6.5 6.5 0 0 1 3.5 6" /></svg>
);

const serviceIcons: Record<IconName, (p: P) => React.ReactElement> = {
  knee: (p) => (
    <svg {...base(p)}><path d="M9 2v7.5a3 3 0 0 0 1 2.2l.5.5M15 22v-7.5a3 3 0 0 0-1-2.2l-.5-.5" /><circle cx="12" cy="12" r="2.2" /><path d="M7 22h4M13 2h4" /></svg>
  ),
  hip: (p) => (
    <svg {...base(p)}><path d="M4 6c2 2 5 3 8 3s6-1 8-3" /><circle cx="8" cy="12" r="2" /><circle cx="16" cy="12" r="2" /><path d="M8 14v8M16 14v8M4 6v4M20 6v4" /></svg>
  ),
  arthroscopy: (p) => (
    <svg {...base(p)}><circle cx="9" cy="9" r="5" /><path d="m13 13 8 8" /><path d="M9 6.5v5M6.5 9h5" /></svg>
  ),
  sports: (p) => (
    <svg {...base(p)}><circle cx="14" cy="4" r="2" /><path d="m4 21 4-6 3 2 2-5 4 3 3-1" /><path d="m9 10 3-3 3 2" /></svg>
  ),
  fracture: (p) => (
    <svg {...base(p)}><path d="M5 3a2 2 0 0 0 0 4l4 4-1 2 2 1-1 3 2 1-4 4M19 21a2 2 0 0 0 0-4l-4-4 1-2" /></svg>
  ),
  spine: (p) => (
    <svg {...base(p)}><rect x="9" y="2" width="6" height="4" rx="1" /><rect x="9" y="10" width="6" height="4" rx="1" /><rect x="9" y="18" width="6" height="4" rx="1" /><path d="M12 6v4M12 14v4" /></svg>
  ),
  shoulder: (p) => (
    <svg {...base(p)}><circle cx="12" cy="5" r="2.5" /><path d="M4 21v-6a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v6" /><path d="M8 13v8M16 13v8" /></svg>
  ),
  joint: (p) => (
    <svg {...base(p)}><circle cx="12" cy="12" r="3" /><path d="M12 2v7M12 15v7" /></svg>
  ),
};

export function ServiceIcon({ name, ...p }: P & { name: IconName }) {
  const C = serviceIcons[name];
  return <C {...p} />;
}
