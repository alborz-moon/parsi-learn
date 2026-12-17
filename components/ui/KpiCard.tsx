import type { ReactNode } from "react";

export function KpiCard({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div className="card kpi">
      <b>{value}</b>
      <span className="muted small">{label}</span>
    </div>
  );
}

export function KpiGrid({ children }: { children: ReactNode }) {
  return <div className="grid kpi-grid section-gap">{children}</div>;
}
