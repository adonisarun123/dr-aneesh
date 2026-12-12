"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { db } from "@/lib/db";

export type AppointmentState = {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<string, string>>;
  /** Echoed back on error so the form keeps what the user typed. */
  values?: Record<string, string>;
};

const schema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name.").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{6,19}$/, "Please enter a valid phone number."),
  email: z
    .union([z.literal(""), z.email("Please enter a valid email address.")])
    .transform((v) => v || null),
  preferredDate: z
    .union([z.literal(""), z.iso.date()])
    .transform((v) => v || null),
  service: z.string().trim().max(80).transform((v) => v || null),
  message: z.string().trim().max(2000, "Please keep the message under 2000 characters.").transform((v) => v || null),
  consent: z.literal("on", { error: "Please agree so we can contact you." }),
  sourcePath: z.string().max(200).optional(),
});

export async function requestAppointment(
  _prev: AppointmentState,
  formData: FormData,
): Promise<AppointmentState> {
  // Honeypot: bots fill hidden fields. Pretend success so they learn nothing.
  if (formData.get("company")) redirect("/thank-you");

  const parsed = schema.safeParse({
    fullName: formData.get("fullName") ?? "",
    phone: formData.get("phone") ?? "",
    email: formData.get("email") ?? "",
    preferredDate: formData.get("preferredDate") ?? "",
    service: formData.get("service") ?? "",
    message: formData.get("message") ?? "",
    consent: formData.get("consent") ?? "",
    sourcePath: (formData.get("sourcePath") as string) ?? undefined,
  });

  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      fieldErrors[key] ??= issue.message;
    }
    return { status: "error", message: "Please check the highlighted fields.", fieldErrors, values: echo(formData) };
  }

  const sql = db();
  if (!sql) {
    console.error("[appointment] DATABASE_URL not configured; request not stored");
    return {
      status: "error",
      message: "Online booking is not available right now. Please call the clinic to book.",
      values: echo(formData),
    };
  }

  const d = parsed.data;
  const ua = (await headers()).get("user-agent")?.slice(0, 300) ?? null;

  try {
    await sql`
      INSERT INTO appointment_requests
        (full_name, phone, email, preferred_date, service_slug, message, consent, source_path, user_agent)
      VALUES
        (${d.fullName}, ${d.phone}, ${d.email}, ${d.preferredDate}, ${d.service}, ${d.message}, true, ${d.sourcePath ?? null}, ${ua})
    `;
  } catch (err) {
    console.error("[appointment] insert failed", err);
    return { status: "error", message: "Something went wrong. Please try again or call the clinic.", values: echo(formData) };
  }

  // Success: send the patient to the thank-you page. redirect() throws, so it must stay outside the try/catch above.
  redirect(d.service ? `/thank-you?service=${encodeURIComponent(d.service)}` : "/thank-you");
}

function echo(formData: FormData): Record<string, string> {
  const keys = ["fullName", "phone", "email", "preferredDate", "service", "message", "consent"];
  return Object.fromEntries(keys.map((k) => [k, String(formData.get(k) ?? "").slice(0, 2000)]));
}
