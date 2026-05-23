import { cn } from "@/lib/utils";
import { GlassCard } from "./GlassCard";

interface StatCardProps {
  label: string;
  value: string | number;
  icon?: React.ReactNode;
  change?: string;
  positive?: boolean;
  className?: string;
}

export function StatCard({
  label,
  value,
  icon,
  change,
  positive = true,
  className,
}: StatCardProps) {
  return (
    <GlassCard className={cn("p-4", className)}>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-xs text-muted-foreground font-medium truncate">
            {label}
          </p>
          <p className="text-2xl font-display font-bold text-foreground mt-0.5">
            {value}
          </p>
          {change && (
            <p
              className={cn(
                "text-xs mt-1",
                positive ? "text-emerald-400" : "text-destructive",
              )}
            >
              {positive ? "↑" : "↓"} {change}
            </p>
          )}
        </div>
        {icon && (
          <div className="shrink-0 w-9 h-9 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center text-primary">
            {icon}
          </div>
        )}
      </div>
    </GlassCard>
  );
}
