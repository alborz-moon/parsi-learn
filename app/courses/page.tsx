"use client";

import { useEffect, useMemo, useState } from "react";
import { useI18n } from "@/lib/i18n";
import { repo } from "@/lib/repo";
import { modeLabel } from "@/lib/data";
import type { Mode } from "@/lib/types";
import { Button, EmptyState, PageHeader, SelectField, TextField } from "@/components/ui";
import { CourseCard } from "@/components/features/CourseCard";

type PriceFilter = "all" | "free" | "paid";

export default function CoursesPage() {
  const { t, tr, num } = useI18n();
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");
  const [mode, setMode] = useState<Mode | "all">("all");
  const [price, setPrice] = useState<PriceFilter>("all");

  // Preselect a category from ?cat=... without useSearchParams (keeps the static build simple).
  useEffect(() => {
    const c = new URLSearchParams(window.location.search).get("cat");
    if (c && repo.categories.byKey(c)) setCat(c);
  }, []);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return repo.courses.list().filter((c) => {
      if (cat !== "all" && c.cat !== cat) return false;
      if (mode !== "all" && c.mode !== mode) return false;
      if (price === "free" && c.priceEUR !== 0) return false;
      if (price === "paid" && c.priceEUR === 0) return false;
      if (needle) {
        const hay = `${c.title.fa} ${c.title.en} ${c.desc.fa} ${c.desc.en}`.toLowerCase();
        if (!hay.includes(needle)) return false;
      }
      return true;
    });
  }, [q, cat, mode, price]);

  const all = t("همه", "All");

  return (
    <div className="container">
      <PageHeader
        title={t("کاتالوگ دوره‌ها", "Course catalog")}
        subtitle={`${num(list.length)} ${t("دوره", list.length === 1 ? "course" : "courses")}`}
      />

      <div className="filters">
        <TextField id="q" type="search" label={t("جست‌وجو", "Search")} value={q} onChange={setQ} placeholder={t("مثلاً شاهنامه", "e.g. Shahnameh")} />
        <SelectField
          id="cat"
          label={t("دسته", "Category")}
          value={cat}
          onChange={setCat}
          options={[{ value: "all", label: all }, ...repo.categories.list().map((c) => ({ value: c.key, label: tr(c.title) }))]}
        />
        <SelectField
          id="mode"
          label={t("شیوه آموزش", "Format")}
          value={mode}
          onChange={(v) => setMode(v as Mode | "all")}
          options={[{ value: "all", label: all }, ...(Object.keys(modeLabel) as Mode[]).map((m) => ({ value: m, label: tr(modeLabel[m]) }))]}
        />
        <SelectField
          id="price"
          label={t("هزینه", "Price")}
          value={price}
          onChange={(v) => setPrice(v as PriceFilter)}
          options={[
            { value: "all", label: all },
            { value: "free", label: t("رایگان", "Free") },
            { value: "paid", label: t("پولی", "Paid") },
          ]}
        />
      </div>

      {list.length === 0 ? (
        <EmptyState
          message={t("دوره‌ای با این فیلترها پیدا نشد. فیلترها را کمتر کنید.", "No courses match these filters. Try removing some.")}
          action={
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                setQ("");
                setCat("all");
                setMode("all");
                setPrice("all");
              }}
            >
              {t("پاک‌کردن فیلترها", "Clear filters")}
            </Button>
          }
        />
      ) : (
        <div className="grid course-grid">
          {list.map((c) => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      )}
    </div>
  );
}
