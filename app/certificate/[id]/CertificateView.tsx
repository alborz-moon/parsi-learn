"use client";

import Link from "next/link";
import Qr from "@/components/features/Qr";
import { useI18n } from "@/lib/i18n";
import { certificates } from "@/lib/data";

export default function CertificateView({ id }: { id: string }) {
  const { tr, lang } = useI18n();
  const fa = lang === "fa";
  const cert = certificates.find((c) => c.id === id);
  if (!cert) return null;

  return (
    <div className="container" style={{ maxWidth: 860 }}>
      <div className="page-head no-print">
        <h1>{fa ? "گواهینامه" : "Certificate"}</h1>
        <div className="row-gap">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            {fa ? "چاپ یا ذخیره PDF" : "Print or save as PDF"}
          </button>
          <Link href="/verify" className="btn btn-ghost">
            {fa ? "صفحه استعلام" : "Verification page"}
          </Link>
        </div>
      </div>

      <div className="cert-sheet">
        <p className="cert-kicker">ParsiLearn</p>
        <h2 className="cert-title">{fa ? "گواهینامه پایان دوره" : "Certificate of completion"}</h2>
        <p>{fa ? "گواهی می‌شود که" : "This certifies that"}</p>
        <p className="cert-name" style={{ textAlign: "center" }}>{cert.holder}</p>
        <p>{fa ? "دوره زیر را با موفقیت به پایان رسانده است:" : "has successfully completed the course:"}</p>
        <p className="cert-course" style={{ fontSize: "1.3rem", fontWeight: 700 }}>{tr(cert.course)}</p>
        <div className="cert-foot" style={{ marginTop: "2rem" }}>
          <div>
            <small>{fa ? "تاریخ صدور" : "Issued"}</small>
            <b>{tr(cert.issued)}</b>
            <small style={{ marginTop: ".6rem" }}>{fa ? "شناسه یکتا" : "Unique ID"}</small>
            <code dir="ltr">{cert.id}</code>
          </div>
          <Qr value={cert.id} size={110} />
        </div>
        <p className="small" style={{ color: "#66777f", marginTop: "1.2rem" }}>
          {fa ? "نمونه آزمایشی؛ فاقد اعتبار قانونی. نام مؤسسه صادرکننده و امضای مجاز متعاقباً تعیین می‌شود." : "Demo sample, not legally valid. The issuing institution and authorised signature are to be determined."}
        </p>
      </div>
    </div>
  );
}
