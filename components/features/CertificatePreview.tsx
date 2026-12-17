"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import type { Certificate } from "@/lib/types";
import { Badge } from "@/components/ui";
import Qr from "./Qr";

export function CertificatePreview({ cert, href }: { cert: Certificate; href: string }) {
  const { t, tr } = useI18n();
  return (
    <Link href={href} className="cert-card" aria-label={t("نمونه گواهینامه و استعلام", "Sample certificate and verification")}>
      <div className="cert-head">
        <span>{t("گواهینامه پایان دوره", "Certificate of completion")}</span>
        <Badge tone="gold">{t("نمونه", "Sample")}</Badge>
      </div>
      <p className="cert-name">{cert.holder}</p>
      <p className="cert-course">{tr(cert.course)}</p>
      <div className="cert-foot">
        <div>
          <small>{t("شناسه یکتا", "Unique ID")}</small>
          <code dir="ltr">{cert.id}</code>
          <small className="cert-link">{t("برای استعلام کلیک کنید", "Click to verify")}</small>
        </div>
        <Qr value={cert.id} size={84} />
      </div>
    </Link>
  );
}
