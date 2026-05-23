import { Badge } from "@/components/Badge";
import { GlassCard } from "@/components/GlassCard";
import { GradientText } from "@/components/GradientText";
import { StatCard } from "@/components/StatCard";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type {
  AdPromotion,
  AdStatus,
  AdType,
  CreateCampaignForm,
  Platform,
  PlatformSchedule,
} from "@/types/promotions";
import {
  BarChart2,
  CalendarDays,
  CircleDollarSign,
  Clock,
  Eye,
  MousePointerClick,
  Pause,
  Pencil,
  Play,
  Plus,
  ShoppingBag,
  Target,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

// ─── Platform Config ──────────────────────────────────────────────────────────

const PLATFORM_CONFIG: Record<
  Platform,
  { label: string; color: string; bg: string; icon: string }
> = {
  meta: {
    label: "Meta",
    color: "#1877F2",
    bg: "rgba(24,119,242,0.15)",
    icon: "𝒇",
  },
  google: {
    label: "Google",
    color: "#EA4335",
    bg: "rgba(234,67,53,0.12)",
    icon: "G",
  },
  linkedin: {
    label: "LinkedIn",
    color: "#0A66C2",
    bg: "rgba(10,102,194,0.15)",
    icon: "in",
  },
  x: { label: "X", color: "#e2e8f0", bg: "rgba(226,232,240,0.1)", icon: "𝕏" },
  youtube: {
    label: "YouTube",
    color: "#FF0000",
    bg: "rgba(255,0,0,0.12)",
    icon: "▶",
  },
  inqxn: {
    label: "INQXN",
    color: "#0EA5E9",
    bg: "rgba(14,165,233,0.15)",
    icon: "⚡",
  },
};

const ALL_PLATFORMS: Platform[] = [
  "meta",
  "google",
  "linkedin",
  "x",
  "youtube",
  "inqxn",
];

// ─── Demo Data ────────────────────────────────────────────────────────────────

const DEMO_ADS: AdPromotion[] = [
  {
    id: "1",
    title: "INQXN Brand Awareness",
    description:
      "Brand awareness campaign reaching founders, investors, and professionals across all major platforms.",
    budget: 50000,
    spent: 28400,
    status: "active",
    targetAudience: "Founders, Investors, Professionals, 22-45, India",
    duration: 30,
    daysRemaining: 14,
    impressions: 245000,
    clicks: 12300,
    conversions: 890,
    createdAt: "2025-04-01T09:00:00Z",
    adType: "general",
    ctaUrl: "https://inqxn.com",
    platforms: ["meta", "linkedin", "youtube", "inqxn"],
    platformSchedules: {
      meta: {
        startTime: "09:00",
        endTime: "11:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        startDate: "2025-04-01",
        endDate: "2025-04-30",
      },
      linkedin: {
        startTime: "08:00",
        endTime: "10:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        startDate: "2025-04-01",
        endDate: "2025-04-30",
      },
      youtube: {
        startTime: "18:00",
        endTime: "21:00",
        days: ["Mon", "Wed", "Fri", "Sat", "Sun"],
        startDate: "2025-04-01",
        endDate: "2025-04-30",
      },
      inqxn: {
        startTime: "10:00",
        endTime: "22:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        startDate: "2025-04-01",
        endDate: "2025-04-30",
      },
    },
    platformBudgets: {
      meta: 15000,
      linkedin: 13000,
      youtube: 12000,
      inqxn: 10000,
    },
    platformMetrics: {
      meta: { impressions: 105000, clicks: 5200, ctr: 4.95, conversions: 380 },
      linkedin: {
        impressions: 72000,
        clicks: 4100,
        ctr: 5.69,
        conversions: 310,
      },
      youtube: {
        impressions: 68000,
        clicks: 3000,
        ctr: 4.41,
        conversions: 200,
      },
      inqxn: {
        impressions: 48000,
        clicks: 3200,
        ctr: 6.67,
        conversions: 290,
      },
    },
  },
  {
    id: "2",
    title: "Startup Hiring Drive",
    description:
      "Target top tech talent for India's fastest growing startups. Drive applications across Google Search, LinkedIn, and X.",
    budget: 35000,
    spent: 19700,
    status: "active",
    targetAudience: "Software Engineers, Product Managers, Designers, 24-38",
    duration: 21,
    daysRemaining: 8,
    impressions: 138500,
    clicks: 7840,
    conversions: 542,
    createdAt: "2025-04-05T10:00:00Z",
    adType: "job",
    ctaUrl: "https://inqxn.com/jobs",
    platforms: ["google", "linkedin", "x"],
    platformSchedules: {
      google: {
        startTime: "07:00",
        endTime: "23:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        startDate: "2025-04-05",
        endDate: "2025-04-25",
      },
      linkedin: {
        startTime: "07:30",
        endTime: "09:30",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        startDate: "2025-04-05",
        endDate: "2025-04-25",
      },
      x: {
        startTime: "12:00",
        endTime: "14:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        startDate: "2025-04-05",
        endDate: "2025-04-25",
      },
    },
    platformBudgets: { google: 15000, linkedin: 13000, x: 7000 },
    platformMetrics: {
      google: { impressions: 62000, clicks: 3900, ctr: 6.29, conversions: 260 },
      linkedin: {
        impressions: 48500,
        clicks: 2740,
        ctr: 5.65,
        conversions: 198,
      },
      x: { impressions: 28000, clicks: 1200, ctr: 4.29, conversions: 84 },
    },
  },
  {
    id: "3",
    title: "Series A Announcement",
    description:
      "Announce our $12M Series A raise to the entire startup ecosystem. Maximum reach across all platforms.",
    budget: 80000,
    spent: 44200,
    status: "active",
    targetAudience: "VCs, Angels, Founders, Startup Community, Business Media",
    duration: 14,
    daysRemaining: 5,
    impressions: 412000,
    clicks: 22100,
    conversions: 1840,
    createdAt: "2025-04-10T08:00:00Z",
    adType: "general",
    ctaUrl: "https://inqxn.com/news/series-a",
    platforms: ["meta", "google", "linkedin", "x", "youtube"],
    platformSchedules: {
      meta: {
        startTime: "08:00",
        endTime: "22:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        startDate: "2025-04-10",
        endDate: "2025-04-23",
      },
      google: {
        startTime: "00:00",
        endTime: "23:59",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        startDate: "2025-04-10",
        endDate: "2025-04-23",
      },
      linkedin: {
        startTime: "07:00",
        endTime: "21:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        startDate: "2025-04-10",
        endDate: "2025-04-23",
      },
      x: {
        startTime: "09:00",
        endTime: "23:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        startDate: "2025-04-10",
        endDate: "2025-04-23",
      },
      youtube: {
        startTime: "17:00",
        endTime: "22:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
        startDate: "2025-04-10",
        endDate: "2025-04-23",
      },
    },
    platformBudgets: {
      meta: 18000,
      google: 16000,
      linkedin: 18000,
      x: 12000,
      youtube: 16000,
    },
    platformMetrics: {
      meta: { impressions: 112000, clicks: 6200, ctr: 5.54, conversions: 510 },
      google: { impressions: 78000, clicks: 4900, ctr: 6.28, conversions: 420 },
      linkedin: {
        impressions: 95000,
        clicks: 5800,
        ctr: 6.1,
        conversions: 490,
      },
      x: { impressions: 62000, clicks: 2800, ctr: 4.52, conversions: 220 },
      youtube: {
        impressions: 65000,
        clicks: 2400,
        ctr: 3.69,
        conversions: 200,
      },
    },
  },
  {
    id: "4",
    title: "Product Launch Campaign",
    description:
      "Drive awareness and signups for the new INQXN Deals feature. Visual-first campaign on Meta and YouTube.",
    budget: 25000,
    spent: 11200,
    status: "paused",
    targetAudience: "Startup Founders, Angel Investors, 28-45, Metro cities",
    duration: 21,
    daysRemaining: 9,
    impressions: 67800,
    clicks: 3120,
    conversions: 198,
    createdAt: "2025-04-08T11:00:00Z",
    adType: "product",
    ctaUrl: "https://inqxn.com/deals",
    platforms: ["meta", "youtube"],
    platformSchedules: {
      meta: {
        startTime: "10:00",
        endTime: "12:00",
        days: ["Mon", "Wed", "Fri", "Sat"],
        startDate: "2025-04-08",
        endDate: "2025-04-28",
      },
      youtube: {
        startTime: "19:00",
        endTime: "22:00",
        days: ["Tue", "Thu", "Sat", "Sun"],
        startDate: "2025-04-08",
        endDate: "2025-04-28",
      },
    },
    platformBudgets: { meta: 12000, youtube: 13000 },
    platformMetrics: {
      meta: { impressions: 42000, clicks: 2100, ctr: 5.0, conversions: 134 },
      youtube: { impressions: 25800, clicks: 1020, ctr: 3.95, conversions: 64 },
    },
  },
  {
    id: "5",
    title: "Investor Outreach Q2",
    description:
      "Targeted outreach to HNI investors and family offices via LinkedIn InMail and X sponsored posts.",
    budget: 40000,
    spent: 40000,
    status: "completed",
    targetAudience: "HNI Investors, Family Offices, VC Partners, Fund Managers",
    duration: 30,
    daysRemaining: 0,
    impressions: 89200,
    clicks: 6780,
    conversions: 412,
    createdAt: "2025-03-01T08:00:00Z",
    adType: "general",
    ctaUrl: "https://inqxn.com/investor",
    platforms: ["linkedin", "x"],
    platformSchedules: {
      linkedin: {
        startTime: "07:00",
        endTime: "09:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        startDate: "2025-03-01",
        endDate: "2025-03-31",
      },
      x: {
        startTime: "08:00",
        endTime: "10:00",
        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
        startDate: "2025-03-01",
        endDate: "2025-03-31",
      },
    },
    platformBudgets: { linkedin: 25000, x: 15000 },
    platformMetrics: {
      linkedin: {
        impressions: 58000,
        clicks: 4600,
        ctr: 7.93,
        conversions: 280,
      },
      x: { impressions: 31200, clicks: 2180, ctr: 6.99, conversions: 132 },
    },
  },
];

// ─── Constants ────────────────────────────────────────────────────────────────

const STATUS_STYLES: Record<
  AdStatus,
  { label: string; variant: "success" | "warning" | "muted" }
> = {
  active: { label: "Active", variant: "success" },
  paused: { label: "Paused", variant: "warning" },
  completed: { label: "Completed", variant: "muted" },
};

const AD_TYPE_META: Record<AdType, { label: string; color: string }> = {
  job: {
    label: "Job Promo",
    color: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  },
  event: {
    label: "Event Promo",
    color: "bg-teal-500/20 text-teal-300 border-teal-500/30",
  },
  post: {
    label: "Post Boost",
    color: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  },
  product: {
    label: "Product",
    color: "bg-pink-500/20 text-pink-300 border-pink-500/30",
  },
  general: {
    label: "General Ad",
    color: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  },
};

const MAIN_TABS = ["Overview", "Campaigns", "Schedule"] as const;
type MainTab = (typeof MAIN_TABS)[number];
const FILTER_TABS = ["All", "Active", "Paused", "Completed"] as const;
type FilterTab = (typeof FILTER_TABS)[number];

function fmt(n: number) {
  if (n >= 1_000_000) return `${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `${(n / 1_000).toFixed(1)}K`;
  return String(n);
}
function fmtINR(n: number) {
  return `₹${n.toLocaleString("en-IN")}`;
}

// ─── Platform Badge ──────────────────────────────────────────────────────────

function PlatformBadge({ platform }: { platform: Platform }) {
  const cfg = PLATFORM_CONFIG[platform];
  return (
    <span
      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold border"
      style={{
        color: cfg.color,
        background: cfg.bg,
        borderColor: `${cfg.color}40`,
      }}
    >
      <span className="text-[9px]">{cfg.icon}</span>
      {cfg.label}
    </span>
  );
}

// ─── Overview Tab ─────────────────────────────────────────────────────────────

function OverviewTab({ ads }: { ads: AdPromotion[] }) {
  const totalActive = ads.filter((a) => a.status === "active").length;
  const totalSpend = ads.reduce((s, a) => s + a.spent, 0);
  const totalImpressions = ads.reduce((s, a) => s + a.impressions, 0);
  const totalClicks = ads.reduce((s, a) => s + a.clicks, 0);

  const platformStats = ALL_PLATFORMS.map((p) => {
    const campaignsOnPlatform = ads.filter((a) => a.platforms.includes(p));
    const active = campaignsOnPlatform.filter(
      (a) => a.status === "active",
    ).length;
    const spend = campaignsOnPlatform.reduce(
      (s, a) =>
        s +
        (a.platformBudgets[p]
          ? (a.platformBudgets[p] ?? 0) * (a.spent / a.budget)
          : 0),
      0,
    );
    const cfg = PLATFORM_CONFIG[p];
    return {
      platform: p,
      cfg,
      active,
      total: campaignsOnPlatform.length,
      spend,
    };
  });

  return (
    <div className="space-y-8">
      {/* KPI Row */}
      <div
        className="grid grid-cols-2 sm:grid-cols-4 gap-4"
        data-ocid="promotions.stats_row"
      >
        <StatCard
          label="Total Campaigns"
          value={ads.length}
          icon={<BarChart2 className="w-4 h-4" />}
        />
        <StatCard
          label="Active Campaigns"
          value={totalActive}
          icon={<Zap className="w-4 h-4" />}
          change="Live now"
          positive
        />
        <StatCard
          label="Total Spend"
          value={fmtINR(totalSpend)}
          icon={<CircleDollarSign className="w-4 h-4" />}
        />
        <StatCard
          label="Total Impressions"
          value={fmt(totalImpressions)}
          icon={<Eye className="w-4 h-4" />}
          change={`${fmt(totalClicks)} clicks`}
          positive
        />
      </div>

      {/* Platform Summary */}
      <div>
        <h3 className="font-display font-bold text-foreground text-base mb-4">
          Platform Performance
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
          {platformStats.map(({ platform, cfg, active, total, spend }) => (
            <GlassCard key={platform} className="p-4 flex items-center gap-4">
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-lg font-black flex-shrink-0 border"
                style={{
                  background: cfg.bg,
                  borderColor: `${cfg.color}40`,
                  color: cfg.color,
                }}
              >
                {cfg.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-display font-bold text-foreground text-sm">
                  {cfg.label}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {active} active · {total} total
                </p>
              </div>
              <div className="text-right shrink-0">
                <p className="text-xs font-bold text-foreground">
                  {fmtINR(Math.round(spend))}
                </p>
                <p className="text-[10px] text-muted-foreground">spend</p>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h3 className="font-display font-bold text-foreground text-base mb-4">
          Recent Activity
        </h3>
        <div className="space-y-3">
          {ads
            .filter((a) => a.status === "active")
            .slice(0, 3)
            .map((ad) => (
              <GlassCard key={ad.id} className="p-4 flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-foreground text-sm truncate">
                    {ad.title}
                  </p>
                  <div className="flex flex-wrap gap-1 mt-1.5">
                    {ad.platforms.map((p) => (
                      <PlatformBadge key={p} platform={p} />
                    ))}
                  </div>
                </div>
                <div className="text-right shrink-0 space-y-0.5">
                  <p className="text-xs font-bold" style={{ color: "#00C9A7" }}>
                    {fmt(ad.impressions)} impr.
                  </p>
                  <p className="text-[10px] text-muted-foreground">
                    {fmtINR(ad.spent)} spent
                  </p>
                </div>
              </GlassCard>
            ))}
        </div>
      </div>
    </div>
  );
}

// ─── Campaign Card ────────────────────────────────────────────────────────────

function CampaignCard({
  ad,
  index,
  onToggle,
  onSchedule,
}: {
  ad: AdPromotion;
  index: number;
  onToggle: (id: string) => void;
  onSchedule: (id: string) => void;
}) {
  const spentPct = Math.min(100, Math.round((ad.spent / ad.budget) * 100));
  const ctr =
    ad.impressions > 0
      ? ((ad.clicks / ad.impressions) * 100).toFixed(2)
      : "0.00";
  const { label: statusLabel, variant: statusVariant } =
    STATUS_STYLES[ad.status];
  const { label: typeLabel, color: typeColor } = AD_TYPE_META[ad.adType];

  return (
    <GlassCard
      hover
      className="p-5 flex flex-col gap-4"
      data-ocid={`promotions.item.${index + 1}`}
    >
      {/* Header */}
      <div className="flex items-start gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <Badge variant={statusVariant}>{statusLabel}</Badge>
            <span
              className={`text-xs px-2 py-0.5 rounded-full border font-medium ${typeColor}`}
            >
              {typeLabel}
            </span>
          </div>
          <h3 className="font-display font-bold text-foreground text-base line-clamp-1 leading-snug">
            {ad.title}
          </h3>
          <p className="text-xs text-muted-foreground mt-1 line-clamp-2 leading-relaxed">
            {ad.description}
          </p>
          {/* Platform Tags */}
          <div className="flex flex-wrap gap-1.5 mt-2">
            {ad.platforms.map((p) => (
              <PlatformBadge key={p} platform={p} />
            ))}
          </div>
        </div>
      </div>

      {/* Budget Progress */}
      <div className="space-y-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Budget spent</span>
          <span className="font-semibold text-foreground">
            {fmtINR(ad.spent)} / {fmtINR(ad.budget)}
          </span>
        </div>
        <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${spentPct}%`,
              background:
                ad.status === "completed"
                  ? "rgba(156,163,175,0.6)"
                  : "linear-gradient(90deg, #00C9A7, #3B82F6)",
            }}
          />
        </div>
        <p className="text-[10px] text-muted-foreground text-right">
          {spentPct}% used
        </p>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-4 gap-2">
        {[
          {
            icon: <Eye className="w-3.5 h-3.5" />,
            val: fmt(ad.impressions),
            label: "Impr.",
          },
          {
            icon: <MousePointerClick className="w-3.5 h-3.5" />,
            val: fmt(ad.clicks),
            label: "Clicks",
          },
          {
            icon: <Target className="w-3.5 h-3.5" />,
            val: `${ctr}%`,
            label: "CTR",
          },
          {
            icon: <TrendingUp className="w-3.5 h-3.5" />,
            val: fmt(ad.conversions),
            label: "Conv.",
          },
        ].map(({ icon, val, label }) => (
          <div
            key={label}
            className="flex flex-col items-center p-2 rounded-lg bg-white/5 border border-white/10"
          >
            <div className="text-primary mb-0.5">{icon}</div>
            <span className="font-display font-bold text-sm text-foreground">
              {val}
            </span>
            <span className="text-[9px] text-muted-foreground">{label}</span>
          </div>
        ))}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between pt-2 border-t border-white/10">
        <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
          {ad.status === "completed" ? (
            <span>Campaign ended</span>
          ) : (
            <>
              <Zap className="w-3.5 h-3.5 text-amber-400" />
              <span>{ad.daysRemaining}d remaining</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            aria-label="Schedule"
            data-ocid={`promotions.schedule_button.${index + 1}`}
            onClick={() => onSchedule(ad.id)}
            className="flex items-center gap-1 px-2.5 h-7 rounded-full text-xs font-medium transition-colors border"
            style={{
              background: "rgba(139,92,246,0.15)",
              borderColor: "rgba(139,92,246,0.3)",
              color: "#a78bfa",
            }}
          >
            <Clock className="w-3 h-3" /> Schedule
          </button>
          <button
            type="button"
            aria-label="Edit campaign"
            data-ocid={`promotions.edit_button.${index + 1}`}
            className="w-7 h-7 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-muted-foreground hover:text-foreground transition-colors border border-white/10"
          >
            <Pencil className="w-3 h-3" />
          </button>
          {ad.status !== "completed" && (
            <button
              type="button"
              aria-label={
                ad.status === "active" ? "Pause campaign" : "Resume campaign"
              }
              data-ocid={
                ad.status === "active"
                  ? `promotions.pause_button.${index + 1}`
                  : `promotions.resume_button.${index + 1}`
              }
              onClick={() => onToggle(ad.id)}
              className="flex items-center gap-1 px-2.5 h-7 rounded-full text-xs font-medium transition-colors border"
              style={
                ad.status === "active"
                  ? {
                      background: "rgba(245,158,11,0.15)",
                      borderColor: "rgba(245,158,11,0.3)",
                      color: "#F59E0B",
                    }
                  : {
                      background: "rgba(0,201,167,0.15)",
                      borderColor: "rgba(0,201,167,0.3)",
                      color: "#00C9A7",
                    }
              }
            >
              {ad.status === "active" ? (
                <>
                  <Pause className="w-3 h-3" /> Pause
                </>
              ) : (
                <>
                  <Play className="w-3 h-3" /> Resume
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </GlassCard>
  );
}

// ─── Schedule Tab ─────────────────────────────────────────────────────────────

function ScheduleTab({
  ads,
  onEditCell,
}: {
  ads: AdPromotion[];
  onEditCell: (adId: string, platform: Platform) => void;
}) {
  return (
    <div>
      <div className="mb-4 flex items-center gap-2">
        <CalendarDays className="w-5 h-5 text-primary" />
        <h3 className="font-display font-bold text-foreground text-base">
          Platform Scheduling Overview
        </h3>
      </div>
      <p className="text-xs text-muted-foreground mb-5">
        Each cell shows the scheduled run window for that campaign on that
        platform. Click any cell to edit.
      </p>

      {/* Table */}
      <div className="overflow-x-auto rounded-xl border border-white/10">
        <table className="w-full text-sm">
          <thead>
            <tr
              className="border-b border-white/10"
              style={{ background: "rgba(255,255,255,0.04)" }}
            >
              <th className="text-left px-4 py-3 font-semibold text-foreground text-xs min-w-[180px]">
                Campaign
              </th>
              {ALL_PLATFORMS.map((p) => {
                const cfg = PLATFORM_CONFIG[p];
                return (
                  <th key={p} className="px-3 py-3 text-center min-w-[120px]">
                    <span
                      className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-bold border"
                      style={{
                        color: cfg.color,
                        background: cfg.bg,
                        borderColor: `${cfg.color}40`,
                      }}
                    >
                      {cfg.icon} {cfg.label}
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {ads.map((ad, i) => (
              <tr
                key={ad.id}
                className="border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                data-ocid={`promotions.schedule_row.${i + 1}`}
              >
                <td className="px-4 py-3">
                  <p className="font-semibold text-foreground text-xs truncate max-w-[160px]">
                    {ad.title}
                  </p>
                  <Badge
                    variant={STATUS_STYLES[ad.status].variant}
                    className="mt-1 text-[9px]"
                  >
                    {STATUS_STYLES[ad.status].label}
                  </Badge>
                </td>
                {ALL_PLATFORMS.map((p) => {
                  const sched = ad.platformSchedules[p];
                  const isOnPlatform = ad.platforms.includes(p);
                  const cfg = PLATFORM_CONFIG[p];
                  return (
                    <td key={p} className="px-3 py-3 text-center">
                      {isOnPlatform && sched ? (
                        <button
                          type="button"
                          onClick={() => onEditCell(ad.id, p)}
                          data-ocid={`promotions.schedule_cell.${i + 1}.${p}`}
                          className="w-full rounded-lg p-2 text-left hover:opacity-80 transition-opacity border"
                          style={{
                            background: cfg.bg,
                            borderColor: `${cfg.color}30`,
                          }}
                        >
                          <p
                            className="text-[10px] font-bold"
                            style={{ color: cfg.color }}
                          >
                            {sched.startTime} – {sched.endTime}
                          </p>
                          <p className="text-[9px] text-muted-foreground mt-0.5 truncate">
                            {sched.days.slice(0, 3).join(", ")}
                            {sched.days.length > 3 && "…"}
                          </p>
                        </button>
                      ) : (
                        <span className="text-muted-foreground text-xs">—</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ─── Schedule Edit Modal ──────────────────────────────────────────────────────

function ScheduleEditModal({
  ad,
  platform,
  onClose,
  onSave,
}: {
  ad: AdPromotion;
  platform: Platform;
  onClose: () => void;
  onSave: (adId: string, platform: Platform, sched: PlatformSchedule) => void;
}) {
  const cfg = PLATFORM_CONFIG[platform];
  const existing = ad.platformSchedules[platform];
  const [sched, setSched] = useState<PlatformSchedule>(
    existing ?? {
      startTime: "09:00",
      endTime: "18:00",
      days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
      startDate: new Date().toISOString().split("T")[0],
      endDate: new Date(Date.now() + 7 * 86400000).toISOString().split("T")[0],
    },
  );
  const DAYS_OPTIONS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  function toggleDay(d: string) {
    setSched((prev) => ({
      ...prev,
      days: prev.days.includes(d)
        ? prev.days.filter((x) => x !== d)
        : [...prev.days, d],
    }));
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      data-ocid="promotions.schedule_dialog"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        role="button"
        tabIndex={-1}
        aria-label="Close"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 24 }}
        transition={{ duration: 0.22 }}
        className="relative w-full max-w-md glass-card rounded-2xl border border-white/15 shadow-2xl overflow-hidden"
      >
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
          <div>
            <h2 className="font-display font-bold text-base text-foreground">
              Edit Schedule
            </h2>
            <div className="flex items-center gap-1.5 mt-1">
              <PlatformBadge platform={platform} />
              <span className="text-xs text-muted-foreground truncate max-w-[180px]">
                {ad.title}
              </span>
            </div>
          </div>
          <button
            type="button"
            aria-label="Close"
            data-ocid="promotions.schedule_close_button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-muted-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="px-5 py-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                Start Time
              </Label>
              <Input
                type="time"
                value={sched.startTime}
                onChange={(e) =>
                  setSched({ ...sched, startTime: e.target.value })
                }
                className="bg-white/5 border-white/15 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">End Time</Label>
              <Input
                type="time"
                value={sched.endTime}
                onChange={(e) =>
                  setSched({ ...sched, endTime: e.target.value })
                }
                className="bg-white/5 border-white/15 text-sm"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">
                Start Date
              </Label>
              <Input
                type="date"
                value={sched.startDate}
                onChange={(e) =>
                  setSched({ ...sched, startDate: e.target.value })
                }
                className="bg-white/5 border-white/15 text-sm"
              />
            </div>
            <div className="space-y-1.5">
              <Label className="text-xs text-muted-foreground">End Date</Label>
              <Input
                type="date"
                value={sched.endDate}
                onChange={(e) =>
                  setSched({ ...sched, endDate: e.target.value })
                }
                className="bg-white/5 border-white/15 text-sm"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">Run Days</Label>
            <div className="flex gap-1.5 flex-wrap">
              {DAYS_OPTIONS.map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => toggleDay(d)}
                  className="w-10 h-8 rounded-lg text-xs font-bold border transition-all"
                  style={
                    sched.days.includes(d)
                      ? {
                          background: cfg.bg,
                          borderColor: `${cfg.color}60`,
                          color: cfg.color,
                        }
                      : {
                          background: "rgba(255,255,255,0.05)",
                          borderColor: "rgba(255,255,255,0.1)",
                          color: "var(--muted-foreground)",
                        }
                  }
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="button"
              variant="outline"
              data-ocid="promotions.schedule_cancel_button"
              onClick={onClose}
              className="flex-1 h-9 text-sm border-white/15 bg-white/5"
            >
              Cancel
            </Button>
            <Button
              type="button"
              data-ocid="promotions.schedule_save_button"
              onClick={() => {
                onSave(ad.id, platform, sched);
                onClose();
              }}
              className="flex-1 h-9 text-sm font-semibold text-white border-0"
              style={{
                background: `linear-gradient(90deg, ${cfg.color}, #3B82F6)`,
              }}
            >
              Save Schedule
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Create Campaign Modal (4-step) ──────────────────────────────────────────

const DEFAULT_FORM: CreateCampaignForm = {
  title: "",
  adType: "general",
  description: "",
  imageUrl: "",
  ctaText: "Learn More",
  ctaUrl: "",
  targetAudience: "",
  budget: 10000,
  duration: 14,
  platforms: [],
  platformBudgets: {},
  platformSchedules: {},
  metaAgeMin: 22,
  metaAgeMax: 45,
  metaInterests: "",
  metaLocation: "",
  metaPlacement: "Feed",
  googleKeywords: "",
  googleAdFormat: "Search",
  googleMaxCpc: 10,
  linkedinJobTitle: "",
  linkedinIndustry: "",
  linkedinCompanySize: "11-50",
  xHashtags: "",
  xEngagementTargeting: "",
  youtubeVideoUrl: "",
  youtubeSkipAfter5s: true,
  youtubeDemographics: "",
  inqxnPlacement: "Feed",
  inqxnAudienceType: "All Users",
  inqxnBoostType: "Sponsored Post",
};

function CreateCampaignModal({
  onClose,
  onCreate,
}: {
  onClose: () => void;
  onCreate: (form: CreateCampaignForm) => void;
}) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<CreateCampaignForm>(DEFAULT_FORM);

  function togglePlatform(p: Platform) {
    setForm((prev) => ({
      ...prev,
      platforms: prev.platforms.includes(p)
        ? prev.platforms.filter((x) => x !== p)
        : [...prev.platforms, p],
    }));
  }

  function handleLaunch() {
    if (!form.title.trim() || form.platforms.length === 0) return;
    onCreate(form);
    onClose();
  }

  const STEPS = ["Basics", "Platforms", "Budget & Schedule", "Review"];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      data-ocid="promotions.dialog"
    >
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        role="button"
        tabIndex={-1}
        aria-label="Close"
      />
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 24 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 24 }}
        transition={{ duration: 0.25 }}
        className="relative w-full max-w-2xl glass-card rounded-2xl border border-white/15 shadow-2xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
          <div>
            <h2 className="font-display font-bold text-lg text-foreground">
              Create Campaign
            </h2>
            <p className="text-xs text-muted-foreground mt-0.5">
              Step {step} of 4 — {STEPS[step - 1]}
            </p>
          </div>
          <button
            type="button"
            aria-label="Close"
            data-ocid="promotions.close_button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-muted-foreground"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Progress */}
        <div className="px-6 pt-4 pb-2">
          <div className="flex gap-2">
            {STEPS.map((s, i) => (
              <div
                key={s}
                className="flex-1 h-1 rounded-full overflow-hidden bg-white/10"
              >
                <div
                  className="h-full transition-all duration-500 rounded-full"
                  style={{
                    width: step > i ? "100%" : "0%",
                    background: "linear-gradient(90deg, #00C9A7, #3B82F6)",
                  }}
                />
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-2">
            {STEPS.map((s, i) => (
              <p
                key={s}
                className={`flex-1 text-center text-[9px] font-medium ${step > i ? "text-primary" : "text-muted-foreground"}`}
              >
                {s}
              </p>
            ))}
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-4 max-h-[55vh] overflow-y-auto space-y-4">
          {/* Step 1: Basics */}
          {step === 1 && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Campaign Name *
                  </Label>
                  <Input
                    data-ocid="promotions.title_input"
                    placeholder="e.g. INQXN Brand Awareness Q2"
                    value={form.title}
                    onChange={(e) =>
                      setForm({ ...form, title: e.target.value })
                    }
                    className="bg-white/5 border-white/15 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Ad Type *
                  </Label>
                  <select
                    data-ocid="promotions.ad_type_select"
                    value={form.adType}
                    onChange={(e) =>
                      setForm({ ...form, adType: e.target.value as AdType })
                    }
                    className="w-full h-9 rounded-md border border-white/15 bg-white/5 px-3 text-sm text-foreground focus:outline-none"
                  >
                    <option value="job">Job Promotion</option>
                    <option value="event">Event Promotion</option>
                    <option value="post">Post Boost</option>
                    <option value="product">Product Launch</option>
                    <option value="general">General Brand Ad</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    CTA Button Text
                  </Label>
                  <Input
                    placeholder="Learn More"
                    value={form.ctaText}
                    onChange={(e) =>
                      setForm({ ...form, ctaText: e.target.value })
                    }
                    className="bg-white/5 border-white/15 text-sm"
                  />
                </div>
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs text-muted-foreground">
                  Ad Description *
                </Label>
                <Textarea
                  data-ocid="promotions.description_textarea"
                  placeholder="What is this campaign about? What action should users take?"
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  rows={3}
                  className="bg-white/5 border-white/15 text-sm resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Image URL
                  </Label>
                  <Input
                    type="url"
                    placeholder="https://..."
                    value={form.imageUrl}
                    onChange={(e) =>
                      setForm({ ...form, imageUrl: e.target.value })
                    }
                    className="bg-white/5 border-white/15 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Destination URL
                  </Label>
                  <Input
                    data-ocid="promotions.cta_url_input"
                    type="url"
                    placeholder="https://inqxn.com/..."
                    value={form.ctaUrl}
                    onChange={(e) =>
                      setForm({ ...form, ctaUrl: e.target.value })
                    }
                    className="bg-white/5 border-white/15 text-sm"
                  />
                </div>
              </div>
            </>
          )}

          {/* Step 2: Platforms */}
          {step === 2 && (
            <>
              <p className="text-xs text-muted-foreground">
                Select which platforms to run this campaign on. You can
                configure per-platform targeting below.
              </p>
              <div className="space-y-3">
                {ALL_PLATFORMS.map((p) => {
                  const cfg = PLATFORM_CONFIG[p];
                  const selected = form.platforms.includes(p);
                  return (
                    <div
                      key={p}
                      className="rounded-xl border overflow-hidden transition-all"
                      style={{
                        borderColor: selected
                          ? `${cfg.color}50`
                          : "rgba(255,255,255,0.08)",
                      }}
                    >
                      <button
                        type="button"
                        data-ocid={`promotions.platform_toggle.${p}`}
                        onClick={() => togglePlatform(p)}
                        className="w-full flex items-center gap-3 p-3 text-left transition-colors"
                        style={{
                          background: selected
                            ? cfg.bg
                            : "rgba(255,255,255,0.03)",
                        }}
                      >
                        <span
                          className="w-8 h-8 rounded-lg flex items-center justify-center text-base font-black border"
                          style={{
                            background: cfg.bg,
                            borderColor: `${cfg.color}40`,
                            color: cfg.color,
                          }}
                        >
                          {cfg.icon}
                        </span>
                        <span className="flex-1 font-semibold text-sm text-foreground">
                          {cfg.label}
                        </span>
                        <span
                          className="w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all"
                          style={{
                            borderColor: selected
                              ? cfg.color
                              : "rgba(255,255,255,0.2)",
                            background: selected ? cfg.color : "transparent",
                          }}
                        >
                          {selected && (
                            <span className="text-[10px] text-white font-black">
                              ✓
                            </span>
                          )}
                        </span>
                      </button>
                      {/* Platform-specific settings */}
                      {selected && (
                        <div
                          className="px-3 pb-3 pt-1 space-y-2 border-t"
                          style={{ borderColor: `${cfg.color}20` }}
                        >
                          {p === "meta" && (
                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Age Range
                                </Label>
                                <div className="flex gap-1 items-center">
                                  <Input
                                    type="number"
                                    min={13}
                                    max={65}
                                    value={form.metaAgeMin}
                                    onChange={(e) =>
                                      setForm({
                                        ...form,
                                        metaAgeMin: Number(e.target.value),
                                      })
                                    }
                                    className="bg-white/5 border-white/15 text-xs h-7"
                                  />
                                  <span className="text-muted-foreground text-xs">
                                    –
                                  </span>
                                  <Input
                                    type="number"
                                    min={13}
                                    max={65}
                                    value={form.metaAgeMax}
                                    onChange={(e) =>
                                      setForm({
                                        ...form,
                                        metaAgeMax: Number(e.target.value),
                                      })
                                    }
                                    className="bg-white/5 border-white/15 text-xs h-7"
                                  />
                                </div>
                              </div>
                              <div className="space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Placement
                                </Label>
                                <select
                                  value={form.metaPlacement}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      metaPlacement: e.target.value,
                                    })
                                  }
                                  className="w-full h-7 rounded-md border border-white/15 bg-white/5 px-2 text-xs text-foreground focus:outline-none"
                                >
                                  <option>Feed</option>
                                  <option>Stories</option>
                                  <option>Reels</option>
                                </select>
                              </div>
                              <div className="col-span-2 space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Interests (comma-separated)
                                </Label>
                                <Input
                                  value={form.metaInterests}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      metaInterests: e.target.value,
                                    })
                                  }
                                  placeholder="Startups, Entrepreneurship, FinTech"
                                  className="bg-white/5 border-white/15 text-xs h-7"
                                />
                              </div>
                            </div>
                          )}
                          {p === "google" && (
                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Ad Format
                                </Label>
                                <select
                                  value={form.googleAdFormat}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      googleAdFormat: e.target.value,
                                    })
                                  }
                                  className="w-full h-7 rounded-md border border-white/15 bg-white/5 px-2 text-xs text-foreground focus:outline-none"
                                >
                                  <option>Search</option>
                                  <option>Display</option>
                                  <option>YouTube</option>
                                </select>
                              </div>
                              <div className="space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Max CPC (₹)
                                </Label>
                                <Input
                                  type="number"
                                  min={1}
                                  value={form.googleMaxCpc}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      googleMaxCpc: Number(e.target.value),
                                    })
                                  }
                                  className="bg-white/5 border-white/15 text-xs h-7"
                                />
                              </div>
                              <div className="col-span-2 space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Keywords
                                </Label>
                                <Input
                                  value={form.googleKeywords}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      googleKeywords: e.target.value,
                                    })
                                  }
                                  placeholder="startup jobs, hire developers, CTO India"
                                  className="bg-white/5 border-white/15 text-xs h-7"
                                />
                              </div>
                            </div>
                          )}
                          {p === "linkedin" && (
                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Job Title
                                </Label>
                                <Input
                                  value={form.linkedinJobTitle}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      linkedinJobTitle: e.target.value,
                                    })
                                  }
                                  placeholder="CTO, Product Manager, Engineer"
                                  className="bg-white/5 border-white/15 text-xs h-7"
                                />
                              </div>
                              <div className="space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Industry
                                </Label>
                                <Input
                                  value={form.linkedinIndustry}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      linkedinIndustry: e.target.value,
                                    })
                                  }
                                  placeholder="FinTech, SaaS, HealthTech"
                                  className="bg-white/5 border-white/15 text-xs h-7"
                                />
                              </div>
                              <div className="col-span-2 space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Company Size
                                </Label>
                                <select
                                  value={form.linkedinCompanySize}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      linkedinCompanySize: e.target.value,
                                    })
                                  }
                                  className="w-full h-7 rounded-md border border-white/15 bg-white/5 px-2 text-xs text-foreground focus:outline-none"
                                >
                                  <option value="1-10">1–10</option>
                                  <option value="11-50">11–50</option>
                                  <option value="51-200">51–200</option>
                                  <option value="201-500">201–500</option>
                                  <option value="500+">500+</option>
                                </select>
                              </div>
                            </div>
                          )}
                          {p === "x" && (
                            <div className="space-y-2">
                              <div className="space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Hashtags
                                </Label>
                                <Input
                                  value={form.xHashtags}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      xHashtags: e.target.value,
                                    })
                                  }
                                  placeholder="#StartupIndia, #VC, #Founders"
                                  className="bg-white/5 border-white/15 text-xs h-7"
                                />
                              </div>
                              <div className="space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Engagement Targeting
                                </Label>
                                <Input
                                  value={form.xEngagementTargeting}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      xEngagementTargeting: e.target.value,
                                    })
                                  }
                                  placeholder="Followers of @YourStory, @TechCrunch"
                                  className="bg-white/5 border-white/15 text-xs h-7"
                                />
                              </div>
                            </div>
                          )}
                          {p === "youtube" && (
                            <div className="space-y-2">
                              <div className="space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Video URL
                                </Label>
                                <Input
                                  type="url"
                                  value={form.youtubeVideoUrl}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      youtubeVideoUrl: e.target.value,
                                    })
                                  }
                                  placeholder="https://youtube.com/watch?v=..."
                                  className="bg-white/5 border-white/15 text-xs h-7"
                                />
                              </div>
                              <div className="flex items-center gap-3">
                                <button
                                  type="button"
                                  onClick={() =>
                                    setForm({
                                      ...form,
                                      youtubeSkipAfter5s:
                                        !form.youtubeSkipAfter5s,
                                    })
                                  }
                                  className="flex items-center gap-2 text-xs text-muted-foreground"
                                >
                                  <span
                                    className={`w-8 h-4 rounded-full border transition-all flex items-center px-0.5 ${form.youtubeSkipAfter5s ? "border-red-500/60 bg-red-500/20" : "border-white/20 bg-white/5"}`}
                                  >
                                    <span
                                      className={`w-3 h-3 rounded-full transition-all ${form.youtubeSkipAfter5s ? "translate-x-4 bg-red-500" : "bg-white/30"}`}
                                    />
                                  </span>
                                  Skip after 5s
                                </button>
                                <Input
                                  value={form.youtubeDemographics}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      youtubeDemographics: e.target.value,
                                    })
                                  }
                                  placeholder="Audience demographics"
                                  className="bg-white/5 border-white/15 text-xs h-7 flex-1"
                                />
                              </div>
                            </div>
                          )}
                          {p === "inqxn" && (
                            <div className="grid grid-cols-2 gap-2">
                              <div className="space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Placement
                                </Label>
                                <select
                                  value={form.inqxnPlacement}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      inqxnPlacement: e.target.value,
                                    })
                                  }
                                  className="w-full h-7 rounded-md border border-white/15 bg-white/5 px-2 text-xs text-foreground focus:outline-none"
                                >
                                  <option>Feed</option>
                                  <option>Profile</option>
                                  <option>Exchange</option>
                                  <option>Jobs</option>
                                  <option>Events</option>
                                  <option>Dating</option>
                                </select>
                              </div>
                              <div className="space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Audience Type
                                </Label>
                                <select
                                  value={form.inqxnAudienceType}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      inqxnAudienceType: e.target.value,
                                    })
                                  }
                                  className="w-full h-7 rounded-md border border-white/15 bg-white/5 px-2 text-xs text-foreground focus:outline-none"
                                >
                                  <option>All Users</option>
                                  <option>Founders</option>
                                  <option>Investors</option>
                                  <option>Freelancers</option>
                                  <option>Students</option>
                                </select>
                              </div>
                              <div className="col-span-2 space-y-1">
                                <Label className="text-[10px] text-muted-foreground">
                                  Boost Type
                                </Label>
                                <select
                                  value={form.inqxnBoostType}
                                  onChange={(e) =>
                                    setForm({
                                      ...form,
                                      inqxnBoostType: e.target.value,
                                    })
                                  }
                                  className="w-full h-7 rounded-md border border-white/15 bg-white/5 px-2 text-xs text-foreground focus:outline-none"
                                >
                                  <option>Sponsored Post</option>
                                  <option>Featured Profile</option>
                                  <option>Boosted Listing</option>
                                </select>
                              </div>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          )}

          {/* Step 3: Budget & Schedule */}
          {step === 3 && (
            <>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Total Budget (₹)
                  </Label>
                  <Input
                    data-ocid="promotions.budget_input"
                    type="number"
                    min={1000}
                    step={1000}
                    value={form.budget}
                    onChange={(e) =>
                      setForm({ ...form, budget: Number(e.target.value) })
                    }
                    className="bg-white/5 border-white/15 text-sm"
                  />
                </div>
                <div className="space-y-1.5">
                  <Label className="text-xs text-muted-foreground">
                    Duration (days)
                  </Label>
                  <Input
                    data-ocid="promotions.duration_input"
                    type="number"
                    min={1}
                    max={90}
                    value={form.duration}
                    onChange={(e) =>
                      setForm({ ...form, duration: Number(e.target.value) })
                    }
                    className="bg-white/5 border-white/15 text-sm"
                  />
                </div>
              </div>

              {/* Per-platform budget split */}
              {form.platforms.length > 0 && (
                <div>
                  <Label className="text-xs text-muted-foreground mb-2 block">
                    Per-Platform Budget (₹)
                  </Label>
                  <div className="space-y-2">
                    {form.platforms.map((p) => {
                      const cfg = PLATFORM_CONFIG[p];
                      return (
                        <div key={p} className="flex items-center gap-3">
                          <span
                            className="text-xs font-bold w-16 shrink-0"
                            style={{ color: cfg.color }}
                          >
                            {cfg.label}
                          </span>
                          <Input
                            type="number"
                            min={0}
                            step={500}
                            placeholder={`${Math.round(form.budget / form.platforms.length)}`}
                            value={form.platformBudgets[p] ?? ""}
                            onChange={(e) =>
                              setForm({
                                ...form,
                                platformBudgets: {
                                  ...form.platformBudgets,
                                  [p]: Number(e.target.value),
                                },
                              })
                            }
                            className="bg-white/5 border-white/15 text-sm h-8 flex-1"
                          />
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Per-platform schedule */}
              {form.platforms.length > 0 && (
                <div>
                  <Label className="text-xs text-muted-foreground mb-2 block">
                    Per-Platform Time Slots
                  </Label>
                  <div className="space-y-2">
                    {form.platforms.map((p) => {
                      const cfg = PLATFORM_CONFIG[p];
                      const sched = form.platformSchedules[p] ?? {
                        startTime: "09:00",
                        endTime: "18:00",
                        days: ["Mon", "Tue", "Wed", "Thu", "Fri"],
                        startDate: "",
                        endDate: "",
                      };
                      return (
                        <div
                          key={p}
                          className="rounded-lg p-3 border space-y-2"
                          style={{
                            borderColor: `${cfg.color}30`,
                            background: cfg.bg,
                          }}
                        >
                          <p
                            className="text-xs font-bold"
                            style={{ color: cfg.color }}
                          >
                            {cfg.icon} {cfg.label}
                          </p>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="space-y-1">
                              <Label className="text-[10px] text-muted-foreground">
                                Start Time
                              </Label>
                              <Input
                                type="time"
                                value={sched.startTime}
                                onChange={(e) =>
                                  setForm({
                                    ...form,
                                    platformSchedules: {
                                      ...form.platformSchedules,
                                      [p]: {
                                        ...sched,
                                        startTime: e.target.value,
                                      },
                                    },
                                  })
                                }
                                className="bg-white/5 border-white/15 text-xs h-7"
                              />
                            </div>
                            <div className="space-y-1">
                              <Label className="text-[10px] text-muted-foreground">
                                End Time
                              </Label>
                              <Input
                                type="time"
                                value={sched.endTime}
                                onChange={(e) =>
                                  setForm({
                                    ...form,
                                    platformSchedules: {
                                      ...form.platformSchedules,
                                      [p]: {
                                        ...sched,
                                        endTime: e.target.value,
                                      },
                                    },
                                  })
                                }
                                className="bg-white/5 border-white/15 text-xs h-7"
                              />
                            </div>
                          </div>
                          <div className="space-y-1">
                            <Label className="text-[10px] text-muted-foreground">
                              Repeat
                            </Label>
                            <select
                              value={sched.days.join(",")}
                              onChange={(e) =>
                                setForm({
                                  ...form,
                                  platformSchedules: {
                                    ...form.platformSchedules,
                                    [p]: {
                                      ...sched,
                                      days: e.target.value.split(","),
                                    },
                                  },
                                })
                              }
                              className="w-full h-7 rounded-md border border-white/15 bg-white/5 px-2 text-xs text-foreground focus:outline-none"
                            >
                              <option value="Mon,Tue,Wed,Thu,Fri,Sat,Sun">
                                Daily
                              </option>
                              <option value="Mon,Tue,Wed,Thu,Fri">
                                Weekdays only
                              </option>
                              <option value="Sat,Sun">Weekends only</option>
                              <option value="Mon,Wed,Fri">Mon, Wed, Fri</option>
                              <option value="Tue,Thu">Tue, Thu</option>
                            </select>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}

          {/* Step 4: Review */}
          {step === 4 && (
            <div className="space-y-4">
              <GlassCard className="p-4 space-y-3">
                <h4 className="font-display font-bold text-foreground text-sm">
                  Campaign Summary
                </h4>
                <div className="grid grid-cols-2 gap-2 text-xs">
                  <span className="text-muted-foreground">Name</span>
                  <span className="text-foreground font-medium">
                    {form.title || "—"}
                  </span>
                  <span className="text-muted-foreground">Type</span>
                  <span className="text-foreground font-medium capitalize">
                    {form.adType}
                  </span>
                  <span className="text-muted-foreground">Budget</span>
                  <span className="font-bold" style={{ color: "#00C9A7" }}>
                    {fmtINR(form.budget)}
                  </span>
                  <span className="text-muted-foreground">Duration</span>
                  <span className="text-foreground font-medium">
                    {form.duration} days
                  </span>
                </div>
              </GlassCard>

              <div>
                <p className="text-xs font-semibold text-foreground mb-2">
                  Selected Platforms ({form.platforms.length})
                </p>
                <div className="space-y-2">
                  {form.platforms.map((p) => {
                    const cfg = PLATFORM_CONFIG[p];
                    const budget = form.platformBudgets[p];
                    const sched = form.platformSchedules[p];
                    const estReach = Math.round(
                      (budget ?? form.budget / form.platforms.length) * 8,
                    );
                    return (
                      <div
                        key={p}
                        className="flex items-center gap-3 p-2.5 rounded-lg border"
                        style={{
                          borderColor: `${cfg.color}30`,
                          background: cfg.bg,
                        }}
                      >
                        <span
                          className="text-sm font-black w-6 text-center"
                          style={{ color: cfg.color }}
                        >
                          {cfg.icon}
                        </span>
                        <div className="flex-1 min-w-0">
                          <p
                            className="text-xs font-bold"
                            style={{ color: cfg.color }}
                          >
                            {cfg.label}
                          </p>
                          {sched && (
                            <p className="text-[10px] text-muted-foreground">
                              {sched.startTime}–{sched.endTime} ·{" "}
                              {sched.days.length}d/wk
                            </p>
                          )}
                        </div>
                        <div className="text-right shrink-0">
                          {budget && (
                            <p className="text-xs font-bold text-foreground">
                              {fmtINR(budget)}
                            </p>
                          )}
                          <p className="text-[10px] text-muted-foreground">
                            ~{fmt(estReach)} reach
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {form.platforms.length === 0 && (
                <p className="text-xs text-amber-400 bg-amber-500/10 border border-amber-500/30 rounded-lg px-3 py-2">
                  ⚠ No platforms selected. Go back to Step 2 to select at least
                  one platform.
                </p>
              )}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-white/10 flex gap-3">
          {step > 1 ? (
            <Button
              type="button"
              variant="outline"
              data-ocid="promotions.back_button"
              onClick={() => setStep((s) => s - 1)}
              className="h-9 px-4 text-sm border-white/15 bg-white/5"
            >
              Back
            </Button>
          ) : (
            <Button
              type="button"
              variant="outline"
              data-ocid="promotions.cancel_button"
              onClick={onClose}
              className="h-9 px-4 text-sm border-white/15 bg-white/5"
            >
              Cancel
            </Button>
          )}
          <div className="flex-1" />
          {step < 4 ? (
            <Button
              type="button"
              data-ocid="promotions.next_button"
              onClick={() => setStep((s) => s + 1)}
              disabled={step === 1 && !form.title.trim()}
              className="h-9 px-5 text-sm font-semibold text-white border-0"
              style={{ background: "linear-gradient(90deg, #00C9A7, #3B82F6)" }}
            >
              Next →
            </Button>
          ) : (
            <Button
              type="button"
              data-ocid="promotions.submit_button"
              onClick={handleLaunch}
              disabled={form.platforms.length === 0}
              className="h-9 px-5 text-sm font-semibold text-white border-0 disabled:opacity-50"
              style={{ background: "linear-gradient(90deg, #00C9A7, #3B82F6)" }}
            >
              🚀 Launch Campaign
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Promotions() {
  const [ads, setAds] = useState<AdPromotion[]>(DEMO_ADS);
  const [mainTab, setMainTab] = useState<MainTab>("Overview");
  const [filterTab, setFilterTab] = useState<FilterTab>("All");
  const [platformFilter, setPlatformFilter] = useState<Platform | "all">("all");
  const [showModal, setShowModal] = useState(false);
  const [scheduleEdit, setScheduleEdit] = useState<{
    adId: string;
    platform: Platform;
  } | null>(null);

  function toggleStatus(id: string) {
    setAds((prev) =>
      prev.map((a) =>
        a.id === id
          ? { ...a, status: a.status === "active" ? "paused" : "active" }
          : a,
      ),
    );
  }

  function handleCreate(form: CreateCampaignForm) {
    const now = new Date().toISOString();
    const newAd: AdPromotion = {
      id: String(Date.now()),
      title: form.title,
      description: form.description,
      budget: form.budget,
      spent: 0,
      status: "active",
      targetAudience: form.targetAudience,
      duration: form.duration,
      daysRemaining: form.duration,
      impressions: 0,
      clicks: 0,
      conversions: 0,
      createdAt: now,
      adType: form.adType,
      ctaUrl: form.ctaUrl,
      platforms: form.platforms,
      platformSchedules: form.platformSchedules,
      platformBudgets: form.platformBudgets,
      platformMetrics: {},
    };
    setAds((prev) => [newAd, ...prev]);
    setMainTab("Campaigns");
  }

  function handleScheduleSave(
    adId: string,
    platform: Platform,
    sched: PlatformSchedule,
  ) {
    setAds((prev) =>
      prev.map((a) =>
        a.id === adId
          ? {
              ...a,
              platformSchedules: { ...a.platformSchedules, [platform]: sched },
            }
          : a,
      ),
    );
  }

  const scheduleEditAd = scheduleEdit
    ? ads.find((a) => a.id === scheduleEdit.adId)
    : null;

  const filteredCampaigns = ads.filter((a) => {
    const matchStatus =
      filterTab === "All" || a.status === filterTab.toLowerCase();
    const matchPlatform =
      platformFilter === "all" || a.platforms.includes(platformFilter);
    return matchStatus && matchPlatform;
  });

  return (
    <div className="min-h-screen pb-16" data-ocid="promotions.page">
      {/* Hero */}
      <div className="hero-gradient px-4 pt-10 pb-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs text-muted-foreground mb-4">
            <TrendingUp className="w-3 h-3 text-teal-400" />
            Unified Ad Control Center
          </div>
          <h1 className="font-display font-black text-3xl md:text-4xl leading-tight">
            <GradientText>Promotions</GradientText>
            <span className="text-foreground"> & Ad Manager</span>
          </h1>
          <p className="text-muted-foreground mt-2 text-sm max-w-lg mx-auto">
            One control point to run and schedule campaigns across Meta, Google,
            LinkedIn, X, YouTube — and INQXN in-app.
          </p>
          {/* Platform pills */}
          <div className="flex items-center justify-center gap-2 mt-4 flex-wrap">
            {ALL_PLATFORMS.map((p) => {
              const cfg = PLATFORM_CONFIG[p];
              return (
                <span
                  key={p}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-bold border"
                  style={{
                    color: cfg.color,
                    background: cfg.bg,
                    borderColor: `${cfg.color}40`,
                  }}
                >
                  {cfg.icon} {cfg.label}
                </span>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Main Tabs + Create */}
      <div className="sticky top-0 z-20 glass-card border-b border-white/10 px-4 py-2 flex items-center gap-3">
        <div className="flex gap-1 flex-1">
          {MAIN_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              data-ocid={`promotions.main_tab.${tab.toLowerCase()}`}
              onClick={() => setMainTab(tab)}
              className="px-4 py-1.5 rounded-full text-sm font-medium transition-smooth"
              style={
                mainTab === tab
                  ? {
                      background: "linear-gradient(90deg, #00C9A7, #0099FF)",
                      color: "#fff",
                    }
                  : { color: "var(--muted-foreground)" }
              }
            >
              {tab}
            </button>
          ))}
        </div>
        <Button
          type="button"
          data-ocid="promotions.create_campaign_button"
          size="sm"
          onClick={() => setShowModal(true)}
          className="shrink-0 h-8 px-4 font-semibold text-xs rounded-full border-0 text-white flex items-center gap-1"
          style={{ background: "linear-gradient(90deg, #00C9A7, #3B82F6)" }}
        >
          <Plus className="w-3 h-3" /> Create Campaign
        </Button>
      </div>

      {/* Content */}
      <div className="px-4 pt-6 max-w-6xl mx-auto">
        <AnimatePresence mode="wait">
          {mainTab === "Overview" && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <OverviewTab ads={ads} />
            </motion.div>
          )}

          {mainTab === "Campaigns" && (
            <motion.div
              key="campaigns"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Filter Bar */}
              <div className="flex flex-wrap items-center gap-2 mb-5">
                <div className="flex gap-1 flex-wrap">
                  {FILTER_TABS.map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      data-ocid={`promotions.filter.${tab.toLowerCase()}`}
                      onClick={() => setFilterTab(tab)}
                      className="px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border"
                      style={
                        filterTab === tab
                          ? {
                              background:
                                "linear-gradient(90deg, #00C9A7, #0099FF)",
                              color: "#fff",
                              borderColor: "transparent",
                            }
                          : {
                              background: "rgba(255,255,255,0.05)",
                              color: "var(--muted-foreground)",
                              borderColor: "rgba(255,255,255,0.1)",
                            }
                      }
                    >
                      {tab}
                    </button>
                  ))}
                </div>
                <div className="w-px h-5 bg-white/10" />
                <div className="flex gap-1 flex-wrap">
                  <button
                    type="button"
                    data-ocid="promotions.platform_filter.all"
                    onClick={() => setPlatformFilter("all")}
                    className="px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border"
                    style={
                      platformFilter === "all"
                        ? {
                            background: "rgba(255,255,255,0.15)",
                            color: "var(--foreground)",
                            borderColor: "rgba(255,255,255,0.2)",
                          }
                        : {
                            background: "rgba(255,255,255,0.03)",
                            color: "var(--muted-foreground)",
                            borderColor: "rgba(255,255,255,0.08)",
                          }
                    }
                  >
                    All Platforms
                  </button>
                  {ALL_PLATFORMS.map((p) => {
                    const cfg = PLATFORM_CONFIG[p];
                    return (
                      <button
                        key={p}
                        type="button"
                        data-ocid={`promotions.platform_filter.${p}`}
                        onClick={() => setPlatformFilter(p)}
                        className="px-3 py-1.5 rounded-full text-xs font-bold transition-smooth border"
                        style={
                          platformFilter === p
                            ? {
                                background: cfg.bg,
                                color: cfg.color,
                                borderColor: `${cfg.color}50`,
                              }
                            : {
                                background: "rgba(255,255,255,0.03)",
                                color: "var(--muted-foreground)",
                                borderColor: "rgba(255,255,255,0.08)",
                              }
                        }
                      >
                        {cfg.icon} {cfg.label}
                      </button>
                    );
                  })}
                </div>
                <span className="ml-auto text-xs text-muted-foreground">
                  {filteredCampaigns.length} campaign
                  {filteredCampaigns.length !== 1 ? "s" : ""}
                </span>
              </div>

              {filteredCampaigns.length === 0 ? (
                <div
                  className="text-center py-20"
                  data-ocid="promotions.empty_state"
                >
                  <ShoppingBag className="w-14 h-14 text-muted-foreground mx-auto mb-4 opacity-30" />
                  <h3 className="font-display font-bold text-foreground text-lg mb-1">
                    No campaigns found
                  </h3>
                  <p className="text-muted-foreground text-sm mb-5">
                    {filterTab === "All"
                      ? "Launch your first campaign to grow your reach."
                      : `No ${filterTab.toLowerCase()} campaigns right now.`}
                  </p>
                  <Button
                    type="button"
                    data-ocid="promotions.empty_create_button"
                    onClick={() => setShowModal(true)}
                    className="rounded-full text-sm font-semibold border-0 text-white"
                    style={{
                      background: "linear-gradient(90deg, #00C9A7, #3B82F6)",
                    }}
                  >
                    <Plus className="w-4 h-4 mr-1" /> Create Campaign
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  {filteredCampaigns.map((ad, i) => (
                    <motion.div
                      key={ad.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.35, delay: i * 0.07 }}
                    >
                      <CampaignCard
                        ad={ad}
                        index={i}
                        onToggle={toggleStatus}
                        onSchedule={(id) => {
                          const found = ads.find((a) => a.id === id);
                          if (found?.platforms[0]) {
                            setScheduleEdit({
                              adId: id,
                              platform: found.platforms[0],
                            });
                          }
                        }}
                      />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          )}

          {mainTab === "Schedule" && (
            <motion.div
              key="schedule"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              <ScheduleTab
                ads={ads}
                onEditCell={(adId, platform) =>
                  setScheduleEdit({ adId, platform })
                }
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Create Modal */}
      <AnimatePresence>
        {showModal && (
          <CreateCampaignModal
            onClose={() => setShowModal(false)}
            onCreate={handleCreate}
          />
        )}
      </AnimatePresence>

      {/* Schedule Edit Modal */}
      <AnimatePresence>
        {scheduleEdit && scheduleEditAd && (
          <ScheduleEditModal
            ad={scheduleEditAd}
            platform={scheduleEdit.platform}
            onClose={() => setScheduleEdit(null)}
            onSave={handleScheduleSave}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
