import type { CSSProperties, ReactNode } from "react";
import { cx } from "@/lib/utils";

type CardProps = { children: ReactNode; className?: string; style?: CSSProperties; as?: "div" | "section" | "article" | "aside" };

export function Card({ children, className, style, as = "div" }: CardProps) {
  const Tag = as;
  return (
    <Tag className={cx("card", className)} style={style}>
      {children}
    </Tag>
  );
}
