"use client";

import { useI18n } from "@/lib/i18n";

export function Progress({ value, label }: { value: number; label?: string }) {
  const { num } = useI18n();
  const v = Math.max(0, Math.min(100, Math.round(value)));
  return (
    <div className="progress" role="progressbar" aria-label={label} aria-valuenow={v} aria-valuemin={0} aria-valuemax={100}>
      <span style={{ width: `${v}%` }} />
      <em>{num(v)}%</em>
    </div>
  );
}
