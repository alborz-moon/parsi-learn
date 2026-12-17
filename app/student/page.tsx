"use client";

import Link from "next/link";
import { useI18n, type Bi } from "@/lib/i18n";
import { repo } from "@/lib/repo";
import { Badge, Button, Card, KpiCard, KpiGrid, LinkButton, Progress } from "@/components/ui";
import { PanelPage } from "@/components/layout/PanelPage";
import { PaymentsTable } from "@/components/features/PaymentsTable";
import Qr from "@/components/features/Qr";

const MY_COURSES = [
  { id: "persian-a1", progress: 62 },
  { id: "shahnameh", progress: 30 },
  { id: "iran-history", progress: 100 },
];

const SCHEDULE: { when: Bi; what: Bi; kind: Bi }[] = [
  { when: { fa: "سه‌شنبه ۲۶ آذر، ۱۸:۰۰", en: "Tue 17 Dec, 18:00" }, what: { fa: "فارسی مقدماتی (A1) – جلسه ۱۸", en: "Persian A1 – session 18" }, kind: { fa: "کلاس زنده", en: "Live" } },
  { when: { fa: "پنجشنبه ۲۸ آذر، ۲۰:۰۰", en: "Thu 19 Dec, 20:00" }, what: { fa: "کوییز واژگان", en: "Vocabulary quiz" }, kind: { fa: "آزمون", en: "Quiz" } },
  { when: { fa: "شنبه ۳۰ آذر، ۱۹:۰۰", en: "Sat 21 Dec, 19:00" }, what: { fa: "وبینار نوروز", en: "Nowruz webinar" }, kind: { fa: "وبینار", en: "Webinar" } },
];

const ALERTS: Bi[] = [
  { fa: "جلسه شنبه یک ساعت زودتر برگزار می‌شود.", en: "Saturday's session starts one hour earlier." },
  { fa: "جزوه جدید برای درس ۱۷ منتشر شد.", en: "New handout published for lesson 17." },
  { fa: "پرداخت INV-2042 در انتظار تأیید دستی است.", en: "Payment INV-2042 is awaiting manual approval." },
];

export default function StudentPage() {
  const { t, tr, num } = useI18n();
  const cert = repo.certificates.list()[0];

  return (
    <PanelPage title={t("پنل دانشجو", "Student panel")}>
      <KpiGrid>
        <KpiCard value={num(3)} label={t("دوره ثبت‌نام‌شده", "Enrolled courses")} />
        <KpiCard value={num(1)} label={t("گواهینامه صادرشده", "Certificates issued")} />
        <KpiCard value={num(2)} label={t("آزمون پیش رو", "Upcoming exams")} />
        <KpiCard value={t("تأییدشده", "Verified")} label={t("وضعیت پرونده هویتی", "Identity file status")} />
      </KpiGrid>

      <div className="two-col">
        <Card as="section">
          <h2>{t("دوره‌های من", "My courses")}</h2>
          <div className="grid">
            {MY_COURSES.map((m) => {
              const c = repo.courses.byId(m.id);
              if (!c) return null;
              return (
                <div key={m.id}>
                  <div className="row-gap" style={{ justifyContent: "space-between" }}>
                    <Link href={`/courses/${c.id}`} className="link">
                      {tr(c.title)}
                    </Link>
                    {m.progress === 100 && <Badge tone="good">{t("تکمیل‌شده", "Completed")}</Badge>}
                  </div>
                  <Progress value={m.progress} label={tr(c.title)} />
                  <Link href={`/learn/${c.id}`} className="link small">
                    {t("ادامه یادگیری", "Continue learning")}
                  </Link>
                </div>
              );
            })}
          </div>
        </Card>

        <Card as="section">
          <h2>{t("برنامه پیش رو", "Upcoming schedule")}</h2>
          <ul className="timeline">
            {SCHEDULE.map((s, i) => (
              <li key={i}>
                <b>{tr(s.what)}</b>
                <div className="muted small">
                  {tr(s.when)} · {tr(s.kind)}
                </div>
              </li>
            ))}
          </ul>
          <div className="row-gap section-gap">
            <Button size="sm">{t("ورود به کلاس (نمونه Skyroom)", "Join class (Skyroom mock)")}</Button>
            <LinkButton href="/student/exam" variant="ghost" size="sm">
              {t("شرکت در آزمون نمونه", "Take the sample exam")}
            </LinkButton>
          </div>
        </Card>

        <Card as="section">
          <h2>{t("اعلان‌ها", "Notifications")}</h2>
          <ul className="timeline">
            {ALERTS.map((a, i) => (
              <li key={i}>{tr(a)}</li>
            ))}
          </ul>
        </Card>

        <Card as="section">
          <h2>{t("گواهینامه", "Certificate")}</h2>
          <div className="row-gap" style={{ justifyContent: "space-between" }}>
            <div>
              <b>{tr(cert.course)}</b>
              <p className="muted small" dir="ltr" style={{ textAlign: "start" }}>
                {cert.id}
              </p>
              <Link href={`/certificate/${cert.id}`} className="link small">
                {t("مشاهده و چاپ", "View and print")}
              </Link>
              {" · "}
              <Link href="/verify" className="link small">
                {t("صفحه استعلام", "Verification page")}
              </Link>
            </div>
            <Qr value={cert.id} size={84} />
          </div>
        </Card>
      </div>

      <Card as="section" className="section-gap">
        <h2>{t("پرداخت‌ها و فاکتورها", "Payments and invoices")}</h2>
        <PaymentsTable payments={repo.payments.list()} />
      </Card>
    </PanelPage>
  );
}
