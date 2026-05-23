import {
  BarChart2,
  Crown,
  Plus,
  TrendingDown,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { GlassCard } from "../components/GlassCard";
import { GradientText } from "../components/GradientText";
import {
  UserActionMenu,
  useBlockedUsers,
} from "../components/ReportBlockModal";
import { StatCard } from "../components/StatCard";

interface SectorData {
  name: string;
  deals: number;
  amount: string;
  trend: "up" | "down";
  trendPct: string;
  color: string;
}

interface TopPerformer {
  rank: number;
  name: string;
  avatar: string;
  company: string;
  sector: string;
  earnings: string;
  growth: string;
}

interface TrendingTopic {
  tag: string;
  posts: string;
  color: string;
}

const SECTORS: SectorData[] = [
  {
    name: "FinTech",
    deals: 142,
    amount: "₹186Cr",
    trend: "up",
    trendPct: "18%",
    color: "#00C9A7",
  },
  {
    name: "HealthTech",
    deals: 98,
    amount: "₹124Cr",
    trend: "up",
    trendPct: "12%",
    color: "#0099FF",
  },
  {
    name: "EdTech",
    deals: 76,
    amount: "₹88Cr",
    trend: "down",
    trendPct: "4%",
    color: "#8B5CF6",
  },
  {
    name: "DeepTech",
    deals: 61,
    amount: "₹72Cr",
    trend: "up",
    trendPct: "31%",
    color: "#F59E0B",
  },
  {
    name: "CleanTech",
    deals: 44,
    amount: "₹49Cr",
    trend: "up",
    trendPct: "22%",
    color: "#10B981",
  },
  {
    name: "AgriTech",
    deals: 29,
    amount: "₹32Cr",
    trend: "down",
    trendPct: "7%",
    color: "#F97316",
  },
];

const MAX_DEALS = Math.max(...SECTORS.map((s) => s.deals));

const TOP_PERFORMERS: TopPerformer[] = [
  {
    rank: 1,
    name: "Siddharth Rao",
    avatar: "SR",
    company: "FinSight AI",
    sector: "FinTech",
    earnings: "₹4.2L",
    growth: "+38%",
  },
  {
    rank: 2,
    name: "Priya Venkatesh",
    avatar: "PV",
    company: "MediLink",
    sector: "HealthTech",
    earnings: "₹3.6L",
    growth: "+29%",
  },
  {
    rank: 3,
    name: "Arjun Mehta",
    avatar: "AM",
    company: "LayerZero Labs",
    sector: "DeepTech",
    earnings: "₹2.9L",
    growth: "+24%",
  },
  {
    rank: 4,
    name: "Neha Gupta",
    avatar: "NG",
    company: "GreenGrid",
    sector: "CleanTech",
    earnings: "₹2.4L",
    growth: "+19%",
  },
  {
    rank: 5,
    name: "Karan Bhatia",
    avatar: "KB",
    company: "HarvestAI",
    sector: "AgriTech",
    earnings: "₹1.8L",
    growth: "+15%",
  },
];

const TRENDING_TOPICS: TrendingTopic[] = [
  { tag: "#SeriesA", posts: "4.2K posts", color: "#00C9A7" },
  { tag: "#ProductLed", posts: "3.8K posts", color: "#0099FF" },
  { tag: "#AIStartup", posts: "6.1K posts", color: "#8B5CF6" },
  { tag: "#SustainableTech", posts: "2.9K posts", color: "#10B981" },
  { tag: "#B2BSaaS", posts: "3.3K posts", color: "#F59E0B" },
  { tag: "#IndiaStack", posts: "5.4K posts", color: "#0099FF" },
  { tag: "#ZeroToIPO", posts: "1.7K posts", color: "#F97316" },
  { tag: "#FounderLife", posts: "8.9K posts", color: "#EC4899" },
];

const rankColors = ["#FFD43B", "#C0C0C0", "#CD7F32"];

export default function Insights() {
  const { blockedUsers, blockUser } = useBlockedUsers();
  const [visiblePerformers, setVisiblePerformers] = useState(
    TOP_PERFORMERS.map((p) => p.rank),
  );

  function handleBlockPerformer(userId: string) {
    blockUser(userId);
    setVisiblePerformers((prev) => prev.filter((r) => String(r) !== userId));
  }

  const shownPerformers = TOP_PERFORMERS.filter(
    (p) =>
      !blockedUsers.has(String(p.rank)) && visiblePerformers.includes(p.rank),
  );

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative hero-gradient py-12 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-6 left-1/3 w-72 h-72 rounded-full opacity-10 blur-3xl"
            style={{
              background: "radial-gradient(circle, #8B5CF6, transparent)",
            }}
          />
          <div
            className="absolute bottom-0 right-1/3 w-56 h-56 rounded-full opacity-10 blur-3xl"
            style={{
              background: "radial-gradient(circle, #00C9A7, transparent)",
            }}
          />
        </div>
        <div className="relative max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-semibold text-primary mb-4">
            <BarChart2 className="w-3.5 h-3.5" />
            Market Intelligence
          </div>
          <h1 className="font-display text-4xl font-extrabold leading-tight mb-3">
            <GradientText>Data-Driven</GradientText>
            <br />
            <span className="text-foreground">Decisions</span>
          </h1>
          <p className="text-muted-foreground text-base max-w-lg mx-auto">
            Real-time analytics on India's startup ecosystem. Track deal flows,
            sector trends, and founder performance across 12,000+ active
            profiles.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-8">
        {/* Key Metrics */}
        <div data-ocid="insights.metrics_section">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-bold text-lg text-foreground flex items-center gap-2">
              <Zap className="w-4 h-4 text-primary" />
              Platform Overview
            </h2>
            <button
              type="button"
              data-ocid="insights.add_report_button"
              className="shrink-0 h-8 px-3 font-semibold text-xs rounded-full border border-teal-400/40 bg-teal-400/10 text-teal-400 hover:bg-teal-400/20 flex items-center gap-1 transition-smooth"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Report
            </button>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.05 }}
            >
              <StatCard
                label="Total Deals"
                value="₹485Cr"
                change="23% this quarter"
                positive={true}
                className="glow-accent"
                icon={<BarChart2 className="w-4 h-4" />}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <StatCard
                label="Active Founders"
                value="12.4K"
                change="8% this month"
                positive={true}
                icon={<Users className="w-4 h-4" />}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
            >
              <StatCard
                label="Avg Match Score"
                value="87%"
                change="3pts improvement"
                positive={true}
                icon={<TrendingUp className="w-4 h-4" />}
              />
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <StatCard
                label="Weekly Connections"
                value="3.2K"
                change="11% this week"
                positive={true}
                icon={<Zap className="w-4 h-4" />}
              />
            </motion.div>
          </div>
        </div>

        {/* Sector Performance */}
        <div data-ocid="insights.sectors_section">
          <GlassCard className="p-6">
            <h2 className="font-display font-bold text-lg text-foreground mb-1 flex items-center gap-2">
              <BarChart2 className="w-4 h-4 text-primary" />
              Sector Performance
            </h2>
            <p className="text-xs text-muted-foreground mb-6">
              Deal flow by sector — last 90 days
            </p>
            <div className="space-y-4">
              {SECTORS.map((sector, i) => (
                <motion.div
                  key={sector.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  data-ocid={`insights.sector.item.${i + 1}`}
                  className="flex items-center gap-3"
                >
                  {/* Label */}
                  <div className="w-24 shrink-0">
                    <span className="text-sm font-semibold text-foreground">
                      {sector.name}
                    </span>
                  </div>

                  {/* Bar */}
                  <div className="flex-1 min-w-0 h-8 bg-white/5 rounded-lg overflow-hidden relative">
                    <motion.div
                      className="absolute inset-y-0 left-0 rounded-lg flex items-center justify-end pr-3"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${(sector.deals / MAX_DEALS) * 100}%`,
                      }}
                      transition={{
                        delay: i * 0.07 + 0.2,
                        duration: 0.6,
                        ease: "easeOut",
                      }}
                      style={{
                        background: `linear-gradient(90deg, ${sector.color}80, ${sector.color})`,
                      }}
                    >
                      <span className="text-[11px] font-bold text-white whitespace-nowrap">
                        {sector.deals} deals
                      </span>
                    </motion.div>
                  </div>

                  {/* Stats */}
                  <div className="shrink-0 w-24 flex items-center justify-end gap-1">
                    <span className="text-sm font-semibold text-foreground">
                      {sector.amount}
                    </span>
                    {sector.trend === "up" ? (
                      <span className="flex items-center gap-0.5 text-emerald-400 text-[11px] font-semibold">
                        <TrendingUp className="w-3 h-3" />
                        {sector.trendPct}
                      </span>
                    ) : (
                      <span className="flex items-center gap-0.5 text-red-400 text-[11px] font-semibold">
                        <TrendingDown className="w-3 h-3" />
                        {sector.trendPct}
                      </span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Trending Topics */}
          <div data-ocid="insights.trending_section">
            <GlassCard className="p-6 h-full">
              <h2 className="font-display font-bold text-lg text-foreground mb-1 flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-primary" />
                Trending Topics
              </h2>
              <p className="text-xs text-muted-foreground mb-5">
                Most discussed this week
              </p>
              <div className="flex flex-wrap gap-2">
                {TRENDING_TOPICS.map((topic, i) => (
                  <motion.button
                    key={topic.tag}
                    type="button"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.05 }}
                    data-ocid={`insights.topic.item.${i + 1}`}
                    className="flex flex-col items-center px-3 py-2 rounded-xl glass-card hover:bg-white/[0.09] transition-smooth cursor-pointer border border-white/10 hover:border-white/20"
                  >
                    <span
                      className="text-sm font-bold"
                      style={{ color: topic.color }}
                    >
                      {topic.tag}
                    </span>
                    <span className="text-[10px] text-muted-foreground">
                      {topic.posts}
                    </span>
                  </motion.button>
                ))}
              </div>
            </GlassCard>
          </div>

          {/* Top Performers Leaderboard */}
          <div data-ocid="insights.leaderboard_section">
            <GlassCard className="p-6 h-full">
              <h2 className="font-display font-bold text-lg text-foreground mb-1 flex items-center gap-2">
                <Crown className="w-4 h-4" style={{ color: "#FFD43B" }} />
                Top Performers
              </h2>
              <p className="text-xs text-muted-foreground mb-5">
                Highest earnings this month
              </p>
              <div className="space-y-3">
                {shownPerformers.length === 0 ? (
                  <p
                    className="text-sm text-muted-foreground text-center py-6"
                    data-ocid="insights.performers.empty_state"
                  >
                    No performers to display.
                  </p>
                ) : (
                  shownPerformers.map((performer, i) => (
                    <motion.div
                      key={performer.rank}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      data-ocid={`insights.performer.item.${i + 1}`}
                      className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-white/5 transition-smooth group"
                    >
                      {/* Rank */}
                      <div className="w-7 h-7 shrink-0 flex items-center justify-center">
                        {performer.rank <= 3 ? (
                          <Crown
                            className="w-5 h-5"
                            style={{ color: rankColors[performer.rank - 1] }}
                            fill={rankColors[performer.rank - 1]}
                          />
                        ) : (
                          <span className="text-sm font-bold text-muted-foreground">
                            #{performer.rank}
                          </span>
                        )}
                      </div>

                      {/* Avatar */}
                      <div
                        className="w-9 h-9 rounded-full shrink-0 flex items-center justify-center text-xs font-bold text-white"
                        style={{
                          background:
                            performer.rank === 1
                              ? "linear-gradient(135deg, #FFD43B, #FFA500)"
                              : "linear-gradient(135deg, #00C9A7, #0099FF)",
                          boxShadow:
                            performer.rank === 1
                              ? "0 0 12px rgba(255, 212, 59, 0.5)"
                              : undefined,
                        }}
                      >
                        {performer.avatar}
                      </div>

                      {/* Info */}
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-foreground truncate">
                          {performer.name}
                        </p>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {performer.company} · {performer.sector}
                        </p>
                      </div>

                      {/* Earnings */}
                      <div className="shrink-0 text-right mr-1">
                        <p
                          className="text-sm font-bold"
                          style={
                            performer.rank === 1
                              ? {
                                  background:
                                    "linear-gradient(135deg, #FFD43B, #FFA500)",
                                  WebkitBackgroundClip: "text",
                                  WebkitTextFillColor: "transparent",
                                  backgroundClip: "text",
                                }
                              : {}
                          }
                        >
                          {performer.rank > 1 ? (
                            <span className="text-foreground">
                              {performer.earnings}
                            </span>
                          ) : (
                            performer.earnings
                          )}
                        </p>
                        <p className="text-[11px] text-emerald-400 font-semibold">
                          {performer.growth}
                        </p>
                      </div>

                      {/* Three-dot menu */}
                      <UserActionMenu
                        userId={String(performer.rank)}
                        userName={performer.name}
                        onBlock={handleBlockPerformer}
                        className="opacity-0 group-hover:opacity-100 transition-smooth"
                      />
                    </motion.div>
                  ))
                )}
              </div>
            </GlassCard>
          </div>
        </div>
      </div>
    </div>
  );
}
