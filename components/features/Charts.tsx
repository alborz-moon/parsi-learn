"use client";

import { useI18n } from "@/lib/i18n";
import { repo } from "@/lib/repo";

export function RevenueChart() {
  const { t, tr, money } = useI18n();
  const { values, labels } = repo.reports.revenue();
  const max = Math.max(...values, 1);
  return (
    <div className="bars" role="img" aria-label={t("نمودار درآمد ماهانه", "Monthly revenue chart")}>
      {values.map((v, i) => (
        <div key={i} className="bar" title={money(v)}>
          <i style={{ height: `${Math.round((v / max) * 100)}%` }} />
          <span>{tr(labels[i])}</span>
        </div>
      ))}
    </div>
  );
}

export function CountryBars() {
  const { tr, num } = useI18n();
  return (
    <div>
      {repo.reports.countries().map((c, i) => (
        <div key={i} className="hbar">
          <span>{tr(c.name)}</span>
          <span className="track">
            <i style={{ width: `${c.pct}%` }} />
          </span>
          <span>{num(c.pct)}%</span>
        </div>
      ))}
    </div>
  );
}
