import { LinkButton } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="container" style={{ paddingBlock: "4rem", textAlign: "center" }}>
      <h1>404</h1>
      <p className="muted">صفحه پیدا نشد · Page not found</p>
      <LinkButton href="/">ParsiLearn</LinkButton>
    </div>
  );
}
