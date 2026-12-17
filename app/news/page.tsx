"use client";

import Link from "next/link";
import { Badge } from "@/components/ui";
import { useI18n } from "@/lib/i18n";
import { news } from "@/lib/data";

export default function NewsPage() {
  const { tr, lang } = useI18n();
  const fa = lang === "fa";
  return (
    <div className="container">
      <div className="page-head">
        <h1>{fa ? "اخبار، مقالات و رویدادها" : "News, articles and events"}</h1>
      </div>
      <div className="grid news-grid">
        {news.map((n) => (
          <article key={n.id} className="card news-card">
            <div className="row-gap">
              <Badge>{tr(n.tag)}</Badge>
              <span className="muted small">{tr(n.date)}</span>
            </div>
            <h3>
              <Link href={`/news/${n.id}`}>{tr(n.title)}</Link>
            </h3>
            <p className="small muted">{tr(n.summary)}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
