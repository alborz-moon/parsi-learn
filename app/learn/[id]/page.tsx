import { notFound } from "next/navigation";
import { courses } from "@/lib/data";
import Learn from "./Learn";

export function generateStaticParams() {
  return courses.map((c) => ({ id: c.id }));
}

export default function LearnPage({ params }: { params: { id: string } }) {
  const course = courses.find((c) => c.id === params.id);
  if (!course) notFound();
  return <Learn id={params.id} />;
}
