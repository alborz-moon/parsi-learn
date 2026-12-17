import { notFound } from "next/navigation";
import { news } from "@/lib/data";
import Article from "./Article";

export function generateStaticParams() {
  return news.map((n) => ({ id: n.id }));
}

export default function NewsArticlePage({ params }: { params: { id: string } }) {
  const item = news.find((n) => n.id === params.id);
  if (!item) notFound();
  return <Article id={params.id} />;
}
