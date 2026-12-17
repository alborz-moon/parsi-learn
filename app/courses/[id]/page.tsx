import { notFound } from "next/navigation";
import { repo } from "@/lib/repo";
import CourseDetail from "./CourseDetail";

export function generateStaticParams() {
  return repo.courses.list().map((c) => ({ id: c.id }));
}

export default function CoursePage({ params }: { params: { id: string } }) {
  if (!repo.courses.byId(params.id)) notFound();
  return <CourseDetail id={params.id} />;
}
