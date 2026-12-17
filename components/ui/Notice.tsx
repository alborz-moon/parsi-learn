import type { ReactNode } from "react";
import { cx } from "@/lib/utils";

export function Notice({
  tone = "info",
  children,
  className,
}: {
  tone?: "info" | "good" | "bad" | "warn";
  children: ReactNode;
  className?: string;
}) {
  const role = tone === "bad" ? "alert" : tone === "good" ? "status" : undefined;
  return (
    <div className={cx("notice", tone !== "info" && tone, className)} role={role}>
      {children}
    </div>
  );
}
