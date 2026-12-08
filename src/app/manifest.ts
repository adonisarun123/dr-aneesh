import type { MetadataRoute } from "next";
import { doctorFullName, getDoctor } from "@/lib/content";

export default async function manifest(): Promise<MetadataRoute.Manifest> {
  const name = doctorFullName(await getDoctor());
  return {
    name: `${name} – Orthopaedic & Spine Surgeon`,
    short_name: name,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0a2540",
    icons: [{ src: "/icon.svg", sizes: "any", type: "image/svg+xml" }],
  };
}
