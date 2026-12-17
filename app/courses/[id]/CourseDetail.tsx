"use client";

import Link from "next/link";
import { useState } from "react";
import { useI18n, type Bi } from "@/lib/i18n";
import { repo } from "@/lib/repo";
import { modeLabel } from "@/lib/data";
import { Badge, Button, Card, Notice, PageHeader, SelectField } from "@/components/ui";
import { useToast } from "@/components/ui";

type Step = "idle" | "checkout" | "done";

const METHODS: { key: string; label: Bi }[] = [
  { key: "intl", label: { fa: "درگاه پرداخت بین‌المللی", en: "International payment gateway" } },
  { key: "ir", label: { fa: "درگاه بانکی ایران", en: "Iranian bank gateway" } },
  { key: "card", label: { fa: "کارت‌به‌کارت یا واریز بانکی", en: "Bank card transfer / deposit" } },
  { key: "scholar", label: { fa: "درخواست بورسیه", en: "Scholarship request" } },
];

export default function CourseDetail({ id }: { id: string }) {
  const { t, tr, num, money } = useI18n();
  const toast = useToast();
  const course = repo.courses.byId(id);
  const [step, setStep] = useState<Step>("idle");
  const [method, setMethod] = useState("intl");

  if (!course) return null;
  const inst = repo.instructors.byId(course.instructor);
  const cat = repo.categories.byKey(course.cat);
  const left = Math.max(0, course.seats - course.enrolled);
  const full = left === 0;
  const free = course.priceEUR === 0;

  function finish() {
    setStep("done");
    toast.push(t("ثبت‌نام آزمایشی انجام شد.", "Demo enrollment complete."));
  }

  return (
    <div className="container">
      <PageHeader title={tr(course.title)} back={{ href: "/courses", label: t("بازگشت به دوره‌ها", "Back to courses") }}>
        <div className="row-gap" style={{ marginTop: ".4rem" }}>
          <Badge tone="gold">{tr(modeLabel[course.mode])}</Badge>
          {course.level !== "all" && <Badge>{course.level}</Badge>}
          {cat && <Badge>{tr(cat.title)}</Badge>}
        </div>
      </PageHeader>

      <div className="detail-grid">
        <div className="grid">
          <Card as="section">
            <h2>{t("درباره این دوره", "About this course")}</h2>
            <p>{tr(course.desc)}</p>
            <h3>{t("سرفصل‌ها", "Syllabus")}</h3>
            <ol className="syllabus">
              {course.syllabus.map((s, i) => (
                <li key={i}>{tr(s)}</li>
              ))}
            </ol>
          </Card>
          {inst && (
            <Card as="section">
              <h2>{t("استاد", "Instructor")}</h2>
              <p>
                <b>{tr(inst.name)}</b>
              </p>
              <p className="muted small">
                {tr(inst.field)} · {tr(inst.country)} · ★ {num(inst.rating)}
              </p>
            </Card>
          )}
        </div>

        <Card as="aside" className="side-card">
          <div className="price">{money(course.priceEUR)}</div>
          <dl className="dl">
            <dt>{t("شروع", "Starts")}</dt>
            <dd>{tr(course.start)}</dd>
            <dt>{t("مدت", "Duration")}</dt>
            <dd>
              {num(course.hours)} {t("ساعت", "hours")}
            </dd>
            <dt>{t("زبان تدریس", "Teaching language")}</dt>
            <dd>{tr(course.teachingLang)}</dd>
            <dt>{t("ظرفیت باقی‌مانده", "Seats left")}</dt>
            <dd>
              {num(left)} / {num(course.seats)}
            </dd>
            <dt>{t("گواهینامه", "Certificate")}</dt>
            <dd>{t("با QR Code و استعلام آنلاین", "With QR code and online verification")}</dd>
          </dl>

          {step === "idle" && (
            <Button block disabled={full} onClick={() => setStep(free ? "done" : "checkout")}>
              {full ? t("ظرفیت تکمیل است", "Course is full") : free ? t("ثبت‌نام رایگان", "Enroll for free") : t("ثبت‌نام و پرداخت", "Enroll and pay")}
            </Button>
          )}

          {step === "checkout" && (
            <div className="grid">
              <SelectField
                id="pm"
                label={t("روش پرداخت", "Payment method")}
                value={method}
                onChange={setMethod}
                options={METHODS.map((m) => ({ value: m.key, label: tr(m.label) }))}
              />
              <Button onClick={finish}>
                {method === "scholar" ? t("ارسال درخواست بورسیه", "Submit scholarship request") : t("پرداخت آزمایشی", "Pay (demo)")}
              </Button>
              <Button variant="ghost" size="sm" onClick={() => setStep("idle")}>
                {t("انصراف", "Cancel")}
              </Button>
            </div>
          )}

          {step === "done" && (
            <Notice tone="good">
              <p>
                <b>{t("ثبت‌نام آزمایشی انجام شد.", "Demo enrollment complete.")}</b>
              </p>
              <p className="small muted">{t("در این پیش‌نمایش هیچ پرداخت واقعی انجام نمی‌شود.", "No real payment is made in this preview.")}</p>
              <Link href={`/learn/${course.id}`} className="link small">
                {t("شروع یادگیری", "Start learning")}
              </Link>
            </Notice>
          )}
        </Card>
      </div>
    </div>
  );
}
