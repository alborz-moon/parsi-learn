import type { ReactNode } from "react";

export type Tone = "neutral" | "good" | "warn" | "bad" | "gold";

export function Badge({ children, tone = "neutral" }: { children: ReactNode; tone?: Tone }) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
