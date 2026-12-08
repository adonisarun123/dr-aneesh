import { PLACEHOLDER } from "@/lib/content";

/** Renders a value, or a clearly marked placeholder when it is not yet confirmed. */
export function Tbc({ value, label }: { value: string | number | null | undefined; label?: string }) {
  if (value !== null && value !== undefined && value !== "") return <>{value}</>;
  return (
    <span className="placeholder-text" title="Detail awaiting confirmation from the practice">
      {label ? `${label}: ` : ""}
      {PLACEHOLDER}
    </span>
  );
}
