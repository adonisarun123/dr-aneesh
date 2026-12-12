"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useActionState, useEffect, useRef } from "react";
import { requestAppointment, type AppointmentState } from "@/app/actions";
import { CheckIcon } from "./Icons";

const initial: AppointmentState = { status: "idle" };

const inputCls =
  "mt-1.5 block w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink placeholder:text-muted/70 focus:border-brand-500 focus:outline-none focus:ring-4 focus:ring-brand-100 aria-[invalid=true]:border-red-500";

type ServiceOption = { slug: string; title: string };

/** Reads `?service=<slug>` (set by treatment-page CTAs) to pre-select the reason for visit. Wrap in <Suspense>. */
export function AppointmentFormWithPrefill({ services }: { services: ServiceOption[] }) {
  const requested = useSearchParams().get("service");
  const defaultService = services.some((s) => s.slug === requested) ? requested : null;
  return <AppointmentForm services={services} defaultService={defaultService} />;
}

export function AppointmentForm({ services, defaultService }: { services: ServiceOption[]; defaultService?: string | null }) {
  const [state, action, pending] = useActionState(requestAppointment, initial);
  const pathname = usePathname();
  const statusRef = useRef<HTMLDivElement>(null);
  const fe = state.fieldErrors ?? {};
  const v = state.values ?? {};

  useEffect(() => {
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  if (state.status === "success") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="rounded-2xl border border-accent-400/40 bg-accent-400/10 p-8 text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-accent-500 text-white">
          <CheckIcon width={28} height={28} />
        </span>
        <h3 className="mt-4 text-2xl font-bold text-ink">Request received</h3>
        <p className="mt-2 text-muted">
          {state.message ?? "Thank you. The clinic will contact you to confirm a time."}
        </p>
      </div>
    );
  }

  const field = (name: string) => ({
    name,
    id: `f-${name}`,
    "aria-invalid": fe[name] ? true : undefined,
    "aria-describedby": fe[name] ? `f-${name}-err` : undefined,
  });
  const err = (name: string) =>
    fe[name] ? (
      <p id={`f-${name}-err`} className="mt-1 text-sm font-medium text-red-700">{fe[name]}</p>
    ) : null;

  return (
    <form key={JSON.stringify(v)} action={action} noValidate className="grid gap-5 sm:grid-cols-2">
      <div ref={statusRef} tabIndex={-1} aria-live="polite" className="sm:col-span-2 empty:hidden">
        {state.status === "error" && state.message && (
          <p className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-800">{state.message}</p>
        )}
      </div>

      {/* Honeypot: hidden from people and assistive tech. */}
      <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>Company <input type="text" name="company" tabIndex={-1} autoComplete="off" /></label>
      </div>
      <input type="hidden" name="sourcePath" value={pathname} />

      <div>
        <label htmlFor="f-fullName" className="text-sm font-semibold text-ink">Full name <span className="text-red-700" aria-hidden>*</span></label>
        <input {...field("fullName")} defaultValue={v.fullName} required autoComplete="name" className={inputCls} />
        {err("fullName")}
      </div>
      <div>
        <label htmlFor="f-phone" className="text-sm font-semibold text-ink">Phone <span className="text-red-700" aria-hidden>*</span></label>
        <input {...field("phone")} defaultValue={v.phone} required type="tel" inputMode="tel" autoComplete="tel" placeholder="+91" className={inputCls} />
        {err("phone")}
      </div>
      <div>
        <label htmlFor="f-email" className="text-sm font-semibold text-ink">Email <span className="font-normal text-muted">(optional)</span></label>
        <input {...field("email")} defaultValue={v.email} type="email" autoComplete="email" className={inputCls} />
        {err("email")}
      </div>
      <div>
        <label htmlFor="f-preferredDate" className="text-sm font-semibold text-ink">Preferred date <span className="font-normal text-muted">(optional)</span></label>
        <input {...field("preferredDate")} defaultValue={v.preferredDate} type="date" className={inputCls} />
        {err("preferredDate")}
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-service" className="text-sm font-semibold text-ink">Reason for visit</label>
        <select {...field("service")} className={inputCls} defaultValue={v.service ?? defaultService ?? ""}>
          <option value="">Not sure / general consultation</option>
          {services.map((s) => (
            <option key={s.slug} value={s.slug}>{s.title}</option>
          ))}
        </select>
      </div>
      <div className="sm:col-span-2">
        <label htmlFor="f-message" className="text-sm font-semibold text-ink">Briefly describe your concern <span className="font-normal text-muted">(optional)</span></label>
        <textarea {...field("message")} defaultValue={v.message} rows={4} maxLength={2000} className={inputCls} />
        <p className="mt-1 text-xs text-muted">Please do not include detailed medical records here. You can bring them to your visit.</p>
        {err("message")}
      </div>
      <div className="sm:col-span-2">
        <label className="flex items-start gap-3 text-sm text-muted">
          <input {...field("consent")} defaultChecked={v.consent === "on"} type="checkbox" required className="mt-0.5 h-5 w-5 shrink-0 rounded border-line accent-brand-600" />
          <span>
            I agree that the clinic may store these details and contact me about my appointment, as described in the{" "}
            <Link href="/privacy" className="font-semibold text-brand-600 underline">privacy policy</Link>.
          </span>
        </label>
        {err("consent")}
      </div>
      <div className="sm:col-span-2">
        <button
          type="submit"
          disabled={pending}
          className="inline-flex w-full items-center justify-center rounded-full bg-brand-600 px-8 py-3.5 font-semibold text-white shadow-sm transition hover:bg-brand-700 disabled:cursor-wait disabled:opacity-70 sm:w-auto"
        >
          {pending ? "Sending…" : "Request appointment"}
        </button>
        <p className="mt-3 text-xs text-muted">This is a request, not a confirmed booking. Not for emergencies.</p>
      </div>
    </form>
  );
}
