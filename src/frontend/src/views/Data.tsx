import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  BarChart3,
  Briefcase,
  Building2,
  Crown,
  Database,
  DollarSign,
  Globe,
  Lock,
  Shield,
  Star,
  TrendingUp,
  Users,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { GlassCard } from "../components/GlassCard";
import { GradientText } from "../components/GradientText";

// ─── Lock Gate ─────────────────────────────────────────────────────────────────

function LockGate({ onUnlock }: { onUnlock: () => void }) {
  const PREVIEW_TILES = [
    {
      icon: BarChart3,
      label: "Deal Flow Analytics",
      desc: "Live deal volume, velocity, and closure rates",
    },
    {
      icon: Building2,
      label: "Startup Benchmarks",
      desc: "Valuations, equity norms, and stage metrics",
    },
    {
      icon: Globe,
      label: "Market Intelligence",
      desc: "Sector trends, investor activity, and signals",
    },
    {
      icon: DollarSign,
      label: "Fund Metrics",
      desc: "Ticket sizes, portfolio patterns, and AUM data",
    },
    {
      icon: TrendingUp,
      label: "Sector Trends",
      desc: "Most active verticals and emerging spaces",
    },
    {
      icon: Activity,
      label: "Investor Activity",
      desc: "Weekly signals from active investors on platform",
    },
  ];

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl"
        data-ocid="data.lock_gate.card"
      >
        {/* Header panel */}
        <div
          className="rounded-2xl p-8 text-center relative overflow-hidden mb-4"
          style={{
            background:
              "linear-gradient(160deg, oklch(0.14 0.025 250) 0%, oklch(0.11 0.02 260) 100%)",
            border: "1px solid oklch(0.78 0.2 50 / 0.2)",
            boxShadow:
              "0 0 60px oklch(0.78 0.2 50 / 0.08), inset 0 1px 0 oklch(1 0 0 / 0.04)",
          }}
        >
          {/* Decorative grid */}
          <div
            className="absolute inset-0 pointer-events-none opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(oklch(0.78 0.2 50) 1px, transparent 1px), linear-gradient(90deg, oklch(0.78 0.2 50) 1px, transparent 1px)",
              backgroundSize: "32px 32px",
            }}
          />
          <div
            className="absolute -top-20 left-1/2 -translate-x-1/2 w-80 h-40 rounded-full blur-3xl pointer-events-none"
            style={{ background: "oklch(0.78 0.2 50 / 0.06)" }}
          />

          {/* Icon */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
            className="relative z-10 mx-auto mb-5 w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.78 0.2 50 / 0.2), oklch(0.78 0.2 50 / 0.08))",
              border: "1px solid oklch(0.78 0.2 50 / 0.4)",
              boxShadow: "0 0 30px oklch(0.78 0.2 50 / 0.15)",
            }}
          >
            <div className="relative">
              <Database
                className="w-8 h-8"
                style={{ color: "oklch(0.78 0.2 50)" }}
              />
              <Lock
                className="w-4 h-4 absolute -bottom-1 -right-1"
                style={{ color: "oklch(0.78 0.2 50)" }}
              />
            </div>
          </motion.div>

          <h1
            className="font-display text-3xl font-bold mb-2 relative z-10 tracking-tight"
            style={{ color: "oklch(0.96 0.02 60)" }}
          >
            INQXN Data Intelligence
          </h1>
          <p
            className="text-sm leading-relaxed relative z-10 max-w-md mx-auto"
            style={{ color: "oklch(0.65 0.02 250)" }}
          >
            Institutional-grade market data, startup benchmarks, and investment
            signals curated for serious investors and founders
          </p>
        </div>

        {/* Feature preview tiles */}
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          {PREVIEW_TILES.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.06 }}
              className="rounded-xl p-3.5 relative overflow-hidden"
              style={{
                background: "oklch(0.13 0.02 255 / 0.8)",
                border: "1px solid oklch(0.78 0.2 50 / 0.1)",
                filter: "blur(0.2px)",
              }}
            >
              {/* Blur overlay to suggest locked content */}
              <div
                className="absolute inset-0 rounded-xl pointer-events-none"
                style={{ background: "oklch(0.1 0.02 260 / 0.35)" }}
              />
              <Icon
                className="w-4 h-4 mb-2 relative z-10"
                style={{ color: "oklch(0.68 0.15 50)" }}
              />
              <p
                className="text-xs font-semibold mb-0.5 relative z-10"
                style={{ color: "oklch(0.82 0.02 60)" }}
              >
                {label}
              </p>
              <p
                className="text-[10px] leading-relaxed relative z-10"
                style={{ color: "oklch(0.5 0.02 250)" }}
              >
                {desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <div
          className="rounded-2xl p-6 text-center"
          style={{
            background: "oklch(0.14 0.025 250 / 0.8)",
            border: "1px solid oklch(0.78 0.2 50 / 0.2)",
          }}
        >
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="button"
              onClick={() => onUnlock()}
              data-ocid="data.unlock.button"
              className="w-full h-12 text-sm font-bold rounded-xl border-0 tracking-wide"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.78 0.2 50) 0%, oklch(0.68 0.22 55) 100%)",
                color: "oklch(0.12 0.02 50)",
                boxShadow:
                  "0 0 32px oklch(0.78 0.2 50 / 0.4), 0 4px 16px oklch(0.78 0.2 50 / 0.25)",
              }}
            >
              <Shield className="w-4 h-4 mr-2" />
              Unlock Data Intelligence
            </Button>
          </motion.div>
          <p className="text-xs mt-3" style={{ color: "oklch(0.5 0.02 250)" }}>
            Available on Pro, Premium &amp; Prime plans · Prices exclusive of
            GST
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Demo Data ─────────────────────────────────────────────────────────────────

const KPI_CARDS = [
  {
    label: "Total Deals Closed",
    value: "1,284",
    change: "+18.4%",
    up: true,
    icon: Briefcase,
    color: "oklch(0.62 0.22 175)",
  },
  {
    label: "Active Investors on Platform",
    value: "4,720",
    change: "+11.2%",
    up: true,
    icon: Users,
    color: "oklch(0.68 0.2 255)",
  },
  {
    label: "Avg. Pre-Seed Valuation",
    value: "₹3.8 Cr",
    change: "+6.7%",
    up: true,
    icon: TrendingUp,
    color: "oklch(0.78 0.2 50)",
  },
  {
    label: "Funds Raised YTD",
    value: "₹284 Cr",
    change: "+31.4%",
    up: true,
    icon: DollarSign,
    color: "oklch(0.72 0.2 150)",
  },
];

const MARKET_INTEL = [
  {
    sector: "FinTech",
    deals: 184,
    ticket: "3.2",
    stage: "Seed",
    trend: [3, 5, 4, 7, 8, 9, 11],
  },
  {
    sector: "HealthTech",
    deals: 142,
    ticket: "8.4",
    stage: "Series A",
    trend: [4, 4, 6, 5, 8, 10, 12],
  },
  {
    sector: "EdTech",
    deals: 98,
    ticket: "2.1",
    stage: "Pre-Seed",
    trend: [5, 4, 5, 4, 6, 5, 7],
  },
  {
    sector: "SaaS",
    deals: 211,
    ticket: "5.8",
    stage: "Seed",
    trend: [6, 7, 8, 9, 10, 12, 14],
  },
  {
    sector: "D2C",
    deals: 76,
    ticket: "1.8",
    stage: "Pre-Seed",
    trend: [2, 3, 2, 4, 3, 5, 4],
  },
  {
    sector: "AgriTech",
    deals: 54,
    ticket: "4.2",
    stage: "Seed",
    trend: [1, 2, 3, 2, 4, 5, 6],
  },
  {
    sector: "CleanTech",
    deals: 38,
    ticket: "12.6",
    stage: "Series A",
    trend: [1, 1, 2, 3, 4, 4, 6],
  },
  {
    sector: "DeepTech",
    deals: 29,
    ticket: "18.4",
    stage: "Series A",
    trend: [1, 1, 2, 2, 3, 3, 5],
  },
];

const BENCHMARKS = [
  {
    stage: "Pre-Seed",
    valuation: "₹2–5 Cr",
    equityAsk: "10–18%",
    revMultiple: "5–8x",
    successRate: "22%",
  },
  {
    stage: "Seed",
    valuation: "₹8–25 Cr",
    equityAsk: "8–15%",
    revMultiple: "8–15x",
    successRate: "31%",
  },
  {
    stage: "Series A",
    valuation: "₹40–120 Cr",
    equityAsk: "12–20%",
    revMultiple: "12–20x",
    successRate: "18%",
  },
  {
    stage: "Series B",
    valuation: "₹150–400 Cr",
    equityAsk: "10–15%",
    revMultiple: "15–25x",
    successRate: "11%",
  },
  {
    stage: "Series C+",
    valuation: "₹500 Cr+",
    equityAsk: "8–12%",
    revMultiple: "20–35x",
    successRate: "7%",
  },
];

const INVESTOR_SIGNALS = [
  {
    title: "Most Active Sectors",
    icon: TrendingUp,
    color: "oklch(0.62 0.22 175)",
    items: [
      { label: "FinTech", val: "38%" },
      { label: "SaaS", val: "24%" },
      { label: "HealthTech", val: "19%" },
      { label: "D2C", val: "11%" },
      { label: "EdTech", val: "8%" },
    ],
  },
  {
    title: "Investor Archetypes",
    icon: Users,
    color: "oklch(0.68 0.2 255)",
    items: [
      { label: "Angel Investors", val: "42%" },
      { label: "Micro-VC", val: "31%" },
      { label: "Institutional VC", val: "18%" },
      { label: "Family Office", val: "6%" },
      { label: "Corp. VC (CVC)", val: "3%" },
    ],
  },
  {
    title: "Deal Structures",
    icon: Briefcase,
    color: "oklch(0.78 0.2 50)",
    items: [
      { label: "SAFE Note", val: "44%" },
      { label: "Equity Round", val: "33%" },
      { label: "Convertible Note", val: "14%" },
      { label: "Revenue-based", val: "6%" },
      { label: "Debt Financing", val: "3%" },
    ],
  },
];

const TOP_CONNECTORS = [
  { rank: 1, name: "Arjun Mehta", metric: "284 connections", badge: "🥇" },
  { rank: 2, name: "Rohit Joshi", metric: "241 connections", badge: "🥈" },
  { rank: 3, name: "Priya Sharma", metric: "218 connections", badge: "🥉" },
  { rank: 4, name: "Karan Verma", metric: "196 connections", badge: "4" },
  { rank: 5, name: "Ananya Singh", metric: "184 connections", badge: "5" },
];

const TOP_EARNERS = [
  { rank: 1, name: "Vikram Nair", metric: "₹4.2L earned", badge: "🥇" },
  { rank: 2, name: "Deepika Roy", metric: "₹3.8L earned", badge: "🥈" },
  { rank: 3, name: "Saurabh Das", metric: "₹3.1L earned", badge: "🥉" },
  { rank: 4, name: "Neha Gupta", metric: "₹2.7L earned", badge: "4" },
  { rank: 5, name: "Aditya Bose", metric: "₹2.4L earned", badge: "5" },
];

// ─── Sparkline (CSS bars) ─────────────────────────────────────────────────────

function Sparkline({ data, sector }: { data: number[]; sector: string }) {
  const max = Math.max(...data);
  const bars = data.map((v, pos) => ({
    id: `${sector}-${pos}`,
    v,
    isLast: pos === data.length - 1,
  }));
  return (
    <div className="flex items-end gap-0.5 h-6 w-16">
      {bars.map(({ id, v, isLast }) => (
        <div
          key={id}
          className="flex-1 rounded-sm"
          style={{
            height: `${Math.round((v / max) * 100)}%`,
            background: isLast
              ? "oklch(0.62 0.22 175)"
              : "oklch(0.62 0.22 175 / 0.35)",
          }}
        />
      ))}
    </div>
  );
}

// ─── Data Content ─────────────────────────────────────────────────────────────

function DataContent() {
  return (
    <div className="px-4 sm:px-6 py-6 max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-2"
      >
        <Link
          to="/dating"
          data-ocid="data.back.link"
          className="inline-flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors mb-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Back to Dating
        </Link>
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <div className="flex items-center gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.78 0.2 50 / 0.2), oklch(0.68 0.22 55 / 0.15))",
                border: "1px solid oklch(0.78 0.2 50 / 0.3)",
              }}
            >
              <Database
                className="w-5 h-5"
                style={{ color: "oklch(0.78 0.2 50)" }}
              />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight">
                <GradientText>INQXN Data Intelligence</GradientText>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Institutional-grade investment signals &amp; market benchmarks
              </p>
            </div>
          </div>
          <span
            className="text-xs px-2.5 py-1 rounded-full font-semibold"
            style={{
              background: "oklch(0.78 0.2 50 / 0.12)",
              color: "oklch(0.75 0.22 50)",
              border: "1px solid oklch(0.78 0.2 50 / 0.28)",
            }}
          >
            Preview Mode
          </span>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {KPI_CARDS.map((kpi, i) => (
          <motion.div
            key={kpi.label}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
          >
            <GlassCard className="p-4 space-y-2.5">
              <div className="flex items-center justify-between">
                <kpi.icon className="w-4 h-4" style={{ color: kpi.color }} />
                <span
                  className="flex items-center gap-0.5 text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                  style={{
                    background: kpi.up
                      ? "oklch(0.68 0.2 150 / 0.12)"
                      : "oklch(0.6 0.2 20 / 0.12)",
                    color: kpi.up ? "oklch(0.68 0.2 150)" : "oklch(0.6 0.2 20)",
                  }}
                >
                  {kpi.up ? (
                    <ArrowUp className="w-2.5 h-2.5" />
                  ) : (
                    <ArrowDown className="w-2.5 h-2.5" />
                  )}
                  {kpi.change}
                </span>
              </div>
              <p
                className="font-mono text-2xl font-bold leading-none"
                style={{ color: kpi.color }}
              >
                {kpi.value}
              </p>
              <p className="text-xs text-muted-foreground leading-snug">
                {kpi.label}
              </p>
              <p className="text-[10px] text-muted-foreground/50">
                vs last month
              </p>
            </GlassCard>
          </motion.div>
        ))}
      </div>

      {/* Market Intelligence Table */}
      <GlassCard className="p-5">
        <h2 className="font-display font-bold text-base mb-4 flex items-center gap-2">
          <Globe
            className="w-4 h-4"
            style={{ color: "oklch(0.62 0.22 175)" }}
          />
          Market Intelligence
          <span
            className="ml-2 text-[10px] px-2 py-0.5 rounded-full font-medium"
            style={{
              background: "oklch(0.62 0.22 175 / 0.1)",
              color: "oklch(0.62 0.22 175)",
            }}
          >
            Live Data
          </span>
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                {[
                  "Sector",
                  "Active Deals",
                  "Avg. Ticket (₹ Cr)",
                  "Top Stage",
                  "30-Day Trend",
                ].map((h) => (
                  <th
                    key={h}
                    className="pb-3 pr-4 text-left text-[11px] font-semibold text-muted-foreground whitespace-nowrap"
                    style={{
                      borderBottom: "1px solid oklch(0.5 0.01 280 / 0.15)",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {MARKET_INTEL.map((row, i) => (
                <motion.tr
                  key={row.sector}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="hover:bg-white/[0.02] transition-colors"
                  style={{
                    borderBottom: "1px solid oklch(0.5 0.01 280 / 0.08)",
                  }}
                >
                  <td className="py-3 pr-4 font-semibold text-foreground text-xs">
                    {row.sector}
                  </td>
                  <td
                    className="py-3 pr-4 font-mono font-bold text-xs"
                    style={{ color: "oklch(0.62 0.22 175)" }}
                  >
                    {row.deals}
                  </td>
                  <td className="py-3 pr-4 font-mono text-xs text-foreground/80">
                    ₹{row.ticket}
                  </td>
                  <td className="py-3 pr-4 text-xs">
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-medium"
                      style={{
                        background: "oklch(0.68 0.2 255 / 0.1)",
                        color: "oklch(0.68 0.2 255)",
                      }}
                    >
                      {row.stage}
                    </span>
                  </td>
                  <td className="py-3">
                    <Sparkline data={row.trend} sector={row.sector} />
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Benchmarks Table */}
      <GlassCard className="p-5">
        <h2 className="font-display font-bold text-base mb-4 flex items-center gap-2">
          <BarChart3
            className="w-4 h-4"
            style={{ color: "oklch(0.78 0.2 50)" }}
          />
          Startup Benchmarks by Stage
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr>
                {[
                  "Stage",
                  "Avg. Valuation",
                  "Equity Ask",
                  "Rev. Multiple",
                  "Success Rate",
                ].map((h) => (
                  <th
                    key={h}
                    className="pb-3 pr-4 text-left text-[11px] font-semibold text-muted-foreground whitespace-nowrap"
                    style={{
                      borderBottom: "1px solid oklch(0.5 0.01 280 / 0.15)",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {BENCHMARKS.map((row, i) => (
                <motion.tr
                  key={row.stage}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="hover:bg-white/[0.02] transition-colors"
                  style={{
                    borderBottom: "1px solid oklch(0.5 0.01 280 / 0.08)",
                  }}
                >
                  <td className="py-3 pr-4 font-semibold text-foreground text-xs">
                    {row.stage}
                  </td>
                  <td
                    className="py-3 pr-4 font-mono font-bold text-xs"
                    style={{ color: "oklch(0.78 0.2 50)" }}
                  >
                    {row.valuation}
                  </td>
                  <td className="py-3 pr-4 text-xs text-foreground/80 font-mono">
                    {row.equityAsk}
                  </td>
                  <td className="py-3 pr-4 text-xs text-foreground/80 font-mono">
                    {row.revMultiple}
                  </td>
                  <td className="py-3">
                    <span
                      className="px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{
                        background: "oklch(0.68 0.2 150 / 0.1)",
                        color: "oklch(0.68 0.2 150)",
                      }}
                    >
                      {row.successRate}
                    </span>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Investor Activity Signals */}
      <div>
        <h2 className="font-display font-bold text-base mb-3 flex items-center gap-2">
          <Zap className="w-4 h-4" style={{ color: "oklch(0.68 0.2 255)" }} />
          Investor Activity Signals
        </h2>
        <div className="grid lg:grid-cols-3 gap-4">
          {INVESTOR_SIGNALS.map((group, gi) => (
            <motion.div
              key={group.title}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: gi * 0.08 }}
            >
              <GlassCard className="p-4 h-full">
                <div
                  className="flex items-center gap-2 mb-4 pb-3"
                  style={{
                    borderBottom: "1px solid oklch(0.5 0.01 280 / 0.15)",
                  }}
                >
                  <group.icon
                    className="w-4 h-4"
                    style={{ color: group.color }}
                  />
                  <h3 className="font-semibold text-xs text-foreground uppercase tracking-wider">
                    {group.title}
                  </h3>
                </div>
                <div className="space-y-2.5">
                  {group.items.map(({ label, val }, ii) => (
                    <div key={label} className="flex items-center gap-2">
                      <span
                        className="w-4 h-4 rounded flex items-center justify-center text-[9px] font-bold shrink-0"
                        style={{
                          background: `${group.color} / 0.12`,
                          color: group.color,
                        }}
                      >
                        {ii + 1}
                      </span>
                      <span className="text-xs text-foreground/80 flex-1">
                        {label}
                      </span>
                      <span
                        className="font-mono text-xs font-bold"
                        style={{ color: group.color }}
                      >
                        {val}
                      </span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Platform Leaderboard Snapshot */}
      <GlassCard className="p-5">
        <h2 className="font-display font-bold text-base mb-4 flex items-center gap-2">
          <Crown className="w-4 h-4" style={{ color: "oklch(0.78 0.2 50)" }} />
          Platform Leaderboard Snapshot
        </h2>
        <div className="grid sm:grid-cols-2 gap-4">
          {[
            {
              title: "Top Connectors",
              data: TOP_CONNECTORS,
              color: "oklch(0.62 0.22 175)",
            },
            {
              title: "Top Earners",
              data: TOP_EARNERS,
              color: "oklch(0.78 0.2 50)",
            },
          ].map(({ title, data, color }) => (
            <div key={title}>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2.5">
                {title}
              </p>
              <div className="space-y-1.5">
                {data.map((entry, i) => (
                  <motion.div
                    key={entry.name}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.06 }}
                    className="flex items-center gap-2.5 px-3 py-2 rounded-lg"
                    style={{
                      background: i === 0 ? `${color} / 0.06` : "transparent",
                      border: `1px solid ${i === 0 ? `${color} / 0.15` : "oklch(0.5 0.01 280 / 0.1)"}`,
                    }}
                  >
                    <span className="text-base w-5 text-center">
                      {entry.rank <= 3 ? (
                        entry.badge
                      ) : (
                        <span className="text-xs font-bold text-muted-foreground">
                          {entry.rank}
                        </span>
                      )}
                    </span>
                    <span className="text-xs font-semibold text-foreground flex-1">
                      {entry.name}
                    </span>
                    <span
                      className="font-mono text-xs font-bold"
                      style={{ color }}
                    >
                      {entry.metric}
                    </span>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DataPage() {
  const [unlocked, setUnlocked] = useState(false);

  if (!unlocked) {
    return <LockGate onUnlock={() => setUnlocked(true)} />;
  }

  return <DataContent />;
}
