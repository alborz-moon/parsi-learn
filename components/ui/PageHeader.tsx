import Link from "next/link";
import type { ReactNode } from "react";
import { Ornament } from "./Ornament";

export function PageHeader({
  title,
  subtitle,
  actions,
  back,
  children,
}: {
  title: string;
  subtitle?: string;
  actions?: ReactNode;
  back?: { href: string; label: string };
  children?: ReactNode;
}) {
  return (
    <header className="page-head-wrap">
      <div className="page-head">
        <div>
          {back && (
            <Link href={back.href} className="link small">
              {back.label}
            </Link>
          )}
          <h1>{title}</h1>
          {subtitle && <p className="muted" style={{ margin: 0 }}>{subtitle}</p>}
          {children}
        </div>
        {actions}
      </div>
      <Ornament />
    </header>
  );
}
