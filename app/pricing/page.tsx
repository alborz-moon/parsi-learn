"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui";
import { useI18n } from "@/lib/i18n";
import { plans } from "@/lib/extra";

export default function PricingPage() {
  const { tr, money, lang } = useI18n();
  const fa = lang === "fa";
  const [billing, setBilling] = useState<"monthly" | "yearly">("monthly");
  const [chosen, setChosen] = useState<string>("");

  return (
    <div className="container">
      <div className="page-head">
        <h1>{fa ? "طرح‌های اشتراک" : "Subscription plans"}</h1>
        <div className="tabs" role="group" aria-label={fa ? "دوره پرداخت" : "Billing period"}>
          <button type="button" className={billing === "monthly" ? "tab on" : "tab"} onClick={() => setBilling("monthly")} style={{ border: 0, font: "inherit", color: "inherit", cursor: "pointer", background: billing === "monthly" ? undefined : "transparent" }}>
            {fa ? "ماهانه" : "Monthly"}
          </button>
          <button type="button" className={billing === "yearly" ? "tab on" : "tab"} onClick={() => setBilling("yearly")} style={{ border: 0, font: "inherit", color: "inherit", cursor: "pointer", background: billing === "yearly" ? undefined : "transparent" }}>
            {fa ? "سالانه" : "Yearly"}
          </button>
        </div>
      </div>

      <div className="grid course-grid">
        {plans.map((p) => {
          const price = billing === "monthly" ? p.monthlyEUR : p.yearlyEUR;
          return (
            <section key={p.key} className="card" style={p.highlight ? { borderColor: "var(--gold)", borderWidth: 2 } : undefined}>
              <div className="row-gap" style={{ justifyContent: "space-between" }}>
                <h2 style={{ marginBottom: 0 }}>{tr(p.name)}</h2>
                {p.highlight && <Badge tone="gold">{fa ? "پیشنهادی" : "Popular"}</Badge>}
              </div>
              <div className="price" style={{ margin: ".6rem 0" }}>
                {money(price)}
                {price > 0 && <span className="muted small"> / {billing === "monthly" ? (fa ? "ماه" : "month") : fa ? "سال" : "year"}</span>}
              </div>
              <ul className="syllabus">
                {p.features.map((x, i) => (
                  <li key={i}>{tr(x)}</li>
                ))}
              </ul>
              <button type="button" className="btn btn-primary" style={{ width: "100%", marginTop: ".6rem" }} onClick={() => setChosen(p.key)}>
                {fa ? "انتخاب طرح" : "Choose plan"}
              </button>
            </section>
          );
        })}
      </div>

      {chosen && (
        <div className="notice good" role="status" style={{ marginTop: "1rem" }}>
          {fa ? "طرح انتخاب شد (نمایش آزمایشی؛ پرداختی انجام نمی‌شود). " : "Plan selected (demo; no payment is made). "}
          <Link href="/register" className="link">
            {fa ? "ساخت حساب" : "Create an account"}
          </Link>
        </div>
      )}

      <section className="card" style={{ marginTop: "1rem" }}>
        <h2>{fa ? "بورسیه آموزشی" : "Educational scholarships"}</h2>
        <p className="muted">
          {fa ? "برای دسترسی رایگان یا تخفیفی می‌توانید درخواست بورسیه بدهید. مدیر درخواست را بررسی می‌کند." : "You can apply for free or discounted access. An administrator reviews each request."}
        </p>
        <Link href="/support" className="btn btn-ghost">
          {fa ? "ارسال درخواست از پشتیبانی" : "Apply via Support"}
        </Link>
      </section>
    </div>
  );
}
