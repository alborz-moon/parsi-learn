"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { repo } from "@/lib/repo";
import { Badge, Card, LinkButton, Section } from "@/components/ui";
import { CourseCard } from "@/components/features/CourseCard";
import { CertificatePreview } from "@/components/features/CertificatePreview";

export default function HomePage() {
  const { t, tr, num } = useI18n();
  const featured = repo.courses.list().slice(0, 6);
  const sample = repo.certificates.list()[0];

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div>
            <h1>{t("فارسی بیاموزید، ایران را بشناسید، دانش را بکاوید.", "Learn Persian. Discover Iran. Explore knowledge.")}</h1>
            <p className="lead">
              {t(
                "کلاس زنده، دوره ضبط‌شده و آزمون برای ایرانیان خارج از کشور، کودکان، خانواده‌ها و علاقه‌مندان به فرهنگ ایران، با گواهینامه‌ای که آنلاین استعلام می‌شود.",
                "Live classes, recorded courses and exams for the Iranian diaspora, children, families and anyone curious about Iran, with certificates you can verify online.",
              )}
            </p>
            <div className="cta-row">
              <LinkButton href="/courses" variant="gold">
                {t("دوره‌ها را ببینید", "Browse courses")}
              </LinkButton>
              <LinkButton href="/student" variant="outline-light">
                {t("پنل دانشجو را امتحان کنید", "Try the student panel")}
              </LinkButton>
            </div>
            <ul className="hero-facts">
              <li>
                {num(8)} {t("زبان رابط کاربری", "interface languages")}
              </li>
              <li>
                {num(3)} {t("ارز پرداخت", "payment currencies")}
              </li>
              <li>{t("کلاس زنده با Skyroom", "Live classes via Skyroom")}</li>
            </ul>
          </div>
          <CertificatePreview cert={sample} href="/verify" />
        </div>
      </section>

      <Section title={t("حوزه‌های آموزشی", "Subjects")}>
        <div className="grid cat-grid">
          {repo.categories.list().map((c) => {
            const count = repo.courses.byCategory(c.key).length;
            return (
              <Link key={c.key} href={`/courses?cat=${c.key}`} className="card cat-card">
                <h3>{tr(c.title)}</h3>
                <p className="muted small">{tr(c.desc)}</p>
                <span className="small">
                  {num(count)} {t("دوره", count === 1 ? "course" : "courses")}
                </span>
              </Link>
            );
          })}
        </div>
      </Section>

      <Section
        title={t("دوره‌های منتخب", "Featured courses")}
        action={
          <Link href="/courses" className="link">
            {t("همه دوره‌ها", "All courses")}
          </Link>
        }
      >
        <div className="grid course-grid">
          {featured.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </Section>

      <Section title={t("استادان", "Instructors")}>
        <div className="grid inst-grid">
          {repo.instructors.list().slice(0, 4).map((i) => (
            <Card key={i.id}>
              <div className="avatar" aria-hidden="true">
                {tr(i.name).replace(/^(دکتر|استاد|Dr\.)\s*/, "").charAt(0)}
              </div>
              <h3>{tr(i.name)}</h3>
              <p className="muted small">{tr(i.field)}</p>
              <p className="small">
                {tr(i.country)} · ★ {num(i.rating)}
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        id="news"
        title={t("اخبار و مقالات", "News and articles")}
        action={
          <Link href="/news" className="link">
            {t("همه اخبار", "All news")}
          </Link>
        }
      >
        <div className="grid news-grid">
          {repo.news.list().map((n) => (
            <Card key={n.id} as="article">
              <div className="row-gap">
                <Badge>{tr(n.tag)}</Badge>
                <span className="muted small">{tr(n.date)}</span>
              </div>
              <h3>
                <Link href={`/news/${n.id}`}>{tr(n.title)}</Link>
              </h3>
              <p className="small muted">{tr(n.summary)}</p>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
