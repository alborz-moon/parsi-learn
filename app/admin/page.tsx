"use client";

import { useState } from "react";
import { useI18n, type Bi } from "@/lib/i18n";
import { repo } from "@/lib/repo";
import { Badge, Button, Card, DataTable, KpiCard, KpiGrid, useToast, type Column } from "@/components/ui";
import { PanelPage } from "@/components/layout/PanelPage";
import { CountryBars, RevenueChart } from "@/components/features/Charts";
import type { Certificate, Course } from "@/lib/types";

type Decision = "pending" | "approved" | "rejected";
type Pending = { id: string; name: string; doc: Bi; status: Decision };

const INITIAL_PENDING: Pending[] = [
  { id: "p1", name: "Mehdi Karimi", doc: { fa: "گذرنامه", en: "Passport" }, status: "pending" },
  { id: "p2", name: "Anna Weber", doc: { fa: "کارت شناسایی", en: "ID card" }, status: "pending" },
  { id: "p3", name: "Reza Tehrani", doc: { fa: "گذرنامه", en: "Passport" }, status: "pending" },
];

const ROLES: { role: string; scope: Bi; perms: boolean[] }[] = [
  { role: "Super Admin", scope: { fa: "کل سامانه", en: "Entire system" }, perms: [true, true, true, true] },
  { role: "Department Admin", scope: { fa: "یک بخش", en: "One department" }, perms: [true, true, true, false] },
  { role: "Operator", scope: { fa: "پشتیبانی و ثبت‌نام", en: "Support and enrollment" }, perms: [true, true, false, false] },
  { role: "Auditor", scope: { fa: "فقط مشاهده", en: "Read-only" }, perms: [true, false, false, false] },
];

const PERMS: Bi[] = [
  { fa: "مشاهده", en: "View" },
  { fa: "ویرایش", en: "Edit" },
  { fa: "حذف/ابطال", en: "Delete/revoke" },
  { fa: "تنظیمات", en: "Settings" },
];

const AUDIT: { who: string; what: Bi; when: Bi }[] = [
  { who: "admin@parsilearn", what: { fa: "ابطال گواهینامه PL-2026-000051", en: "Revoked certificate PL-2026-000051" }, when: { fa: "امروز ۰۹:۱۲", en: "Today 09:12" } },
  { who: "ops.sara", what: { fa: "تأیید دستی پرداخت INV-2039", en: "Manually approved payment INV-2039" }, when: { fa: "دیروز ۱۶:۴۰", en: "Yesterday 16:40" } },
  { who: "admin@parsilearn", what: { fa: "انتشار دوره «ریاضی عمومی ۱»", en: "Published course “General Mathematics 1”" }, when: { fa: "دیروز ۱۱:۰۵", en: "Yesterday 11:05" } },
];

export default function AdminPage() {
  const { t, tr, num, money } = useI18n();
  const toast = useToast();
  const courses = repo.courses.list();
  const certificates = repo.certificates.list();

  const [pending, setPending] = useState<Pending[]>(INITIAL_PENDING);
  const [published, setPublished] = useState<Record<string, boolean>>(() => Object.fromEntries(courses.map((c) => [c.id, true])));
  const [revoked, setRevoked] = useState<Record<string, boolean>>(() => Object.fromEntries(certificates.map((c) => [c.id, c.status === "revoked"])));

  function decide(id: string, status: Decision) {
    setPending((prev) => prev.map((p) => (p.id === id ? { ...p, status } : p)));
    toast.push(status === "approved" ? t("پرونده تأیید شد.", "File approved.") : t("پرونده رد شد.", "File rejected."), status === "approved" ? "good" : "info");
  }

  const pendingCols: Column<Pending>[] = [
    { key: "name", header: t("نام", "Name"), render: (p) => <span dir="ltr">{p.name}</span> },
    { key: "doc", header: t("مدرک", "Document"), render: (p) => tr(p.doc) },
    {
      key: "action",
      header: t("اقدام", "Action"),
      render: (p) =>
        p.status === "pending" ? (
          <div className="row-gap">
            <Button size="sm" onClick={() => decide(p.id, "approved")}>{t("تأیید", "Approve")}</Button>
            <Button size="sm" variant="danger" onClick={() => decide(p.id, "rejected")}>{t("رد", "Reject")}</Button>
          </div>
        ) : (
          <Badge tone={p.status === "approved" ? "good" : "bad"}>{p.status === "approved" ? t("تأییدشده", "Approved") : t("ردشده", "Rejected")}</Badge>
        ),
    },
  ];

  const certCols: Column<Certificate>[] = [
    { key: "id", header: t("شناسه", "ID"), render: (c) => <code dir="ltr">{c.id}</code> },
    { key: "course", header: t("دوره", "Course"), render: (c) => tr(c.course) },
    {
      key: "state",
      header: t("اقدام", "Action"),
      render: (c) => (
        <Button
          size="sm"
          variant={revoked[c.id] ? "ghost" : "danger"}
          onClick={() => {
            setRevoked((r) => ({ ...r, [c.id]: !r[c.id] }));
            toast.push(revoked[c.id] ? t("گواهینامه بازگردانی شد.", "Certificate restored.") : t("گواهینامه ابطال شد.", "Certificate revoked."), "info");
          }}
        >
          {revoked[c.id] ? t("بازگردانی", "Restore") : t("ابطال", "Revoke")}
        </Button>
      ),
    },
  ];

  const courseCols: Column<Course>[] = [
    { key: "title", header: t("دوره", "Course"), render: (c) => tr(c.title) },
    { key: "price", header: t("قیمت", "Price"), render: (c) => money(c.priceEUR) },
    { key: "seats", header: t("ثبت‌نام / ظرفیت", "Enrolled / seats"), render: (c) => `${num(c.enrolled)} / ${num(c.seats)}` },
    {
      key: "status",
      header: t("وضعیت", "Status"),
      render: (c) => (
        <label className="row-gap">
          <input type="checkbox" checked={published[c.id] ?? false} onChange={() => setPublished((p) => ({ ...p, [c.id]: !p[c.id] }))} />
          <span className="small">{published[c.id] ? t("منتشرشده", "Published") : t("پیش‌نویس", "Draft")}</span>
        </label>
      ),
    },
  ];

  const rolesCols: Column<(typeof ROLES)[number]>[] = [
    {
      key: "role",
      header: t("نقش", "Role"),
      render: (r) => (
        <>
          <span dir="ltr">{r.role}</span>
          <div className="muted small">{tr(r.scope)}</div>
        </>
      ),
    },
    ...PERMS.map((p, i) => ({
      key: `perm-${i}`,
      header: tr(p),
      render: (r: (typeof ROLES)[number]) => (r.perms[i] ? "✓" : "–"),
    })),
  ];

  return (
    <PanelPage title={t("پنل مدیریت", "Admin panel")}>
      <KpiGrid>
        <KpiCard value={num(4820)} label={t("دانشجو", "Students")} />
        <KpiCard value={num(38)} label={t("استاد", "Instructors")} />
        <KpiCard value={num(64)} label={t("دوره فعال", "Active courses")} />
        <KpiCard value={money(18450)} label={t("درآمد ماه جاری", "This month's revenue")} />
      </KpiGrid>

      <div className="two-col">
        <Card as="section">
          <h2>{t("درآمد ماهانه (نمونه)", "Monthly revenue (mock)")}</h2>
          <RevenueChart />
        </Card>
        <Card as="section">
          <h2>{t("کاربران بر اساس کشور", "Users by country")}</h2>
          <CountryBars />
        </Card>
        <Card as="section">
          <h2>{t("بررسی مدارک هویتی", "Identity document review")}</h2>
          <DataTable columns={pendingCols} rows={pending} rowKey={(p) => p.id} caption={t("مدارک در انتظار", "Pending documents")} />
        </Card>
        <Card as="section">
          <h2>{t("گواهینامه‌ها", "Certificates")}</h2>
          <DataTable columns={certCols} rows={certificates} rowKey={(c) => c.id} caption={t("گواهینامه‌ها", "Certificates")} />
        </Card>
      </div>

      <Card as="section" className="section-gap">
        <h2>{t("مدیریت دوره‌ها", "Course management")}</h2>
        <DataTable columns={courseCols} rows={courses} rowKey={(c) => c.id} caption={t("دوره‌ها", "Courses")} />
      </Card>

      <div className="two-col section-gap">
        <Card as="section">
          <h2>{t("سطوح دسترسی (RBAC)", "Access levels (RBAC)")}</h2>
          <DataTable columns={rolesCols} rows={ROLES} rowKey={(r) => r.role} caption={t("سطوح دسترسی", "Access levels")} />
        </Card>
        <Card as="section">
          <h2>{t("گزارش فعالیت مدیران (Audit Log)", "Admin activity (Audit log)")}</h2>
          <ul className="timeline">
            {AUDIT.map((a, i) => (
              <li key={i}>
                {tr(a.what)}
                <div className="muted small">
                  <span dir="ltr">{a.who}</span> · {tr(a.when)}
                </div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </PanelPage>
  );
}
