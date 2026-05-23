import { cn } from "@/lib/utils";

type BadgeVariant =
  | "primary"
  | "accent"
  | "muted"
  | "success"
  | "warning"
  | "destructive"
  | "outline";

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const variantStyles: Record<BadgeVariant, string> = {
  primary: "bg-primary/20 text-primary border-primary/30",
  accent: "bg-accent/20 text-accent border-accent/30",
  muted: "bg-muted text-muted-foreground border-border",
  success: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  warning: "bg-amber-500/20 text-amber-400 border-amber-500/30",
  destructive: "bg-destructive/20 text-destructive border-destructive/30",
  outline: "bg-transparent text-foreground border-border",
};

export function Badge({ children, variant = "muted", className }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium border",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
