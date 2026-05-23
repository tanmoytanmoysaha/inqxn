import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Award,
  GitMerge,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Badge } from "../components/Badge";
import { GradientText } from "../components/GradientText";
import { useModules } from "../hooks/useBackend";

interface ModuleDefinition {
  id: number;
  name: string;
  emoji: string;
  description: string;
  category: string;
  iconGradient: string;
  isActive: boolean;
  comingSoon: boolean;
  isNew: boolean;
  route: string;
}

const MODULES: ModuleDefinition[] = [
  {
    id: 1,
    name: "Know-How",
    emoji: "📚",
    description:
      "Learning marketplace for expert sessions, courses & 1:1 mentorship.",
    category: "Knowledge",
    iconGradient: "from-violet-500 to-purple-700",
    isActive: true,
    comingSoon: false,
    isNew: false,
    route: "/know-how",
  },
  {
    id: 2,
    name: "Jobs",
    emoji: "💼",
    description: "Post startup roles, find co-founders & hire vetted talent.",
    category: "Talent",
    iconGradient: "from-blue-500 to-indigo-700",
    isActive: true,
    comingSoon: false,
    isNew: false,
    route: "/jobs",
  },
  {
    id: 3,
    name: "Events",
    emoji: "🎪",
    description: "Attend live pitch events, hackathons & startup demo days.",
    category: "Networking",
    iconGradient: "from-cyan-500 to-blue-700",
    isActive: true,
    comingSoon: false,
    isNew: false,
    route: "/events",
  },
  {
    id: 4,
    name: "Advisory",
    emoji: "🤝",
    description:
      "Book expert consultations with verified founders & investors.",
    category: "Networking",
    iconGradient: "from-emerald-500 to-teal-700",
    isActive: true,
    comingSoon: false,
    isNew: false,
    route: "/advisory",
  },
  {
    id: 5,
    name: "Fundraisers",
    emoji: "💰",
    description: "List your round and connect with 1,200+ active angels & VCs.",
    category: "Finance",
    iconGradient: "from-amber-500 to-orange-700",
    isActive: true,
    comingSoon: false,
    isNew: true,
    route: "/fundraisers",
  },
  {
    id: 6,
    name: "Boardroom",
    emoji: "🏛️",
    description:
      "Private investor networking rooms for confidential discussions.",
    category: "Finance",
    iconGradient: "from-rose-500 to-pink-700",
    isActive: true,
    comingSoon: false,
    isNew: true,
    route: "/boardroom",
  },
  {
    id: 7,
    name: "Collab Hub",
    emoji: "🔗",
    description:
      "Collaborative virtual workspaces for distributed startup teams.",
    category: "Marketplace",
    iconGradient: "from-sky-500 to-cyan-700",
    isActive: true,
    comingSoon: false,
    isNew: true,
    route: "/collab-hub",
  },
  {
    id: 8,
    name: "Insights",
    emoji: "📊",
    description: "Real-time market intelligence & investor activity signals.",
    category: "Knowledge",
    iconGradient: "from-indigo-500 to-violet-700",
    isActive: true,
    comingSoon: false,
    isNew: true,
    route: "/insights",
  },
  {
    id: 9,
    name: "Marketplace",
    emoji: "🛍️",
    description: "Buy, sell & license startup assets, SaaS tools & templates.",
    category: "Marketplace",
    iconGradient: "from-fuchsia-500 to-purple-700",
    isActive: true,
    comingSoon: false,
    isNew: true,
    route: "/marketplace",
  },
  {
    id: 10,
    name: "Exchange",
    emoji: "📈",
    description:
      "Equity marketplace — connect buyers & sellers of pre-IPO shares.",
    category: "Finance",
    iconGradient: "from-green-500 to-emerald-700",
    isActive: true,
    comingSoon: false,
    isNew: true,
    route: "/exchange",
  },
];

const CATEGORY_VARIANTS: Record<
  string,
  "primary" | "accent" | "success" | "warning" | "muted"
> = {
  Knowledge: "primary",
  Talent: "accent",
  Networking: "success",
  Finance: "warning",
  Marketplace: "muted",
};

const PLATFORM_STATS: {
  label: string;
  value: string;
  Icon: LucideIcon;
  color: string;
}[] = [
  { label: "Users", value: "50K+", Icon: Users, color: "text-primary" },
  {
    label: "Matches Made",
    value: "12K+",
    Icon: GitMerge,
    color: "text-accent",
  },
  {
    label: "Deals Closed",
    value: "₹120Cr+",
    Icon: TrendingUp,
    color: "text-emerald-400",
  },
  { label: "Active Now", value: "2.4K", Icon: Zap, color: "text-amber-400" },
];

function ModuleCardSkeleton() {
  return (
    <div className="glass-card rounded-2xl p-5 space-y-4">
      <div className="flex items-start justify-between">
        <Skeleton className="w-14 h-14 rounded-2xl" />
        <Skeleton className="w-20 h-5 rounded-full" />
      </div>
      <div className="space-y-2">
        <Skeleton className="w-1/2 h-5 rounded" />
        <Skeleton className="w-full h-4 rounded" />
        <Skeleton className="w-3/4 h-4 rounded" />
      </div>
      <Skeleton className="w-full h-9 rounded-lg" />
    </div>
  );
}

interface ModuleCardProps {
  mod: ModuleDefinition;
  index: number;
}

function ModuleCard({ mod, index }: ModuleCardProps) {
  const navigate = useNavigate();
  const categoryVariant = CATEGORY_VARIANTS[mod.category] ?? "muted";

  function handleExplore() {
    navigate({ to: mod.route });
  }

  return (
    <div
      data-ocid={`explore.module.item.${index + 1}`}
      className={cn(
        "group relative glass-card rounded-2xl p-5 flex flex-col gap-4 transition-smooth",
        "before:absolute before:inset-0 before:rounded-2xl before:opacity-0 before:transition-smooth",
        "before:bg-gradient-to-br before:from-primary/10 before:to-accent/10",
        "hover:before:opacity-100 hover:border-primary/40 hover:shadow-[0_0_24px_rgba(101,60,220,0.25)]",
      )}
    >
      {/* Icon + badges row */}
      <div className="flex items-start justify-between gap-2 relative z-10">
        <div
          className={cn(
            "w-14 h-14 rounded-2xl bg-gradient-to-br flex items-center justify-center shrink-0 shadow-lg",
            mod.iconGradient,
            "transition-smooth group-hover:scale-105",
          )}
        >
          <span
            className="text-2xl select-none"
            role="img"
            aria-label={mod.name}
          >
            {mod.emoji}
          </span>
        </div>
        <div className="flex flex-col items-end gap-1.5">
          <Badge variant={categoryVariant}>{mod.category}</Badge>
          {/* Live badge with gold accent */}
          <span
            className="inline-flex items-center gap-1 text-[10px] font-semibold px-2 py-0.5 rounded-full border"
            style={{
              background:
                "linear-gradient(135deg, rgba(255,212,59,0.15), rgba(255,165,0,0.15))",
              borderColor: "rgba(255,212,59,0.4)",
              color: "#FFD43B",
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#FFD43B] inline-block" />
            Live
          </span>
          {mod.isNew && (
            <span
              className="inline-flex items-center text-[9px] font-bold px-2 py-0.5 rounded-full border tracking-wide"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0,201,167,0.15), rgba(0,153,255,0.15))",
                borderColor: "rgba(0,201,167,0.4)",
                color: "#00C9A7",
              }}
            >
              NEW
            </span>
          )}
        </div>
      </div>

      {/* Text content */}
      <div className="flex-1 relative z-10">
        <h3 className="font-display font-bold text-base text-foreground leading-tight mb-1.5 group-hover:text-primary transition-smooth">
          {mod.name}
        </h3>
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {mod.description}
        </p>
      </div>

      {/* CTA button — teal-to-blue INQXN gradient */}
      <div className="relative z-10">
        <button
          type="button"
          onClick={handleExplore}
          data-ocid={`explore.module.button.${index + 1}`}
          className="w-full flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white transition-smooth hover:opacity-90 hover:scale-[1.02] active:scale-[0.98] group-hover:shadow-[0_4px_16px_rgba(0,201,167,0.35)]"
          style={{ background: "linear-gradient(135deg, #00C9A7, #0099FF)" }}
        >
          Explore
          <ArrowRight className="w-3.5 h-3.5 transition-smooth group-hover:translate-x-0.5" />
        </button>
      </div>
    </div>
  );
}

export default function Explore() {
  const { data: modulesData, isLoading } = useModules();

  // Use static definitions (all 10 active); backend data present = still all live
  const modules =
    modulesData && modulesData.length > 0
      ? MODULES.map((m) => ({ ...m, isActive: true, comingSoon: false }))
      : MODULES;

  return (
    <div className="px-4 md:px-8 py-8 max-w-7xl mx-auto space-y-10">
      {/* Page header */}
      <div className="space-y-2">
        <div className="flex items-center gap-2 mb-1">
          <Award className="w-5 h-5 text-primary" />
          <span className="text-xs font-semibold text-primary uppercase tracking-widest">
            INQXN Platform
          </span>
        </div>
        <h1 className="font-display text-3xl md:text-4xl font-extrabold leading-tight">
          <GradientText>Explore INQXN</GradientText>
        </h1>
        <p className="text-muted-foreground text-base max-w-xl">
          Your complete entrepreneurship ecosystem — 10 powerful modules for
          networking, funding, learning & growth.
        </p>

        {/* Quick stats strip */}
        <div className="flex flex-wrap gap-3 pt-2">
          <span
            className="glass-card rounded-full px-3 py-1 text-xs font-semibold"
            style={{ color: "#00C9A7" }}
          >
            🟢 10 modules live
          </span>
          <span className="glass-card rounded-full px-3 py-1 text-xs font-medium text-foreground/60">
            ✨ 6 newly unlocked
          </span>
        </div>
      </div>

      {/* Module grid */}
      {isLoading ? (
        <div
          data-ocid="explore.modules.loading_state"
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {Array.from({ length: 10 }).map((_, i) => (
            // biome-ignore lint/suspicious/noArrayIndexKey: skeleton
            <ModuleCardSkeleton key={i} />
          ))}
        </div>
      ) : (
        <div
          data-ocid="explore.modules.list"
          className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
        >
          {modules.map((mod, i) => (
            <ModuleCard key={mod.id} mod={mod} index={i} />
          ))}
        </div>
      )}

      {/* Platform Stats */}
      <section data-ocid="explore.stats.section" className="space-y-5">
        <div className="flex items-center gap-3">
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
          <h2 className="font-display font-bold text-lg text-foreground whitespace-nowrap px-2">
            Platform Stats
          </h2>
          <div className="h-px flex-1 bg-gradient-to-r from-transparent via-border to-transparent" />
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {PLATFORM_STATS.map((stat, i) => {
            const { Icon } = stat;
            return (
              <div
                key={stat.label}
                data-ocid={`explore.stat.item.${i + 1}`}
                className="glass-card rounded-2xl p-5 flex flex-col items-center gap-2 text-center transition-smooth hover:border-primary/30 hover:shadow-[0_0_16px_rgba(101,60,220,0.15)]"
              >
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Icon className={cn("w-5 h-5", stat.color)} />
                </div>
                <p
                  className={cn(
                    "font-display text-2xl font-extrabold",
                    stat.color,
                  )}
                >
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground font-medium">
                  {stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
