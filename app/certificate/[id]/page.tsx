import { notFound } from "next/navigation";
import { certificates } from "@/lib/data";
import CertificateView from "./CertificateView";

export function generateStaticParams() {
  return certificates.map((c) => ({ id: c.id }));
}

export default function CertificatePage({ params }: { params: { id: string } }) {
  const cert = certificates.find((c) => c.id === params.id);
  if (!cert) notFound();
  return <CertificateView id={params.id} />;
}
