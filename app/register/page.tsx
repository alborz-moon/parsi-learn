"use client";

import Link from "next/link";
import { useState } from "react";
import { Badge } from "@/components/ui";
import { useI18n } from "@/lib/i18n";

type Form = {
  email: string;
  password: string;
  phone: string;
  fullName: string;
  country: string;
  docType: string;
  fileName: string;
};

const empty: Form = { email: "", password: "", phone: "", fullName: "", country: "", docType: "passport", fileName: "" };

export default function RegisterPage() {
  const { lang } = useI18n();
  const fa = lang === "fa";
  const [step, setStep] = useState(1);
  const [f, setF] = useState<Form>(empty);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const steps = fa
    ? ["حساب کاربری", "اطلاعات شخصی", "مدارک هویتی", "بازبینی"]
    : ["Account", "Personal details", "Identity documents", "Review"];

  function set<K extends keyof Form>(key: K, value: Form[K]) {
    setF((prev) => ({ ...prev, [key]: value }));
  }

  function validate(): string {
    if (step === 1) {
      if (!f.email.includes("@")) return fa ? "ایمیل معتبر وارد کنید." : "Enter a valid email.";
      if (f.password.length < 8) return fa ? "رمز عبور حداقل ۸ نویسه باشد." : "Password must be at least 8 characters.";
    }
    if (step === 2) {
      if (!f.fullName.trim() || !f.country.trim() || !f.phone.trim())
        return fa ? "نام، کشور و شماره موبایل را کامل کنید." : "Fill in name, country and mobile number.";
    }
    if (step === 3) {
      if (!f.fileName) return fa ? "یک فایل مدرک انتخاب کنید." : "Choose a document file.";
    }
    return "";
  }

  function next() {
    const err = validate();
    setError(err);
    if (!err) setStep((s) => Math.min(4, s + 1));
  }

  if (done) {
    return (
      <div className="container" style={{ maxWidth: 560 }}>
        <div className="page-head">
          <h1>{fa ? "ثبت‌نام انجام شد" : "Registration submitted"}</h1>
        </div>
        <div className="card grid">
          <Badge tone="warn">{fa ? "در انتظار بررسی" : "Pending review"}</Badge>
          <p>
            {fa
              ? "پرونده شما برای بررسی مدیر ارسال شد. پس از تأیید، صدور گواهینامه برای شما فعال می‌شود."
              : "Your file has been sent for admin review. Once approved, certificate issuing is enabled for you."}
          </p>
          <p className="small muted">{fa ? "این یک نمایش آزمایشی است و اطلاعاتی ذخیره نشده است." : "This is a demo; nothing was stored."}</p>
          <Link href="/login" className="btn btn-primary">
            {fa ? "رفتن به ورود" : "Go to sign in"}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container" style={{ maxWidth: 560 }}>
      <div className="page-head">
        <h1>{fa ? "ثبت‌نام" : "Create an account"}</h1>
      </div>
      <ol className="steps" aria-label={fa ? "مراحل" : "Steps"}>
        {steps.map((s, i) => (
          <li key={s} className={i + 1 === step ? "on" : i + 1 < step ? "past" : undefined}>
            {s}
          </li>
        ))}
      </ol>

      <div className="card grid">
        {step === 1 && (
          <>
            <div className="field">
              <label htmlFor="r-email">{fa ? "ایمیل" : "Email"}</label>
              <input id="r-email" type="text" dir="ltr" value={f.email} onChange={(e) => set("email", e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="r-pw">{fa ? "رمز عبور" : "Password"}</label>
              <input id="r-pw" type="text" dir="ltr" value={f.password} onChange={(e) => set("password", e.target.value)} />
            </div>
          </>
        )}
        {step === 2 && (
          <>
            <div className="field">
              <label htmlFor="r-name">{fa ? "نام و نام خانوادگی" : "Full name"}</label>
              <input id="r-name" type="text" value={f.fullName} onChange={(e) => set("fullName", e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="r-country">{fa ? "کشور محل اقامت" : "Country of residence"}</label>
              <input id="r-country" type="text" value={f.country} onChange={(e) => set("country", e.target.value)} />
            </div>
            <div className="field">
              <label htmlFor="r-phone">{fa ? "شماره موبایل (برای کد یک‌بارمصرف)" : "Mobile number (for one-time code)"}</label>
              <input id="r-phone" type="text" dir="ltr" value={f.phone} onChange={(e) => set("phone", e.target.value)} />
            </div>
          </>
        )}
        {step === 3 && (
          <>
            <div className="field">
              <label htmlFor="r-doc">{fa ? "نوع مدرک" : "Document type"}</label>
              <select id="r-doc" value={f.docType} onChange={(e) => set("docType", e.target.value)}>
                <option value="passport">{fa ? "گذرنامه" : "Passport"}</option>
                <option value="id">{fa ? "کارت شناسایی" : "ID card"}</option>
              </select>
            </div>
            <div className="field">
              <label htmlFor="r-file">{fa ? "فایل مدرک" : "Document file"}</label>
              <input
                id="r-file"
                type="file"
                accept="image/*,application/pdf"
                onChange={(e) => set("fileName", e.target.files && e.target.files[0] ? e.target.files[0].name : "")}
              />
              <span className="small muted">{fa ? "فایل در این نمایش ارسال نمی‌شود." : "The file is not uploaded in this demo."}</span>
            </div>
          </>
        )}
        {step === 4 && (
          <dl className="dl">
            <dt>{fa ? "ایمیل" : "Email"}</dt>
            <dd dir="ltr" style={{ textAlign: "start" }}>{f.email}</dd>
            <dt>{fa ? "نام" : "Name"}</dt>
            <dd>{f.fullName}</dd>
            <dt>{fa ? "کشور" : "Country"}</dt>
            <dd>{f.country}</dd>
            <dt>{fa ? "موبایل" : "Mobile"}</dt>
            <dd dir="ltr" style={{ textAlign: "start" }}>{f.phone}</dd>
            <dt>{fa ? "مدرک" : "Document"}</dt>
            <dd dir="ltr" style={{ textAlign: "start" }}>{f.fileName}</dd>
          </dl>
        )}

        {error && (
          <div className="notice bad" role="alert">
            {error}
          </div>
        )}

        <div className="row-gap" style={{ justifyContent: "space-between" }}>
          <button
            type="button"
            className="btn btn-ghost"
            disabled={step === 1}
            onClick={() => {
              setError("");
              setStep((s) => Math.max(1, s - 1));
            }}
          >
            {fa ? "قبلی" : "Back"}
          </button>
          {step < 4 ? (
            <button type="button" className="btn btn-primary" onClick={next}>
              {fa ? "بعدی" : "Next"}
            </button>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => setDone(true)}>
              {fa ? "ارسال برای بررسی" : "Submit for review"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
