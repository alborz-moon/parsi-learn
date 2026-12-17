"use client";

import { useI18n, type Bi } from "@/lib/i18n";
import { Badge, Card, PageHeader } from "@/components/ui";

const PHASES: { name: Bi; weeks: Bi; items: Bi[] }[] = [
  { name: { fa: "تحلیل و طراحی", en: "Analysis and design" }, weeks: { fa: "۳ تا ۴ هفته", en: "3–4 weeks" }, items: [{ fa: "تحلیل نیازمندی‌ها و طراحی UI/UX", en: "Requirements and UI/UX design" }, { fa: "طراحی دیتابیس و معماری", en: "Database and architecture design" }, { fa: "هویت بصری", en: "Visual identity" }] },
  { name: { fa: "توسعه هسته سامانه", en: "Core platform" }, weeks: { fa: "۶ تا ۸ هفته", en: "6–8 weeks" }, items: [{ fa: "ثبت‌نام، نقش‌ها و دسترسی‌ها", en: "Registration, roles and permissions" }, { fa: "پنل دانشجو، استاد و مدیر", en: "Student, instructor and admin panels" }, { fa: "چندزبانگی و PWA", en: "Multilingual UI and PWA" }] },
  { name: { fa: "آموزش و کلاس آنلاین", en: "Learning and live classes" }, weeks: { fa: "۵ تا ۷ هفته", en: "5–7 weeks" }, items: [{ fa: "پلیر ویدئویی و اتصال Skyroom", en: "Video player and Skyroom integration" }, { fa: "آزمون، حضور و غیاب، پیشرفت", en: "Exams, attendance, progress" }] },
  { name: { fa: "مالی و گواهینامه", en: "Finance and certificates" }, weeks: { fa: "۴ تا ۵ هفته", en: "4–5 weeks" }, items: [{ fa: "پرداخت، اشتراک، بورسیه و تخفیف", en: "Payments, subscriptions, scholarships, discounts" }, { fa: "صدور و استعلام آنلاین مدرک", en: "Certificate issuing and online verification" }] },
  { name: { fa: "تست و استقرار", en: "Testing and launch" }, weeks: { fa: "۳ تا ۴ هفته", en: "3–4 weeks" }, items: [{ fa: "تست امنیت و بار", en: "Security and load testing" }, { fa: "استقرار و آموزش مدیران", en: "Deployment and admin training" }] },
];

const STACK = ["Next.js", "React", "TypeScript", "ASP.NET Core", "C#", "SQL Server", "Redis", "HLS / CDN", "Skyroom", "Docker"];

const RISKS: { risk: Bi; mitigation: Bi }[] = [
  { risk: { fa: "نامشخص‌بودن مرجع رسمی صدور مدرک", en: "Issuing authority not yet defined" }, mitigation: { fa: "تعیین مجوز و مرجع پیش از بهره‌برداری", en: "Settle licence and authority before launch" } },
  { risk: { fa: "محدودیت پرداخت بین‌المللی", en: "International payment restrictions" }, mitigation: { fa: "بررسی حقوقی و انتخاب درگاه مجاز", en: "Legal review and a permitted gateway" } },
  { risk: { fa: "وابستگی به Skyroom", en: "Dependence on Skyroom" }, mitigation: { fa: "لایه اتصال مستقل", en: "Independent integration layer" } },
  { risk: { fa: "افزایش حجم ویدئو", en: "Growing video volume" }, mitigation: { fa: "CDN و ذخیره‌سازی مقیاس‌پذیر", en: "CDN and scalable storage" } },
];

export default function ProposalPage() {
  const { t, tr } = useI18n();
  return (
    <div className="container">
      <PageHeader
        title={t("خلاصه پروپوزال ParsiLearn", "ParsiLearn proposal summary")}
        subtitle={t("نسخه پیشنهادی آذر ۱۴۰۵ · ۲۱ تا ۲۸ هفته", "Draft, December 2026 · 21–28 weeks")}
        actions={<Badge tone="warn">{t("پیش‌نویس", "Draft")}</Badge>}
      />

      <Card as="section">
        <h2>{t("فازهای اجرا", "Delivery phases")}</h2>
        <ol className="timeline">
          {PHASES.map((p, i) => (
            <li key={i}>
              <b>{tr(p.name)}</b> <span className="muted small">· {tr(p.weeks)}</span>
              <div className="small muted">{p.items.map((x) => tr(x)).join(t("، ", ", "))}</div>
            </li>
          ))}
        </ol>
      </Card>

      <div className="two-col section-gap">
        <Card as="section">
          <h2>{t("پشته فنی پیشنهادی", "Proposed stack")}</h2>
          <div className="row-gap" dir="ltr">
            {STACK.map((s) => (
              <Badge key={s}>{s}</Badge>
            ))}
          </div>
          <p className="small muted section-gap">
            {t("این پیش‌نمایش فقط لایه Frontend را با داده نمونه نشان می‌دهد؛ Backend و دیتابیس در آن پیاده‌سازی نشده‌اند.", "This preview covers only the frontend with mock data. The backend and database are not implemented here.")}
          </p>
        </Card>
        <Card as="section">
          <h2>{t("ریسک‌های اصلی", "Key risks")}</h2>
          <ul className="timeline">
            {RISKS.map((r, i) => (
              <li key={i}>
                {tr(r.risk)}
                <div className="small muted">{tr(r.mitigation)}</div>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
