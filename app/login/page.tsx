"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { useI18n, type Role } from "@/lib/i18n";

const target: Record<Role, string> = { student: "/student", instructor: "/instructor", admin: "/admin" };

export default function LoginPage() {
  const { lang, login } = useI18n();
  const router = useRouter();
  const fa = lang === "fa";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState<Role>("student");
  const [error, setError] = useState("");

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!email.includes("@") || password.length < 1) {
      setError(fa ? "ایمیل معتبر و رمز عبور را وارد کنید." : "Enter a valid email and a password.");
      return;
    }
    setError("");
    login({ name: email.split("@")[0], role });
    router.push(target[role]);
  }

  return (
    <div className="container" style={{ maxWidth: 460 }}>
      <div className="page-head">
        <h1>{fa ? "ورود" : "Sign in"}</h1>
      </div>
      <form className="card grid" onSubmit={submit} noValidate>
        <div className="notice warn small">
          {fa ? "ورود آزمایشی است: هر ایمیل و رمزی پذیرفته می‌شود." : "Demo sign-in: any email and password is accepted."}
        </div>
        <div className="field">
          <label htmlFor="email">{fa ? "ایمیل" : "Email"}</label>
          <input id="email" type="text" dir="ltr" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" />
        </div>
        <div className="field">
          <label htmlFor="pw">{fa ? "رمز عبور" : "Password"}</label>
          <input id="pw" type="text" dir="ltr" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="off" />
        </div>
        <div className="field">
          <label htmlFor="role">{fa ? "ورود به‌عنوان" : "Sign in as"}</label>
          <select id="role" value={role} onChange={(e) => setRole(e.target.value as Role)}>
            <option value="student">{fa ? "دانشجو" : "Student"}</option>
            <option value="instructor">{fa ? "استاد" : "Instructor"}</option>
            <option value="admin">{fa ? "مدیر" : "Admin"}</option>
          </select>
        </div>
        {error && (
          <div className="notice bad" role="alert">
            {error}
          </div>
        )}
        <button type="submit" className="btn btn-primary">
          {fa ? "ورود" : "Sign in"}
        </button>
        <p className="small muted" style={{ margin: 0 }}>
          {fa ? "حساب ندارید؟" : "No account yet?"}{" "}
          <Link href="/register" className="link">
            {fa ? "ثبت‌نام" : "Register"}
          </Link>
        </p>
      </form>
    </div>
  );
}
