"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";
import { repo } from "@/lib/repo";
import { modeLabel } from "@/lib/data";
import type { Course } from "@/lib/types";
import { Badge, Card, LinkButton } from "@/components/ui";

export function CourseCard({ course }: { course: Course }) {
  const { t, tr, num, money } = useI18n();
  const inst = repo.instructors.byId(course.instructor);
  const cat = repo.categories.byKey(course.cat);
  const full = course.enrolled >= course.seats;
  return (
    <Card as="article" className="course-card">
      <div className="course-top">
        <Badge tone="gold">{tr(modeLabel[course.mode])}</Badge>
        {course.level !== "all" && <Badge>{course.level}</Badge>}
        {full && <Badge tone="bad">{t("تکمیل ظرفیت", "Full")}</Badge>}
      </div>
      <h3>
        <Link href={`/courses/${course.id}`}>{tr(course.title)}</Link>
      </h3>
      <p className="muted small">{cat ? tr(cat.title) : ""}</p>
      <p className="small">{tr(course.desc)}</p>
      <div className="course-meta small muted">
        <span>{inst ? tr(inst.name) : ""}</span>
        <span>
          {num(course.hours)} {t("ساعت", "hours")}
        </span>
        <span>★ {num(course.rating)}</span>
      </div>
      <div className="course-foot">
        <strong>{money(course.priceEUR)}</strong>
        <LinkButton href={`/courses/${course.id}`} variant="ghost" size="sm">
          {t("مشاهده جزئیات", "View details")}
        </LinkButton>
      </div>
    </Card>
  );
}
