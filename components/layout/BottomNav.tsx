"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useI18n } from "@/lib/i18n";

const panelOf = { student: "/student", instructor: "/instructor", admin: "/admin" } as const;

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  );
}

export default function BottomNav() {
  const { lang, user } = useI18n();
  const pathname = usePathname() ?? "/";
  const fa = lang === "fa";
  const profileHref = user ? panelOf[user.role] : "/login";

  const items: { href: string; label: string; active: boolean; icon: ReactNode }[] = [
    {
      href: "/",
      label: fa ? "خانه" : "Home",
      active: pathname === "/",
      icon: <path d="M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z" />,
    },
    {
      href: "/courses",
      label: fa ? "خرید دوره" : "Buy",
      active: pathname.startsWith("/courses") || pathname.startsWith("/pricing"),
      icon: (
        <>
          <path d="M3 4h2l2.4 11h10.2l2-8H6.2" />
          <circle cx="9" cy="20" r="1.5" />
          <circle cx="17" cy="20" r="1.5" />
        </>
      ),
    },
    {
      href: "/student",
      label: fa ? "کلاس‌های من" : "My classes",
      active: pathname.startsWith("/student") || pathname.startsWith("/learn"),
      icon: (
        <>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M10 9l5 3-5 3z" />
        </>
      ),
    },
    {
      href: profileHref,
      label: fa ? "پروفایل" : "Profile",
      active:
        pathname.startsWith("/login") ||
        pathname.startsWith("/register") ||
        pathname.startsWith("/instructor") ||
        pathname.startsWith("/admin"),
      icon: (
        <>
          <circle cx="12" cy="8" r="4" />
          <path d="M4 21c0-4 4-6 8-6s8 2 8 6" />
        </>
      ),
    },
  ];

  return (
    <nav className="bottom-nav" aria-label={fa ? "ناوبری پایین صفحه" : "Bottom navigation"}>
      {items.map((it) => (
        <Link key={it.label} href={it.href} className={it.active ? "on" : undefined} aria-current={it.active ? "page" : undefined}>
          <Icon>{it.icon}</Icon>
          <span>{it.label}</span>
        </Link>
      ))}
    </nav>
  );
}
