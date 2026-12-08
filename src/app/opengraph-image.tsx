import { ImageResponse } from "next/og";
import { doctorFullName, getDoctor } from "@/lib/content";

export const alt = "Dr Aneesh M K, Orthopaedic & Spine Surgeon, Bengaluru";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OgImage() {
  const d = await getDoctor();
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #0a2540 0%, #155fb8 60%, #13a898 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 6, textTransform: "uppercase", color: "#9ff0e6" }}>{d.role}</div>
        <div style={{ fontSize: 88, fontWeight: 800, marginTop: 16 }}>{doctorFullName(d)}</div>
        <div style={{ fontSize: 34, marginTop: 24, maxWidth: 900, color: "rgba(255,255,255,0.85)" }}>
          Spine surgery · Joint replacement · Complex trauma · Bengaluru
        </div>
      </div>
    ),
    size,
  );
}
