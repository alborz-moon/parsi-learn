"use client";

import { useState } from "react";
import { useI18n, type Bi } from "@/lib/i18n";
import { repo } from "@/lib/repo";
import { Button, Card, DataTable, KpiCard, KpiGrid, Progress, useToast, type Column } from "@/components/ui";
import { PanelPage } from "@/components/layout/PanelPage";

type Student = { id: string; name: string; country: Bi; grade: number; present: boolean };

const INITIAL: Student[] = [
  { id: "s1", name: "Sara Ahmadi", country: { fa: "آلمان", en: "Germany" }, grade: 18, present: true },
  { id: "s2", name: "Daniel Moreau", country: { fa: "فرانسه", en: "France" }, grade: 16, present: true },
  { id: "s3", name: "Leyla Hosseini", country: { fa: "کانادا", en: "Canada" }, grade: 14, present: false },
  { id: "s4", name: "Omid Rahimi", country: { fa: "ترکیه", en: "Türkiye" }, grade: 17, present: true },
  { id: "s5", name: "Emma Clarke", country: { fa: "بریتانیا", en: "United Kingdom" }, grade: 12, present: false },
];

const QUESTIONS: { q: Bi; type: Bi; score: number }[] = [
  { q: { fa: "معنی واژه «سپاس» چیست؟", en: "What does the word “sepās” mean?" }, type: { fa: "چندگزینه‌ای", en: "Multiple choice" }, score: 2 },
  { q: { fa: "جمله زیر را به زمان گذشته بنویسید.", en: "Rewrite the sentence below in the past tense." }, type: { fa: "تشریحی", en: "Written" }, score: 4 },
  { q: { fa: "متن کوتاه را بخوانید و به پرسش‌ها پاسخ دهید.", en: "Read the short text and answer the questions." }, type: { fa: "درک مطلب", en: "Comprehension" }, score: 6 },
];

const CONTENT: { label: Bi; value: number }[] = [
  { label: { fa: "ویدئوها", en: "Videos" }, value: 80 },
  { label: { fa: "جزوه‌ها", en: "Handouts" }, value: 60 },
  { label: { fa: "تکالیف", en: "Assignments" }, value: 40 },
];

export default function InstructorPage() {
  const { t, tr, num } = useI18n();
  const toast = useToast();
  const [students, setStudents] = useState<Student[]>(INITIAL);
  const course = repo.courses.byId("persian-a1");

  const presentCount = students.filter((s) => s.present).length;

  function toggle(id: string) {
    setStudents((prev) => prev.map((s) => (s.id === id ? { ...s, present: !s.present } : s)));
  }

  const columns: Column<Student>[] = [
    { key: "name", header: t("دانشجو", "Student"), render: (s) => <span dir="ltr">{s.name}</span> },
    { key: "country", header: t("کشور", "Country"), render: (s) => tr(s.country) },
    { key: "grade", header: t("نمره (از ۲۰)", "Grade (of 20)"), render: (s) => num(s.grade) },
    {
      key: "present",
      header: t("حضور", "Present"),
      render: (s) => (
        <label className="row-gap">
          <input type="checkbox" checked={s.present} onChange={() => toggle(s.id)} />
          <span className="small">{s.present ? t("حاضر", "Present") : t("غایب", "Absent")}</span>
        </label>
      ),
    },
  ];

  return (
    <PanelPage title={t("پنل استاد", "Instructor panel")}>
      <KpiGrid>
        <KpiCard value={num(3)} label={t("دوره تخصیص‌یافته", "Assigned courses")} />
        <KpiCard value={num(61)} label={t("دانشجوی فعال", "Active students")} />
        <KpiCard value={num(2)} label={t("تصحیح در انتظار", "Awaiting grading")} />
        <KpiCard value={`${num(Math.round((presentCount / students.length) * 100))}%`} label={t("حضور جلسه امروز", "Today's attendance")} />
      </KpiGrid>

      <Card as="section">
        <div className="row-gap" style={{ justifyContent: "space-between" }}>
          <div>
            <h2 style={{ marginBottom: 0 }}>{course ? tr(course.title) : ""}</h2>
            <p className="muted small">{t("حضور و غیاب و نمرات", "Attendance and grades")}</p>
          </div>
          <Button size="sm" onClick={() => toast.push(t("حضور و غیاب ذخیره شد.", "Attendance saved."))}>
            {t("ذخیره حضور و غیاب", "Save attendance")}
          </Button>
        </div>
        <DataTable columns={columns} rows={students} rowKey={(s) => s.id} caption={t("فهرست دانشجویان", "Student list")} />
      </Card>

      <div className="two-col section-gap">
        <Card as="section">
          <h2>{t("پیش‌نمایش آزمون میان‌ترم", "Midterm exam preview")}</h2>
          <ol className="syllabus">
            {QUESTIONS.map((q, i) => (
              <li key={i}>
                {tr(q.q)}
                <div className="muted small">
                  {tr(q.type)} · {num(q.score)} {t("نمره", "points")}
                </div>
              </li>
            ))}
          </ol>
          <p className="small muted">{t("مدت آزمون: ۴۵ دقیقه · حداقل نمره قبولی: ۱۰ از ۲۰", "Duration: 45 minutes · Pass mark: 10 of 20")}</p>
        </Card>

        <Card as="section">
          <h2>{t("تکمیل محتوای دوره", "Course content progress")}</h2>
          <div className="grid">
            {CONTENT.map((x, i) => (
              <div key={i}>
                <div className="small">{tr(x.label)}</div>
                <Progress value={x.value} label={tr(x.label)} />
              </div>
            ))}
          </div>
        </Card>
      </div>
    </PanelPage>
  );
}
