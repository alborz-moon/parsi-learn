"use client";

import Link from "next/link";
import { useI18n, type Bi } from "@/lib/i18n";

const GROUPS: { title: Bi; links: { href: string; label: Bi }[] }[] = [
  {
    title: { fa: "آموزش", en: "Learn" },
    links: [
      { href: "/courses", label: { fa: "دوره‌ها", en: "Courses" } },
      { href: "/pricing", label: { fa: "اشتراک", en: "Pricing" } },
      { href: "/news", label: { fa: "اخبار", en: "News" } },
    ],
  },
  {
    title: { fa: "حساب و مدارک", en: "Account and certificates" },
    links: [
      { href: "/register", label: { fa: "ثبت‌نام", en: "Register" } },
      { href: "/login", label: { fa: "ورود", en: "Sign in" } },
      { href: "/verify", label: { fa: "استعلام مدرک", en: "Verify certificate" } },
    ],
  },
  {
    title: { fa: "کمک", en: "Help" },
    links: [
      { href: "/support", label: { fa: "پشتیبانی", en: "Support" } },
      { href: "/proposal", label: { fa: "پروپوزال", en: "Proposal" } },
    ],
  },
];

export default function Footer() {
  const { t, tr } = useI18n();
  return (
    <footer className="site-footer">
      <div className="container footer-row">
        <div style={{ maxWidth: 360 }}>
          <b>{t("پارسی‌لِرن", "ParsiLearn")}</b>
          <p className="muted small">
            {t(
              "نسخه پیش‌نمایش با داده‌های نمونه. هیچ پرداخت یا مدرک واقعی در آن ثبت نمی‌شود.",
              "Preview build with mock data. No real payments or certificates are created.",
            )}
          </p>
        </div>
        {/* {GROUPS.map((g) => (
          <nav key={g.title.en} aria-label={tr(g.title)} className="footer-group">
            <b className="small">{tr(g.title)}</b>
            {g.links.map((l) => (
              <Link key={l.href} href={l.href}>
                {tr(l.label)}
              </Link>
            ))}
          </nav>
        ))} */}
      </div>
    </footer>
  );
}
