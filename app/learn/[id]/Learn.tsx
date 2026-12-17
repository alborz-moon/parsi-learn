"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Progress } from "@/components/ui";
import { useI18n } from "@/lib/i18n";
import { findCourse } from "@/lib/data";
import { captions } from "@/lib/extra";

type Subs = "off" | "fa" | "en";

export default function Learn({ id }: { id: string }) {
  const { tr, num, lang } = useI18n();
  const fa = lang === "fa";
  const course = findCourse(id);

  const [idx, setIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [pos, setPos] = useState(0);
  const [speed, setSpeed] = useState(1);
  const [quality, setQuality] = useState("720p");
  const [subs, setSubs] = useState<Subs>("fa");
  const [done, setDone] = useState<number[]>([]);
  const [question, setQuestion] = useState("");
  const [questions, setQuestions] = useState<string[]>([]);

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(() => setPos((p) => Math.min(100, p + 4 * speed)), 1000);
    return () => clearInterval(t);
  }, [playing, speed]);

  useEffect(() => {
    if (pos >= 100 && playing) {
      setPlaying(false);
      setDone((d) => (d.includes(idx) ? d : [...d, idx]));
    }
  }, [pos, playing, idx]);

  if (!course) return null;
  const lessons = course.syllabus;
  const overall = Math.round((done.length / lessons.length) * 100);
  const capIndex = Math.min(captions.length - 1, Math.floor((pos / 100) * captions.length));
  const caption = subs === "off" ? "" : captions[capIndex][subs];

  function select(i: number) {
    setIdx(i);
    setPos(0);
    setPlaying(false);
  }

  function ask() {
    const q = question.trim();
    if (!q) return;
    setQuestions((prev) => [q, ...prev]);
    setQuestion("");
  }

  return (
    <div className="container">
      <div className="page-head">
        <div>
          <Link href={`/courses/${course.id}`} className="link small">
            {fa ? "بازگشت به صفحه دوره" : "Back to course page"}
          </Link>
          <h1>{tr(course.title)}</h1>
        </div>
        <div style={{ minWidth: 220 }}>
          <div className="small muted">{fa ? "پیشرفت دوره" : "Course progress"}</div>
          <Progress value={overall} />
        </div>
      </div>

      <div className="detail-grid">
        <div className="grid">
          <div className="player" role="group" aria-label={fa ? "پخش‌کننده ویدئو (نمونه)" : "Video player (mock)"}>
            <div className="screen">
              <span className="muted-light small">{tr(lessons[idx])}</span>
              {caption && <p className="caption">{caption}</p>}
            </div>
            <div className="bar-track" aria-hidden="true">
              <i style={{ width: `${pos}%` }} />
            </div>
            <div className="controls">
              <button type="button" className="btn btn-gold btn-sm" onClick={() => setPlaying((p) => (pos >= 100 ? false : !p))} disabled={pos >= 100}>
                {playing ? (fa ? "توقف" : "Pause") : fa ? "پخش" : "Play"}
              </button>
              <label className="visually-hidden" htmlFor="spd">{fa ? "سرعت" : "Speed"}</label>
              <select id="spd" className="select-sm" value={speed} onChange={(e) => setSpeed(Number(e.target.value))}>
                <option value={0.5}>0.5×</option>
                <option value={1}>1×</option>
                <option value={1.5}>1.5×</option>
                <option value={2}>2×</option>
              </select>
              <label className="visually-hidden" htmlFor="qlt">{fa ? "کیفیت" : "Quality"}</label>
              <select id="qlt" className="select-sm" value={quality} onChange={(e) => setQuality(e.target.value)}>
                <option>360p</option>
                <option>720p</option>
                <option>1080p</option>
              </select>
              <label className="visually-hidden" htmlFor="sub">{fa ? "زیرنویس" : "Subtitles"}</label>
              <select id="sub" className="select-sm" value={subs} onChange={(e) => setSubs(e.target.value as Subs)}>
                <option value="off">{fa ? "بدون زیرنویس" : "Subtitles off"}</option>
                <option value="fa">فارسی</option>
                <option value="en">English</option>
              </select>
              <span className="small" style={{ color: "#bcd3da" }}>{num(Math.round(pos))}%</span>
            </div>
          </div>
          <p className="small muted">
            {fa ? "نمایش آزمایشی: ویدئوی واقعی (HLS) و محدودیت دانلود در نسخه نهایی پیاده‌سازی می‌شود." : "Demo only: real HLS video and download restrictions belong to the production build."}
          </p>

          <section className="card">
            <h2>{fa ? "پرسش و پاسخ این درس" : "Lesson Q&A"}</h2>
            <div className="field">
              <label htmlFor="ask">{fa ? "پرسش خود را بنویسید" : "Write your question"}</label>
              <textarea id="ask" rows={2} value={question} onChange={(e) => setQuestion(e.target.value)} />
            </div>
            <button type="button" className="btn btn-primary btn-sm" style={{ marginTop: ".5rem" }} onClick={ask}>
              {fa ? "ارسال پرسش" : "Post question"}
            </button>
            {questions.length === 0 ? (
              <p className="muted small" style={{ marginTop: ".8rem" }}>
                {fa ? "هنوز پرسشی ثبت نشده است. اولین پرسش را شما بپرسید." : "No questions yet. Be the first to ask."}
              </p>
            ) : (
              <ul className="timeline" style={{ marginTop: ".8rem" }}>
                {questions.map((q, i) => (
                  <li key={i} dir="auto">{q}</li>
                ))}
              </ul>
            )}
          </section>
        </div>

        <aside className="card side-card">
          <h2>{fa ? "جلسه‌ها" : "Lessons"}</h2>
          <ul className="lessons">
            {lessons.map((l, i) => (
              <li key={i}>
                <button type="button" className={i === idx ? "lesson on" : "lesson"} onClick={() => select(i)}>
                  <span>{num(i + 1)}. {tr(l)}</span>
                  {done.includes(i) && <span aria-label={fa ? "تکمیل‌شده" : "Completed"}>✓</span>}
                </button>
              </li>
            ))}
          </ul>
          <p className="small muted">{fa ? "منابع: جزوه PDF و فایل صوتی (نمونه)" : "Resources: PDF handout and audio file (mock)"}</p>
        </aside>
      </div>
    </div>
  );
}
