"use client";

import Link from "next/link";
import { Badge } from "@/components/ui";
import { useI18n } from "@/lib/i18n";
import { news } from "@/lib/data";
import { articleBody } from "@/lib/extra";

export default function Article({ id }: { id: string }) {
  const { tr, lang } = useI18n();
  const fa = lang === "fa";
  const item = news.find((n) => n.id === id);
  if (!item) return null;
  const body = articleBody[id] ?? [];
  return (
    <div className="container" style={{ maxWidth: 760 }}>
      <div className="page-head">
        <div>
          <Link href="/news" className="link small">
            {fa ? "بازگشت به اخبار" : "Back to news"}
          </Link>
          <h1>{tr(item.title)}</h1>
          <div className="row-gap">
            <Badge>{tr(item.tag)}</Badge>
            <span className="muted small">{tr(item.date)}</span>
          </div>
        </div>
      </div>
      <article className="card">
        <p className="lead-text">{tr(item.summary)}</p>
        {body.map((p, i) => (
          <p key={i}>{tr(p)}</p>
        ))}
      </article>
    </div>
  );
}
