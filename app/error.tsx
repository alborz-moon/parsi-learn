"use client";

import { Button } from "@/components/ui";

export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <div className="container" style={{ paddingBlock: "4rem", textAlign: "center" }}>
      <h1>مشکلی پیش آمد · Something went wrong</h1>
      <p className="muted">صفحه را دوباره بارگذاری کنید. · Please try again.</p>
      <Button onClick={reset}>تلاش دوباره · Try again</Button>
    </div>
  );
}
