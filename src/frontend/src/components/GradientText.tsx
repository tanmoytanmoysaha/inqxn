import { cn } from "@/lib/utils";
import type React from "react";

interface GradientTextProps {
  children: React.ReactNode;
  className?: string;
  as?: keyof React.JSX.IntrinsicElements;
}

export function GradientText({
  children,
  className,
  as: Tag = "span",
}: GradientTextProps) {
  return <Tag className={cn("gradient-text", className)}>{children}</Tag>;
}
