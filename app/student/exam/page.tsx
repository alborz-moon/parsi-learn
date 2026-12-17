"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui";
import { useI18n } from "@/lib/i18n";
import { exam } from "@/lib/extra";

const TOTAL_SECONDS = 180;

export default function ExamPage() {
  const { tr, num, lang } = useI18n();
  const fa = lang === "fa";
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [left, setLeft] = useState(TOTAL_SECONDS);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (submitted) return;
    const t = setInterval(() => setLeft((l) => Math.max(0, l - 1)), 1000);
    return () => clearInterval(t);
  }, [submitted]);

  useEffect(() => {
    if (left === 0) setSubmitted(true);
  }, [left]);

  const score = exam.filter((q) => answers[q.id] === q.answer).length;
  const percent = Math.round((score / exam.length) * 100);
  const passed = percent >= 60;
  const mm = Math.floor(left / 60);
  const ss = left % 60;
  const clock = `${num(String(mm).padStart(2, "0"))}:${num(String(ss).padStart(2, "0"))}`;

  function restart() {
    setAnswers({});
    setLeft(TOTAL_SECONDS);
    setSubmitted(false);
  }

  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <div className="page-head">
        <h1>{fa ? "آزمون نمونه" : "Sample exam"}</h1>
      </div>

      {!submitted ? (
        <>
          <div className="notice row-gap" style={{ justifyContent: "space-between", marginBottom: "1rem" }}>
            <span>
              {num(Object.keys(answers).length)} / {num(exam.length)} {fa ? "پاسخ داده شده" : "answered"}
            </span>
            <b dir="ltr" aria-live="off">{clock}</b>
          </div>
          <div className="grid">
            {exam.map((q, qi) => (
              <fieldset key={q.id} className="card exam-q">
                <legend>
                  {num(qi + 1)}. {tr(q.q)}
                </legend>
                {q.options.map((o, oi) => (
                  <label key={oi} className="option">
                    <input
                      type="radio"
                      name={q.id}
                      checked={answers[q.id] === oi}
                      onChange={() => setAnswers((a) => ({ ...a, [q.id]: oi }))}
                    />
                    <span>{tr(o)}</span>
                  </label>
                ))}
              </fieldset>
            ))}
          </div>
          <button type="button" className="btn btn-primary" style={{ marginTop: "1rem" }} onClick={() => setSubmitted(true)}>
            {fa ? "پایان و ثبت پاسخ‌ها" : "Finish and submit"}
          </button>
        </>
      ) : (
        <section className="card grid">
          <div className="row-gap">
            <h2 style={{ margin: 0 }}>
              {num(score)} / {num(exam.length)} ({num(percent)}%)
            </h2>
            <Badge tone={passed ? "good" : "bad"}>{passed ? (fa ? "قبول" : "Passed") : fa ? "مردود" : "Not passed"}</Badge>
          </div>
          <p className="muted small">{fa ? "حداقل نمره قبولی: ۶۰٪. تصحیح خودکار انجام شد." : "Pass mark: 60%. Graded automatically."}</p>
          <ul className="timeline">
            {exam.map((q) => {
              const ok = answers[q.id] === q.answer;
              return (
                <li key={q.id}>
                  {tr(q.q)}
                  <div className="small" style={{ color: ok ? "var(--good)" : "var(--bad)" }}>
                    {ok ? (fa ? "درست" : "Correct") : `${fa ? "پاسخ درست" : "Correct answer"}: ${tr(q.options[q.answer])}`}
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="row-gap">
            <button type="button" className="btn btn-ghost" onClick={restart}>
              {fa ? "آزمون دوباره" : "Retake"}
            </button>
            <Link href="/student" className="btn btn-primary">
              {fa ? "بازگشت به پنل" : "Back to panel"}
            </Link>
          </div>
        </section>
      )}
    </div>
  );
}
