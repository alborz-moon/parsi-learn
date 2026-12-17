"use client";

import { useState } from "react";
import { useI18n } from "@/lib/i18n";
import { repo } from "@/lib/repo";
import type { Certificate } from "@/lib/types";
import { Badge, Button, Card, Notice, PageHeader, TextField } from "@/components/ui";
import Qr from "@/components/features/Qr";

type Result = { state: "idle" } | { state: "found"; cert: Certificate } | { state: "missing" };

export default function VerifyPage() {
  const { t, tr } = useI18n();
  const [value, setValue] = useState("");
  const [result, setResult] = useState<Result>({ state: "idle" });

  function lookup(raw: string) {
    const id = raw.trim().toUpperCase();
    if (!id) {
      setResult({ state: "idle" });
      return;
    }
    const cert = repo.certificates.byId(id);
    setResult(cert ? { state: "found", cert } : { state: "missing" });
  }

  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <PageHeader
        title={t("استعلام اصالت گواهینامه", "Verify a certificate")}
        subtitle={t("شناسه یکتای چاپ‌شده روی گواهینامه را وارد کنید یا QR Code آن را اسکن کنید.", "Enter the unique ID printed on the certificate, or scan its QR code.")}
      />

      <Card
        as="section"
        className="grid"
      >
        <form
          className="grid"
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            lookup(value);
          }}
        >
          <TextField id="cid" label={t("شناسه گواهینامه", "Certificate ID")} value={value} onChange={setValue} ltr placeholder="PL-2026-000124" autoComplete="off" />
          <div className="row-gap">
            <Button type="submit">{t("استعلام", "Verify")}</Button>
            <span className="small muted">{t("نمونه‌ها:", "Samples:")}</span>
            {repo.certificates.list().map((c) => (
              <Button
                key={c.id}
                variant="ghost"
                size="sm"
                onClick={() => {
                  setValue(c.id);
                  lookup(c.id);
                }}
              >
                <span dir="ltr">{c.id.slice(-6)}</span>
              </Button>
            ))}
          </div>
        </form>
      </Card>

      <div className="section-gap" aria-live="polite">
        {result.state === "found" && (
          <Notice tone={result.cert.status === "valid" ? "good" : "bad"}>
            <div className="row-gap" style={{ justifyContent: "space-between", alignItems: "flex-start" }}>
              <div>
                <Badge tone={result.cert.status === "valid" ? "good" : "bad"}>
                  {result.cert.status === "valid" ? t("معتبر", "Valid") : t("ابطال‌شده", "Revoked")}
                </Badge>
                <dl className="dl">
                  <dt>{t("دارنده", "Holder")}</dt>
                  <dd dir="ltr" style={{ textAlign: "start" }}>{result.cert.holder}</dd>
                  <dt>{t("دوره", "Course")}</dt>
                  <dd>{tr(result.cert.course)}</dd>
                  <dt>{t("مؤسسه صادرکننده", "Issuer")}</dt>
                  <dd>ParsiLearn ({t("نام حقوقی متعاقباً اعلام می‌شود", "legal entity to be announced")})</dd>
                  <dt>{t("تاریخ صدور", "Issued")}</dt>
                  <dd>{tr(result.cert.issued)}</dd>
                  <dt>{t("شناسه", "ID")}</dt>
                  <dd dir="ltr" style={{ textAlign: "start" }}><code>{result.cert.id}</code></dd>
                </dl>
                {result.cert.note && <p className="small muted">{tr(result.cert.note)}</p>}
              </div>
              <Qr value={result.cert.id} size={96} />
            </div>
          </Notice>
        )}
        {result.state === "missing" && (
          <Notice tone="bad">
            <p>
              <b>{t("گواهینامه‌ای با این شناسه پیدا نشد.", "No certificate matches this ID.")}</b>
            </p>
            <p className="small muted">
              {t("شناسه را دوباره بررسی کنید؛ حروف و خط‌تیره‌ها باید دقیقاً مطابق گواهینامه باشند.", "Check the ID again. Letters and dashes must match the certificate exactly.")}
            </p>
          </Notice>
        )}
      </div>

      <Notice tone="warn" className="section-gap">
        <p className="small" style={{ margin: 0 }}>
          {t(
            "نکته حقوقی: ایجاد صفحه استعلام به‌تنهایی اعتبار قانونی ایجاد نمی‌کند؛ مرجع صادرکننده و مجوزها باید پیش از بهره‌برداری رسمی مشخص شوند. داده‌های این صفحه نمونه است.",
            "Legal note: an online verification page does not by itself create legal validity. The issuing authority and licences must be settled before official use. Data on this page is mock data.",
          )}
        </p>
      </Notice>
    </div>
  );
}
