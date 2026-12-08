import { doctorFullName, formatAddress, getDoctor, getGeneralFaqs, getPractice, getPublishedGuides, getServices } from "./content";

/**
 * llms.txt (https://llmstxt.org): a plain-Markdown summary of the site for AI
 * assistants and answer engines. Generated from the same content as the pages,
 * and like JSON-LD it leaves out details not yet confirmed.
 */
export async function buildLlmsTxt(full: boolean): Promise<string> {
  const [p, d, services, faqs, guides] = await Promise.all([getPractice(), getDoctor(), getServices(), getGeneralFaqs(), getPublishedGuides()]);
  const base = p.siteUrl;
  const name = doctorFullName(d);
  const loc = p.locations[0];
  const addr = loc ? formatAddress(loc) : null;

  const lines: string[] = [
    `# ${name}, ${d.role}`,
    "",
    `> ${d.shortBio}`,
    "",
    "## Key facts",
    `- Specialty: Orthopaedic surgery`,
    ...(d.qualifications ? [`- Qualifications: ${d.qualifications.map((q) => q.title).join(", ")}`] : []),
    ...(d.registration ? [`- Medical registration: ${d.registration}`] : []),
    ...(d.hospitalAffiliations ? [`- Hospitals: ${d.hospitalAffiliations.join(", ")}`] : []),
    ...(addr ? [`- Clinic: ${addr}`] : []),
    ...(loc?.hours ? [`- Hours: ${loc.hours.map((h) => `${h.days} ${h.opens}-${h.closes}`).join("; ")}`] : []),
    ...(p.phone ? [`- Phone: ${p.phone}`] : []),
    `- Areas of focus: ${d.focusAreas.join("; ")}`,
    `- Appointments: ${base}/contact`,
    "",
    "## Pages",
    `- [About ${name}](${base}/about): profile and background`,
    `- [Treatments](${base}/services): overview of orthopaedic treatments offered`,
    `- [Patient guides](${base}/guides): plain-language guides on spine and joint conditions`,
    `- [FAQs](${base}/faq): common patient questions`,
    `- [Book an appointment](${base}/contact): request form, address and hours`,
    "",
    "## Treatments",
    ...services.map((s) => `- [${s.title}](${base}/services/${s.slug}): ${s.summary}`),
    ...(guides.length ? ["", "## Patient guides", ...guides.map((g) => `- [${g.title}](${base}/guides/${g.slug}): ${g.description}`)] : []),
  ];

  if (full) {
    for (const s of services) {
      lines.push("", `## ${s.title}`, "", ...s.overview.flatMap((o) => [o, ""]), "Conditions commonly treated: " + s.conditions.join(", ") + ".");
      for (const f of s.faqs) lines.push("", `### ${f.question}`, f.answer);
    }
    lines.push("", "## General questions");
    for (const f of faqs) lines.push("", `### ${f.question}`, f.answer);
  }

  lines.push("", "## Note", "Content on this site is general patient information, not personal medical advice. " + p.emergencyNote, "");
  return lines.join("\n");
}
