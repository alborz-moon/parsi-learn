"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import { useI18n, type Bi, type Currency } from "@/lib/i18n";
import { Button } from "@/components/ui";

const NAV: { href: string; label: Bi }[] = [
  { href: "/courses", label: { fa: "دوره‌ها", en: "Courses" } },
  { href: "/news", label: { fa: "اخبار", en: "News" } },
  { href: "/pricing", label: { fa: "اشتراک", en: "Pricing" } },
  { href: "/support", label: { fa: "پشتیبانی", en: "Support" } },
  { href: "/verify", label: { fa: "استعلام مدرک", en: "Verify certificate" } },
  { href: "/proposal", label: { fa: "پروپوزال", en: "Proposal" } },
];

const PANELS: { href: string; label: Bi }[] = [
  { href: "/student", label: { fa: "پنل دانشجو", en: "Student panel" } },
  { href: "/instructor", label: { fa: "پنل استاد", en: "Instructor panel" } },
  { href: "/admin", label: { fa: "پنل مدیریت", en: "Admin panel" } },
];

export default function Header() {
  const { t, tr, lang, setLang, currency, setCurrency, theme, toggleTheme, user, logout } = useI18n();
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  // Close the drawer whenever the route changes.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Escape closes the drawer; page scroll is locked while it is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <header className="site-header">
      <a className="skip" href="#main">
        {t("پرش به محتوا", "Skip to content")}
      </a>
      <div className="container header-row">
        <Link href="/" className="brand" aria-label="ParsiLearn">
          <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
            <rect width="64" height="64" rx="14" fill="#123B50" />
            <g fill="none" stroke="#D5B56D" strokeWidth="3">
              <rect x="16" y="16" width="32" height="32" />
              <rect x="16" y="16" width="32" height="32" transform="rotate(45 32 32)" />
            </g>
            <circle cx="32" cy="32" r="5" fill="#159D9A" />
          </svg>
          <b>{t("پارسی‌لِرن", "ParsiLearn")}</b>
        </Link>

        {/* Desktop navigation */}
        <nav className="nav desktop-only" aria-label={t("منوی اصلی", "Main navigation")}>
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={pathname.startsWith(n.href) ? "active" : undefined}>
              {tr(n.label)}
            </Link>
          ))}
          <details className="menu">
            <summary>{t("ورود به پنل‌ها", "Open a panel")}</summary>
            <div className="menu-list">
              {PANELS.map((p) => (
                <Link key={p.href} href={p.href}>
                  {tr(p.label)}
                </Link>
              ))}
            </div>
          </details>
        </nav>

        <div className="tools desktop-only">
          {user ? (
            <span className="userbox">
              <span dir="ltr">{user.name}</span>
              <Button variant="ghost" size="sm" onClick={logout}>
                {t("خروج", "Sign out")}
              </Button>
            </span>
          ) : (
            <Link href="/login" className="chip">
              {t("ورود", "Sign in")}
            </Link>
          )}
          <label className="visually-hidden" htmlFor="cur">
            {t("ارز", "Currency")}
          </label>
          <select id="cur" value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className="select-sm">
            <option value="EUR">EUR</option>
            <option value="USD">USD</option>
            <option value="IRR">IRR</option>
          </select>
          <button type="button" className="chip" onClick={() => setLang(lang === "fa" ? "en" : "fa")} aria-label={lang === "fa" ? "Switch to English" : "تغییر به فارسی"}>
            {lang === "fa" ? "EN" : "فا"}
          </button>
          <button type="button" className="chip" onClick={toggleTheme} aria-label={t("تغییر حالت تاریک/روشن", "Toggle dark mode")}>
            {theme === "light" ? "☾" : "☀"}
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          type="button"
          className="burger mobile-only"
          aria-label={open ? t("بستن منو", "Close menu") : t("باز کردن منو", "Open menu")}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((o) => !o)}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            {open ? <path d="M5 5l14 14M19 5L5 19" /> : <path d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>

      {open && (
        <>
          <div className="backdrop" onClick={close} aria-hidden="true" />
          <div id="mobile-menu" className="drawer" role="dialog" aria-modal="true" aria-label={t("منو", "Menu")}>
            <div className="drawer-head">
              <b>{t("منو", "Menu")}</b>
              <button type="button" className="chip" onClick={close} aria-label={t("بستن منو", "Close menu")}>
                ✕
              </button>
            </div>

            <div className="drawer-section">
              {user ? (
                <div className="row-gap" style={{ justifyContent: "space-between" }}>
                  <span dir="ltr">{user.name}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => {
                      logout();
                      close();
                    }}
                  >
                    {t("خروج", "Sign out")}
                  </Button>
                </div>
              ) : (
                <div className="row-gap">
                  <Link href="/login" className="btn btn-primary btn-sm" onClick={close}>
                    {t("ورود", "Sign in")}
                  </Link>
                  <Link href="/register" className="btn btn-ghost btn-sm" onClick={close}>
                    {t("ثبت‌نام", "Register")}
                  </Link>
                </div>
              )}
            </div>

            <nav className="drawer-section drawer-links" aria-label={t("صفحات", "Pages")}>
              <Link href="/" onClick={close} className={pathname === "/" ? "active" : undefined}>
                {t("صفحه اصلی", "Home")}
              </Link>
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} onClick={close} className={pathname.startsWith(n.href) ? "active" : undefined}>
                  {tr(n.label)}
                </Link>
              ))}
            </nav>

            <div className="drawer-section drawer-links">
              <small className="muted">{t("پنل‌ها", "Panels")}</small>
              {PANELS.map((p) => (
                <Link key={p.href} href={p.href} onClick={close} className={pathname.startsWith(p.href) ? "active" : undefined}>
                  {tr(p.label)}
                </Link>
              ))}
            </div>

            <div className="drawer-section row-gap">
              <label className="visually-hidden" htmlFor="cur-m">
                {t("ارز", "Currency")}
              </label>
              <select id="cur-m" value={currency} onChange={(e) => setCurrency(e.target.value as Currency)} className="select-sm" style={{ width: "auto" }}>
                <option value="EUR">EUR</option>
                <option value="USD">USD</option>
                <option value="IRR">IRR</option>
              </select>
              <button type="button" className="chip" onClick={() => setLang(lang === "fa" ? "en" : "fa")}>
                {lang === "fa" ? "English" : "فارسی"}
              </button>
              <button type="button" className="chip" onClick={toggleTheme} aria-label={t("تغییر حالت تاریک/روشن", "Toggle dark mode")}>
                {theme === "light" ? "☾" : "☀"}
              </button>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
