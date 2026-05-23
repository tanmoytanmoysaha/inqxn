import { cn } from "@/lib/utils";
import type React from "react";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  onClick?: () => void;
  "data-ocid"?: string;
}

export function GlassCard({
  children,
  className,
  hover,
  glow,
  onClick,
  "data-ocid": dataOcid,
}: GlassCardProps) {
  return (
    <div
      data-ocid={dataOcid}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === "Enter" || e.key === " ") onClick();
            }
          : undefined
      }
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      className={cn(
        "glass-card rounded-xl transition-smooth",
        hover && "hover:bg-white/[0.09] hover:border-white/20 cursor-pointer",
        glow && "hover:shadow-glow-primary",
        onClick && "cursor-pointer",
        className,
      )}
    >
      {children}
    </div>
  );
}
