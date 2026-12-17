"use client";

import { useState } from "react";
import { Badge } from "@/components/ui";
import { useI18n, type Bi } from "@/lib/i18n";
import { faq, ticketCategories } from "@/lib/extra";

type Ticket = { id: string; subject: string; category: string; status: "open" | "answered"; date: Bi };

const initial: Ticket[] = [
  { id: "TCK-1001", subject: "Payment not shown", category: "finance", status: "answered", date: { fa: "۱۰ آذر ۱۴۰۵", en: "1 Dec 2026" } },
  { id: "TCK-1002", subject: "Cannot open recorded session", category: "technical", status: "open", date: { fa: "۲۲ آذر ۱۴۰۵", en: "13 Dec 2026" } },
];

export default function SupportPage() {
  const { tr, lang } = useI18n();
  const fa = lang === "fa";
  const [tickets, setTickets] = useState<Ticket[]>(initial);
  const [category, setCategory] = useState("education");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState("");

  function submit(e: { preventDefault: () => void }) {
    e.preventDefault();
    if (!subject.trim() || !message.trim()) {
      setError(fa ? "موضوع و متن پیام را وارد کنید." : "Enter a subject and a message.");
      setSent("");
      return;
    }
    const id = `TCK-${1003 + tickets.length - initial.length}`;
    setTickets((prev) => [{ id, subject: subject.trim(), category, status: "open", date: { fa: "امروز", en: "Today" } }, ...prev]);
    setSubject("");
    setMessage("");
    setError("");
    setSent(id);
  }

  return (
    <div className="container">
      <div className="page-head">
        <h1>{fa ? "پشتیبانی" : "Support"}</h1>
      </div>

      <div className="two-col">
        <section className="card">
          <h2>{fa ? "ثبت تیکت جدید" : "Open a new ticket"}</h2>
          <form className="grid" onSubmit={submit} noValidate>
            <div className="field">
              <label htmlFor="t-cat">{fa ? "دسته" : "Category"}</label>
              <select id="t-cat" value={category} onChange={(e) => setCategory(e.target.value)}>
                {ticketCategories.map((c) => (
                  <option key={c.key} value={c.key}>
                    {tr(c.label)}
                  </option>
                ))}
              </select>
            </div>
            <div className="field">
              <label htmlFor="t-sub">{fa ? "موضوع" : "Subject"}</label>
              <input id="t-sub" type="text" value={subject} onChange={(e) => setSubject(e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="t-msg">{fa ? "پیام" : "Message"}</label>
              <textarea id="t-msg" rows={4} value={message} onChange={(e) => setMessage(e.target.value)} />
            </div>
            {error && (
              <div className="notice bad" role="alert">
                {error}
              </div>
            )}
            {sent && (
              <div className="notice good" role="status">
                {fa ? `تیکت ${sent} ثبت شد.` : `Ticket ${sent} created.`}
              </div>
            )}
            <button type="submit" className="btn btn-primary">
              {fa ? "ارسال تیکت" : "Send ticket"}
            </button>
          </form>
        </section>

        <section className="card">
          <h2>{fa ? "تیکت‌های من" : "My tickets"}</h2>
          <div className="table-wrap">
            <table>
              <tbody>
                {tickets.map((t) => {
                  const cat = ticketCategories.find((c) => c.key === t.category);
                  return (
                    <tr key={t.id}>
                      <td dir="ltr">{t.id}</td>
                      <td dir="auto">
                        {t.subject}
                        <div className="muted small">{cat ? tr(cat.label) : ""} · {tr(t.date)}</div>
                      </td>
                      <td>
                        <Badge tone={t.status === "open" ? "warn" : "good"}>
                          {t.status === "open" ? (fa ? "باز" : "Open") : fa ? "پاسخ داده شد" : "Answered"}
                        </Badge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      </div>

      <section className="card" style={{ marginTop: "1rem" }}>
        <h2>{fa ? "سؤالات متداول" : "Frequently asked questions"}</h2>
        {faq.map((x, i) => (
          <details key={i} className="faq">
            <summary>{tr(x.q)}</summary>
            <p className="muted">{tr(x.a)}</p>
          </details>
        ))}
      </section>
    </div>
  );
}
