"use client";

import { useI18n } from "@/lib/i18n";
import type { Payment, PaymentStatus } from "@/lib/types";
import { Badge, DataTable, type Column, type Tone } from "@/components/ui";

const TONE: Record<PaymentStatus, Tone> = { paid: "good", pending: "warn", refunded: "neutral" };

export function PaymentsTable({ payments }: { payments: Payment[] }) {
  const { t, tr, money } = useI18n();
  const label: Record<PaymentStatus, string> = {
    paid: t("پرداخت‌شده", "Paid"),
    pending: t("در انتظار", "Pending"),
    refunded: t("بازپرداخت", "Refunded"),
  };
  const columns: Column<Payment>[] = [
    { key: "id", header: t("شماره", "No."), render: (p) => <span dir="ltr">{p.id}</span> },
    { key: "item", header: t("مورد", "Item"), render: (p) => tr(p.item) },
    { key: "amount", header: t("مبلغ", "Amount"), render: (p) => money(p.amountEUR) },
    { key: "method", header: t("روش", "Method"), render: (p) => tr(p.method) },
    { key: "date", header: t("تاریخ", "Date"), render: (p) => tr(p.date) },
    { key: "status", header: t("وضعیت", "Status"), render: (p) => <Badge tone={TONE[p.status]}>{label[p.status]}</Badge> },
  ];
  return <DataTable columns={columns} rows={payments} rowKey={(p) => p.id} caption={t("پرداخت‌ها", "Payments")} />;
}
