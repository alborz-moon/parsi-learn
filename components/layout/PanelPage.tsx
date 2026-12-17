"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useI18n, type Bi } from "@/lib/i18n";
import { PageHeader } from "@/components/ui";

const TABS: { href: string; label: Bi }[] = [
  { href: "/student", label: { fa: "دانشجو", en: "Student" } },
  { href: "/instructor", label: { fa: "استاد", en: "Instructor" } },
  { href: "/admin", label: { fa: "مدیریت", en: "Admin" } },
];

export function PanelTabs() {
  const { tr } = useI18n();
  const pathname = usePathname() ?? "";
  return (
    <div className="tabs">
      {TABS.map((tab) => (
        <Link key={tab.href} href={tab.href} className={pathname.startsWith(tab.href) ? "tab on" : "tab"}>
          {tr(tab.label)}
        </Link>
      ))}
    </div>
  );
}

/** Shared shell for the three role panels and their sub-pages. */
export function PanelPage({ title, children, narrow }: { title: string; children: ReactNode; narrow?: boolean }) {
  return (
    <div className="container" style={narrow ? { maxWidth: 760 } : undefined}>
      <PageHeader title={title} actions={<PanelTabs />} />
      {children}
    </div>
  );
}
