import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cx } from "@/lib/utils";

export type ButtonVariant = "primary" | "gold" | "ghost" | "danger" | "outline-light";
type Shared = { variant?: ButtonVariant; size?: "md" | "sm"; block?: boolean; className?: string; children: ReactNode };

function classes({ variant = "primary", size = "md", block, className }: Shared): string {
  return cx("btn", `btn-${variant}`, size === "sm" && "btn-sm", block && "btn-block", className);
}

type ButtonProps = Shared & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button({ variant, size, block, className, children, type = "button", ...rest }: ButtonProps) {
  return (
    <button type={type} className={classes({ variant, size, block, className, children })} {...rest}>
      {children}
    </button>
  );
}

export function LinkButton({ href, ...shared }: Shared & { href: string }) {
  return (
    <Link href={href} className={classes(shared)}>
      {shared.children}
    </Link>
  );
}
