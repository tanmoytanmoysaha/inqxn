import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  AlertCircle,
  ArrowUpRight,
  BarChart3,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Info,
  Lightbulb,
  Star,
  TrendingUp,
  Trophy,
  Users,
  XCircle,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import {
  PolarAngleAxis,
  PolarGrid,
  Radar,
  RadarChart,
  ResponsiveContainer,
} from "recharts";
import { toast } from "sonner";
import { useAllStartupRatings, useRateStartup } from "../hooks/useBackend";
import type { StartupRatingSummary } from "../types";

// ── Exchange listings for "Rate this Startup" mode ─────────────────────────────
const EXCHANGE_LISTINGS = [
  { id: "1", name: "PayFlow", sector: "FinTech", valuation: "₹320Cr" },
  { id: "2", name: "HealthStack", sector: "HealthTech", valuation: "₹85Cr" },
  { id: "3", name: "EduLeap", sector: "EdTech", valuation: "₹45Cr" },
  { id: "4", name: "GreenDrive", sector: "CleanTech", valuation: "₹180Cr" },
  { id: "5", name: "AgriLink", sector: "AgriTech", valuation: "₹38Cr" },
  { id: "6", name: "SpaceX India", sector: "DeepTech", valuation: "₹550Cr" },
  { id: "7", name: "Meshwork Labs", sector: "B2B SaaS", valuation: "₹72Cr" },
];

// ── Valuation Calculation Logic ────────────────────────────────────────────────

type IndustryKey =
  | "SaaS"
  | "Fintech"
  | "Healthcare"
  | "Consumer"
  | "Marketplace"
  | "AI/ML"
  | "Other";
type StageKey =
  | "Pre-revenue"
  | "Early Revenue"
  | "Growing"
  | "Scaling"
  | "Mature";

const BASE_MULTIPLES: Record<IndustryKey, number> = {
  SaaS: 8,
  "AI/ML": 12,
  Fintech: 7,
  Healthcare: 6,
  Consumer: 4,
  Marketplace: 5,
  Other: 4,
};

const STAGE_MULTIPLIERS: Record<StageKey, number> = {
  "Pre-revenue": 0.3,
  "Early Revenue": 0.8,
  Growing: 1.2,
  Scaling: 1.8,
  Mature: 2.5,
};

const STAGE_REVENUE_HINTS: Record<StageKey, string> = {
  "Pre-revenue": "No revenue yet — idea / prototype stage",
  "Early Revenue": "< ₹4Cr ARR (< $500K)",
  Growing: "₹4Cr – ₹16Cr ARR ($500K–$2M)",
  Scaling: "₹16Cr – ₹80Cr ARR ($2M–$10M)",
  Mature: "> ₹80Cr ARR (> $10M)",
};

const STAGE_EXAMPLE_DATA: Record<
  StageKey,
  { revenue: string; growth: string; margin: string; industry: IndustryKey }
> = {
  "Pre-revenue": { revenue: "", growth: "0", margin: "0", industry: "SaaS" },
  "Early Revenue": {
    revenue: "2",
    growth: "150",
    margin: "65",
    industry: "SaaS",
  },
  Growing: { revenue: "8", growth: "120", margin: "72", industry: "AI/ML" },
  Scaling: { revenue: "35", growth: "80", margin: "70", industry: "Fintech" },
  Mature: {
    revenue: "120",
    growth: "40",
    margin: "68",
    industry: "Healthcare",
  },
};

function calcValuation(
  revenueStr: string,
  growthStr: string,
  marginStr: string,
  industry: IndustryKey | "",
  stage: StageKey | "",
) {
  const rev = Number.parseFloat(revenueStr) || 0;
  const growthRate = Number.parseFloat(growthStr) || 0;
  const margin = Number.parseFloat(marginStr) || 0;
  if (!industry || !stage || rev <= 0) return null;

  const baseMultiple = BASE_MULTIPLES[industry as IndustryKey];
  const stageMult = STAGE_MULTIPLIERS[stage as StageKey];
  const growthFactor = (growthRate / 100) * 0.5 + 1.0;
  const marginAdj = 1 + Math.max(-0.2, Math.min(0.3, (margin - 60) / 100));

  // Revenue in ₹ Crores, output in ₹ Crores
  const mid = rev * baseMultiple * stageMult * growthFactor * marginAdj;
  const low = mid * 0.7;
  const high = mid * 1.4;

  const impliedMultiple = mid / rev;
  const health =
    growthRate >= 100 && margin >= 60
      ? "green"
      : growthRate >= 40 || margin >= 45
        ? "yellow"
        : "red";

  return { low, mid, high, impliedMultiple, health };
}

function formatCr(n: number): string {
  if (n >= 1000) return `₹${(n / 1000).toFixed(1)}K Cr`;
  if (n >= 100) return `₹${n.toFixed(0)} Cr`;
  return `₹${n.toFixed(1)} Cr`;
}

// ── ValuationCalculator Component ──────────────────────────────────────────────

function ValuationCalculator() {
  const [stage, setStage] = useState<StageKey | "">("");
  const [revenue, setRevenue] = useState("");
  const [growth, setGrowth] = useState("");
  const [margin, setMargin] = useState("");
  const [industry, setIndustry] = useState<IndustryKey | "">("");
  const [showMethodology, setShowMethodology] = useState(false);
  const [calculated, setCalculated] = useState(false);

  const handleStageChange = (s: StageKey) => {
    setStage(s);
    const example = STAGE_EXAMPLE_DATA[s];
    setRevenue(example.revenue);
    setGrowth(example.growth);
    setMargin(example.margin);
    setIndustry(example.industry);
    setCalculated(false);
  };

  const result = calculated
    ? calcValuation(revenue, growth, margin, industry, stage)
    : null;

  const canCalculate =
    stage !== "" &&
    (stage === "Pre-revenue" || Number.parseFloat(revenue) > 0) &&
    industry !== "";

  return (
    <div
      data-ocid="startup_tools.valuation_section"
      className="flex flex-col gap-0"
    >
      {/* Header */}
      <div
        className="px-6 py-5 border-b border-border/40 rounded-t-2xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,201,167,0.10) 0%, rgba(59,130,246,0.07) 100%)",
        }}
      >
        <div className="flex items-center gap-2 mb-1">
          <div className="p-1.5 rounded-lg bg-primary/15">
            <Calculator className="w-4 h-4 text-primary" />
          </div>
          <h2 className="text-base font-bold text-foreground">
            Valuation Calculator
          </h2>
        </div>
        <p className="text-xs text-muted-foreground">
          Revenue-multiple model with stage & industry adjustments
        </p>
      </div>

      {/* Form */}
      <div
        className="p-5 space-y-4 rounded-b-2xl border border-border/40 border-t-0"
        style={{ background: "rgba(255,255,255,0.02)" }}
      >
        {/* Stage */}
        <div>
          <Label className="text-xs text-muted-foreground mb-2 block">
            Stage *
          </Label>
          <div className="grid grid-cols-1 gap-1.5">
            {(Object.keys(STAGE_MULTIPLIERS) as StageKey[]).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => handleStageChange(s)}
                data-ocid={`startup_tools.valuation.stage.${s.toLowerCase().replace(/\s+/g, "_")}`}
                className={`flex items-start gap-3 px-3 py-2.5 rounded-lg border text-left transition-all ${
                  stage === s
                    ? "border-primary/50 bg-primary/8"
                    : "border-border/40 hover:border-border/70"
                }`}
              >
                <div
                  className={`w-2 h-2 rounded-full mt-1 shrink-0 ${
                    stage === s ? "bg-primary" : "bg-muted-foreground/40"
                  }`}
                />
                <div>
                  <span
                    className={`text-xs font-semibold ${
                      stage === s ? "text-primary" : "text-foreground"
                    }`}
                  >
                    {s}
                  </span>
                  <p className="text-[10px] text-muted-foreground leading-tight mt-0.5">
                    {STAGE_REVENUE_HINTS[s]}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Revenue + Growth */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block">
              Annual Revenue (₹ Cr)
            </Label>
            <Input
              type="number"
              placeholder="e.g. 8"
              value={revenue}
              onChange={(e) => {
                setRevenue(e.target.value);
                setCalculated(false);
              }}
              data-ocid="startup_tools.valuation.revenue_input"
              className="bg-card border-border/50 text-sm"
              disabled={stage === "Pre-revenue"}
            />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block">
              Growth Rate (% YoY)
            </Label>
            <Input
              type="number"
              placeholder="e.g. 120"
              value={growth}
              onChange={(e) => {
                setGrowth(e.target.value);
                setCalculated(false);
              }}
              data-ocid="startup_tools.valuation.growth_input"
              className="bg-card border-border/50 text-sm"
            />
          </div>
        </div>

        {/* Margin + Industry */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block">
              Gross Margin (%)
            </Label>
            <Input
              type="number"
              placeholder="e.g. 70"
              value={margin}
              onChange={(e) => {
                setMargin(e.target.value);
                setCalculated(false);
              }}
              data-ocid="startup_tools.valuation.margin_input"
              className="bg-card border-border/50 text-sm"
            />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block">
              Industry *
            </Label>
            <div className="relative">
              <select
                value={industry}
                onChange={(e) => {
                  setIndustry(e.target.value as IndustryKey);
                  setCalculated(false);
                }}
                data-ocid="startup_tools.valuation.industry_select"
                className="w-full rounded-lg border border-border/50 bg-card text-foreground text-sm px-3 py-2 focus:outline-none focus:border-primary/50 appearance-none"
              >
                <option value="" disabled>
                  Select
                </option>
                {(Object.keys(BASE_MULTIPLES) as IndustryKey[]).map((ind) => (
                  <option key={ind} value={ind}>
                    {ind} ({BASE_MULTIPLES[ind]}x)
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>

        <Button
          type="button"
          disabled={!canCalculate}
          onClick={() => setCalculated(true)}
          data-ocid="startup_tools.valuation.calculate_button"
          className="w-full font-semibold text-white"
          style={{ background: "linear-gradient(135deg, #00C9A7, #3B82F6)" }}
        >
          <Calculator className="w-4 h-4 mr-2" />
          Calculate Valuation
        </Button>

        {/* Result */}
        <AnimatePresence>
          {result ? (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
              data-ocid="startup_tools.valuation.result"
            >
              <ValuationResult
                result={result}
                industry={industry as IndustryKey}
                stage={stage as StageKey}
              />
              <button
                type="button"
                onClick={() => setShowMethodology(!showMethodology)}
                className="mt-3 flex items-center gap-1 text-xs text-primary/70 hover:text-primary transition-colors"
                data-ocid="startup_tools.valuation.methodology_toggle"
              >
                <Info className="w-3 h-3" />
                {showMethodology ? "Hide" : "View"} Methodology
              </button>
              {showMethodology && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  className="mt-2 rounded-lg border border-border/30 p-3 text-xs text-muted-foreground space-y-1"
                  style={{ background: "rgba(255,255,255,0.02)" }}
                >
                  <p className="font-semibold text-foreground mb-1.5">
                    Calculation Methodology
                  </p>
                  <p>
                    Mid = Revenue × Base Multiple × Stage Mult × Growth Factor ×
                    Margin Adj
                  </p>
                  <p>
                    Base Multiple ({industry}):{" "}
                    <strong className="text-foreground">
                      {BASE_MULTIPLES[industry as IndustryKey]}x
                    </strong>
                  </p>
                  <p>
                    Stage Multiplier ({stage}):{" "}
                    <strong className="text-foreground">
                      {STAGE_MULTIPLIERS[stage as StageKey]}x
                    </strong>
                  </p>
                  <p>
                    Growth Factor:{" "}
                    <strong className="text-foreground">
                      {((Number.parseFloat(growth) / 100) * 0.5 + 1.0).toFixed(
                        2,
                      )}
                      x
                    </strong>
                  </p>
                  <p>
                    Conservative = Mid × 0.7 &nbsp;|&nbsp; Optimistic = Mid ×
                    1.4
                  </p>
                </motion.div>
              )}
            </motion.div>
          ) : !canCalculate ? null : (
            <div
              className="rounded-xl border border-border/30 p-4 text-center"
              data-ocid="startup_tools.valuation.empty_state"
            >
              <Calculator className="w-7 h-7 text-muted-foreground/40 mx-auto mb-2" />
              <p className="text-xs text-muted-foreground">
                Fill in the fields above and click Calculate
              </p>
            </div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function ValuationResult({
  result,
  industry,
  stage,
}: {
  result: NonNullable<ReturnType<typeof calcValuation>>;
  industry: IndustryKey;
  stage: StageKey;
}) {
  const healthConfig = {
    green: {
      icon: CheckCircle2,
      label: "Strong Metrics",
      color: "#00C9A7",
      bg: "rgba(0,201,167,0.10)",
    },
    yellow: {
      icon: AlertCircle,
      label: "Moderate Metrics",
      color: "#F59E0B",
      bg: "rgba(245,158,11,0.10)",
    },
    red: {
      icon: XCircle,
      label: "Needs Improvement",
      color: "#EF4444",
      bg: "rgba(239,68,68,0.10)",
    },
  };
  const hc = healthConfig[result.health];
  const HealthIcon = hc.icon;

  return (
    <div
      className="rounded-xl border p-4 space-y-3"
      style={{
        borderColor: `${hc.color}30`,
        background:
          "linear-gradient(135deg, rgba(0,201,167,0.05), rgba(59,130,246,0.04))",
      }}
    >
      <div className="flex items-center justify-between">
        <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
          Estimated Valuation Range
        </p>
        <div
          className="flex items-center gap-1 px-2 py-1 rounded-full text-[10px] font-semibold"
          style={{ background: hc.bg, color: hc.color }}
        >
          <HealthIcon className="w-3 h-3" />
          {hc.label}
        </div>
      </div>

      {/* Range visualization */}
      <div>
        <div className="flex items-end gap-2 mb-2">
          <p className="text-2xl font-bold text-foreground">
            {formatCr(result.mid)}
          </p>
          <p className="text-xs text-muted-foreground pb-0.5">mid estimate</p>
        </div>
        <div className="relative h-3 rounded-full overflow-hidden bg-muted/30">
          <div
            className="h-full rounded-full"
            style={{
              background:
                "linear-gradient(90deg, #F59E0B 0%, #00C9A7 50%, #3B82F6 100%)",
            }}
          />
          {/* Marker at mid point */}
          <div
            className="absolute top-0 bottom-0 w-0.5 bg-white/70 rounded-full"
            style={{ left: "50%" }}
          />
        </div>
        <div className="flex justify-between text-[10px] mt-1.5 font-medium">
          <span style={{ color: "#F59E0B" }}>
            {formatCr(result.low)} (conservative)
          </span>
          <span style={{ color: "#3B82F6" }}>
            {formatCr(result.high)} (optimistic)
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-1 border-t border-border/20">
        <div>
          <p className="text-[10px] text-muted-foreground">
            Implied Revenue Multiple
          </p>
          <p className="text-sm font-bold text-foreground">
            {result.impliedMultiple.toFixed(1)}x
          </p>
        </div>
        <div>
          <p className="text-[10px] text-muted-foreground">
            Benchmark ({industry})
          </p>
          <p className="text-sm font-bold text-foreground">
            {BASE_MULTIPLES[industry]}x base
          </p>
        </div>
        <div>
          <p className="text-[10px] text-muted-foreground">Stage</p>
          <p className="text-sm font-bold text-foreground">{stage}</p>
        </div>
        <div>
          <p className="text-[10px] text-muted-foreground">Stage Adj.</p>
          <p className="text-sm font-bold text-foreground">
            {STAGE_MULTIPLIERS[stage]}x
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Scorecard Constants ────────────────────────────────────────────────────────

const SCORE_DIMS = [
  {
    key: "traction" as const,
    label: "Traction",
    weight: 0.35,
    weightLabel: "35%",
    desc: "PMF, MRR growth, retention",
    descriptors: [
      "Weak PMF",
      "Early signals",
      "Growing",
      "Strong PMF, 5k+ MRR",
      "Market leader",
    ],
  },
  {
    key: "team" as const,
    label: "Team",
    weight: 0.25,
    weightLabel: "25%",
    desc: "Founder experience, skill mix",
    descriptors: [
      "No domain exp",
      "1st-time founders",
      "Some domain exp",
      "Serial founders",
      "Dream team",
    ],
  },
  {
    key: "market" as const,
    label: "Market Opportunity",
    weight: 0.15,
    weightLabel: "15%",
    desc: "TAM/SAM/SOM, timing",
    descriptors: [
      "Niche only",
      "Limited scale",
      "Good market",
      "Large TAM",
      "Massive TAM",
    ],
  },
  {
    key: "product" as const,
    label: "Product Fit",
    weight: 0.15,
    weightLabel: "15%",
    desc: "Differentiation, tech moat",
    descriptors: [
      "Me-too product",
      "Minor diff.",
      "Clear diff.",
      "Strong moat",
      "Defensible IP",
    ],
  },
  {
    key: "funding" as const,
    label: "Funding Readiness",
    weight: 0.1,
    weightLabel: "10%",
    desc: "Metrics, pitch, stage fit",
    descriptors: [
      "Not ready",
      "Partial readiness",
      "Has traction",
      "Strong metrics",
      "Investor-ready",
    ],
  },
];

function getScoreColor(score: number): string {
  if (score >= 8) return "#00C9A7";
  if (score >= 6) return "#3B82F6";
  if (score >= 4) return "#F59E0B";
  return "#EF4444";
}

function getScoreLabel(score: number): { label: string; badge: string } {
  if (score >= 8)
    return { label: "Investor-Ready", badge: "🚀 High Potential" };
  if (score >= 6) return { label: "Promising", badge: "📈 On Track" };
  if (score >= 4) return { label: "Early Stage", badge: "🌱 Needs Work" };
  return { label: "Pre-MVP", badge: "🔧 Foundational" };
}

// ── RatingSliderRow ─────────────────────────────────────────────────────────────

function RatingSliderRow({
  dim,
  value,
  onChange,
}: {
  dim: (typeof SCORE_DIMS)[number];
  value: number;
  onChange: (v: number) => void;
}) {
  const color = getScoreColor(value);
  const pct = ((value - 1) / 9) * 100;
  const descIdx = Math.min(4, Math.floor((value - 1) / 2));

  return (
    <div
      className="space-y-2"
      data-ocid={`startup_tools.scorecard.${dim.key}_slider`}
    >
      <div className="flex items-center justify-between">
        <div>
          <span className="text-sm font-semibold text-foreground">
            {dim.label}
          </span>
          <span className="ml-1 text-[10px] font-medium px-1.5 py-0.5 rounded-full bg-muted/60 text-muted-foreground">
            {dim.weightLabel}
          </span>
          <span className="ml-2 text-xs text-muted-foreground hidden sm:inline">
            {dim.desc}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-muted-foreground">
            {dim.descriptors[descIdx]}
          </span>
          <span
            className="text-base font-bold min-w-[2.5rem] text-right"
            style={{ color }}
          >
            {value.toFixed(1)}
          </span>
        </div>
      </div>
      <input
        type="range"
        min="1"
        max="10"
        step="0.5"
        value={value}
        onChange={(e) => onChange(Number.parseFloat(e.target.value))}
        className="w-full h-2 rounded-full cursor-pointer appearance-none"
        style={{
          background: `linear-gradient(to right, ${color} 0%, ${color} ${pct}%, rgba(255,255,255,0.1) ${pct}%)`,
          accentColor: color,
        }}
      />
      <div className="flex justify-between text-[9px] text-muted-foreground">
        <span>1 — Weak</span>
        <span>5 — Average</span>
        <span>10 — Exceptional</span>
      </div>
    </div>
  );
}

// ── Circular Score Badge ────────────────────────────────────────────────────────

function ScoreBadge({ score }: { score: number }) {
  const color = getScoreColor(score);
  const { label, badge } = getScoreLabel(score);
  const radius = 40;
  const circ = 2 * Math.PI * radius;
  const dash = (score / 10) * circ;

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative w-24 h-24">
        <svg viewBox="0 0 100 100" className="w-24 h-24 -rotate-90">
          <title>Score gauge</title>
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.08)"
            strokeWidth="8"
          />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={color}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={`${dash} ${circ}`}
            style={{ filter: `drop-shadow(0 0 6px ${color}60)` }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black" style={{ color }}>
            {score.toFixed(1)}
          </span>
          <span className="text-[9px] text-muted-foreground font-medium">
            / 10
          </span>
        </div>
      </div>
      <div className="text-center">
        <p className="text-sm font-bold text-foreground">{label}</p>
        <p className="text-[10px] text-muted-foreground">{badge}</p>
      </div>
    </div>
  );
}

// ── Recharts RadarViz ───────────────────────────────────────────────────────────

function ScorecardRadar({ scores }: { scores: Record<string, number> }) {
  const data = SCORE_DIMS.map((d) => ({
    subject: d.label.split(" ")[0],
    value: scores[d.key],
    fullMark: 10,
  }));

  return (
    <ResponsiveContainer width="100%" height={180}>
      <RadarChart
        data={data}
        margin={{ top: 4, right: 20, bottom: 4, left: 20 }}
      >
        <PolarGrid stroke="rgba(255,255,255,0.08)" />
        <PolarAngleAxis
          dataKey="subject"
          tick={{
            fontSize: 10,
            fill: "rgba(255,255,255,0.5)",
            fontFamily: "inherit",
          }}
        />
        <Radar
          name="Score"
          dataKey="value"
          stroke="#00C9A7"
          fill="#00C9A7"
          fillOpacity={0.2}
          strokeWidth={2}
          dot={{ r: 3, fill: "#00C9A7" }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}

// ── Strength / Weakness Summary ─────────────────────────────────────────────────

function ScoreSummary({ scores }: { scores: Record<string, number> }) {
  const sorted = SCORE_DIMS.map((d) => ({ ...d, value: scores[d.key] })).sort(
    (a, b) => b.value - a.value,
  );
  const strengths = sorted.slice(0, 2);
  const weaknesses = sorted.slice(-2).reverse();

  return (
    <div className="grid grid-cols-2 gap-3">
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-green-400 mb-2">
          ✅ Strengths
        </p>
        {strengths.map((d) => (
          <div key={d.key} className="flex items-center gap-2 mb-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-400 shrink-0" />
            <span className="text-xs text-foreground font-medium">
              {d.label}
            </span>
            <span
              className="text-xs font-bold ml-auto"
              style={{ color: getScoreColor(d.value) }}
            >
              {d.value.toFixed(1)}
            </span>
          </div>
        ))}
      </div>
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-red-400 mb-2">
          ⚠️ Improve
        </p>
        {weaknesses.map((d) => (
          <div key={d.key} className="flex items-center gap-2 mb-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
            <span className="text-xs text-foreground font-medium">
              {d.label}
            </span>
            <span
              className="text-xs font-bold ml-auto"
              style={{ color: getScoreColor(d.value) }}
            >
              {d.value.toFixed(1)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Community Rating Mock Data ─────────────────────────────────────────────

interface CommunityReview {
  id: string;
  reviewerName: string;
  reviewerRole: string;
  initials: string;
  avatarColor: string;
  starRating: number; // 1-5
  date: string;
  review: string;
}

const MOCK_COMMUNITY_REVIEWS: CommunityReview[] = [
  {
    id: "r1",
    reviewerName: "Arjun Mehta",
    reviewerRole: "Angel Investor · Mumbai",
    initials: "AM",
    avatarColor: "#00C9A7",
    starRating: 5,
    date: "Apr 18, 2026",
    review:
      "Exceptional founding team with deep domain expertise. The traction metrics speak for themselves — 3x YoY growth and a 78% gross margin in a competitive fintech space. Investor-ready deck and a clear path to Series B.",
  },
  {
    id: "r2",
    reviewerName: "Priya Sharma",
    reviewerRole: "VC Associate · Peak XV Partners",
    initials: "PS",
    avatarColor: "#3B82F6",
    starRating: 4,
    date: "Apr 12, 2026",
    review:
      "Strong product-market fit with real enterprise contracts. Market opportunity is massive but competitive. The team needs to sharpen their defensibility narrative. Overall a very promising early-stage bet.",
  },
  {
    id: "r3",
    reviewerName: "Vikram Nair",
    reviewerRole: "Founder · TechBridge Labs",
    initials: "VN",
    avatarColor: "#8B5CF6",
    starRating: 4,
    date: "Apr 5, 2026",
    review:
      "Solid execution on a real problem. Revenue model is elegant — low CAC and high LTV. The regulatory moat in the B2B segment is underappreciated by most investors. I'm watching this one closely.",
  },
  {
    id: "r4",
    reviewerName: "Sneha Bose",
    reviewerRole: "Startup Analyst · Inc42",
    initials: "SB",
    avatarColor: "#F59E0B",
    starRating: 5,
    date: "Mar 29, 2026",
    review:
      "One of the most investor-ready startups I've reviewed this quarter. Product roadmap is clearly aligned with enterprise pain points. The founding team's prior exit adds major credibility.",
  },
  {
    id: "r5",
    reviewerName: "Rahul Desai",
    reviewerRole: "CFO · BlueStone Capital",
    initials: "RD",
    avatarColor: "#EC4899",
    starRating: 3,
    date: "Mar 22, 2026",
    review:
      "Good fundamentals but the burn rate needs attention. Unit economics are improving quarter-on-quarter. I'd want to see one more quarter of data before committing. Promising but not quite there yet.",
  },
];

// ── StarDisplay Helper ──────────────────────────────────────────────────────

function StarDisplay({
  rating,
  size = "sm",
}: {
  rating: number;
  size?: "sm" | "md" | "lg";
}) {
  const sizeClass =
    size === "lg" ? "w-5 h-5" : size === "md" ? "w-4 h-4" : "w-3.5 h-3.5";
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((s) => (
        <Star
          key={s}
          className={`${sizeClass} ${s <= rating ? "fill-amber-400 text-amber-400" : "text-muted-foreground/30"}`}
        />
      ))}
    </div>
  );
}

// ── CommunityRatingSection ──────────────────────────────────────────────────

function CommunityRatingSection({
  summaries: _summaries,
}: {
  summaries: import("../types").StartupRatingSummary[];
}) {
  const reviews = MOCK_COMMUNITY_REVIEWS;
  const totalReviews = reviews.length;
  const avgStar =
    reviews.reduce((sum, r) => sum + r.starRating, 0) / totalReviews;
  const avgRounded = Math.round(avgStar * 10) / 10;

  // Distribution per star
  const dist = [5, 4, 3, 2, 1].map((star) => {
    const count = reviews.filter((r) => r.starRating === star).length;
    return { star, count, pct: Math.round((count / totalReviews) * 100) };
  });

  return (
    <div
      className="mt-8 rounded-2xl overflow-hidden border border-border/40"
      data-ocid="startup_tools.community_ratings"
      style={{ background: "rgba(255,255,255,0.01)" }}
    >
      {/* Section Header */}
      <div
        className="px-6 py-5 flex items-center gap-3 border-b border-border/30"
        style={{
          background:
            "linear-gradient(135deg, rgba(245,158,11,0.10) 0%, rgba(0,201,167,0.08) 60%, rgba(59,130,246,0.06) 100%)",
        }}
      >
        <div
          className="p-2 rounded-xl shrink-0"
          style={{ background: "rgba(245,158,11,0.18)" }}
        >
          <Trophy className="w-4 h-4 text-amber-400" />
        </div>
        <div className="flex-1 min-w-0">
          <h3
            className="text-base font-black tracking-tight"
            style={{
              background: "linear-gradient(90deg, #F59E0B, #00C9A7)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Community Ratings
          </h3>
          <p className="text-xs text-muted-foreground mt-0.5">
            Aggregated investor and founder reviews
          </p>
        </div>
        <div
          className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border shrink-0"
          style={{
            background: "rgba(245,158,11,0.10)",
            borderColor: "rgba(245,158,11,0.25)",
            color: "#F59E0B",
          }}
        >
          <Star className="w-3 h-3 fill-amber-400" />
          Verified Reviews
        </div>
      </div>

      <div className="p-6 space-y-6">
        {totalReviews === 0 ? (
          /* Empty State */
          <div
            className="rounded-xl border border-dashed border-border/40 p-10 text-center"
            data-ocid="startup_tools.community_ratings.empty_state"
          >
            <div
              className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-4"
              style={{ background: "rgba(245,158,11,0.10)" }}
            >
              <Star className="w-7 h-7 text-amber-400/50" />
            </div>
            <h4 className="text-sm font-bold text-foreground mb-1">
              No community ratings yet
            </h4>
            <p className="text-xs text-muted-foreground mb-4">
              Be the first to rate this startup and share your investment thesis
              with the INQXN community.
            </p>
            <button
              type="button"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-bold text-white transition-all hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, #F59E0B, #00C9A7)",
                boxShadow: "0 4px 16px rgba(245,158,11,0.25)",
              }}
            >
              <Star className="w-3.5 h-3.5" />
              Be the first to rate
            </button>
          </div>
        ) : (
          <>
            {/* Summary Stats Bar */}
            <div
              className="rounded-xl border border-border/30 p-5"
              style={{
                background:
                  "linear-gradient(135deg, rgba(245,158,11,0.05), rgba(0,201,167,0.04))",
              }}
              data-ocid="startup_tools.community_ratings.summary"
            >
              <div className="flex items-start gap-6">
                {/* Big average */}
                <div className="text-center shrink-0">
                  <div
                    className="text-5xl font-black leading-none mb-1"
                    style={{ color: "#F59E0B" }}
                  >
                    {avgRounded.toFixed(1)}
                  </div>
                  <StarDisplay rating={Math.round(avgRounded)} size="md" />
                  <p className="text-xs text-muted-foreground mt-1.5">
                    {totalReviews} review{totalReviews !== 1 ? "s" : ""}
                  </p>
                </div>

                {/* Divider */}
                <div
                  className="w-px self-stretch shrink-0"
                  style={{ background: "rgba(255,255,255,0.07)" }}
                />

                {/* Breakdown bars */}
                <div className="flex-1 min-w-0 space-y-1.5">
                  {dist.map(({ star, count, pct }) => (
                    <div key={star} className="flex items-center gap-2.5">
                      <span className="text-xs font-semibold text-muted-foreground w-4 text-right shrink-0">
                        {star}
                      </span>
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400 shrink-0" />
                      <div className="flex-1 h-2 rounded-full overflow-hidden bg-muted/30">
                        <div
                          className="h-full rounded-full transition-all duration-700"
                          style={{
                            width: `${pct}%`,
                            background:
                              star >= 4
                                ? "linear-gradient(90deg, #F59E0B, #00C9A7)"
                                : star === 3
                                  ? "#3B82F6"
                                  : "#EF4444",
                          }}
                        />
                      </div>
                      <span className="text-[10px] text-muted-foreground w-12 shrink-0">
                        {count} ({pct}%)
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Individual Review Cards */}
            <div className="space-y-4">
              {reviews.map((review, idx) => (
                <motion.div
                  key={review.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.35, delay: idx * 0.07 }}
                  className="rounded-xl border border-border/30 p-4 transition-all hover:border-border/50"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(255,255,255,0.03), rgba(255,255,255,0.01))",
                    backdropFilter: "blur(8px)",
                  }}
                  data-ocid={`startup_tools.community_ratings.review.${idx + 1}`}
                >
                  <div className="flex items-start gap-3">
                    {/* Avatar */}
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${review.avatarColor}cc, ${review.avatarColor}55)`,
                        border: `1.5px solid ${review.avatarColor}40`,
                        boxShadow: `0 0 10px ${review.avatarColor}25`,
                      }}
                    >
                      {review.initials}
                    </div>

                    {/* Meta */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-sm font-bold text-foreground truncate">
                          {review.reviewerName}
                        </span>
                        <span className="text-[10px] text-muted-foreground shrink-0">
                          {review.date}
                        </span>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">
                        {review.reviewerRole}
                      </p>
                      <StarDisplay rating={review.starRating} size="sm" />
                      <p className="text-xs text-foreground/80 leading-relaxed mt-2.5">
                        {review.review}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Aggregate Startup Rankings — always shown in Rating tab */}
            <AggregateStartupRankings />
          </>
        )}
      </div>
    </div>
  );
}

// ── Aggregate Rankings Mock Data ──────────────────────────────────────────────

interface AggregateRankEntry {
  rank: number;
  startupId: string;
  name: string;
  sector: string;
  stage: string;
  compositeScore: number; // out of 100
  dimensions: {
    team: number;
    product: number;
    market: number;
    traction: number;
    vision: number;
  };
  totalReviews: number;
  trend: { direction: "up" | "down" | "flat"; pct: number };
}

const AGGREGATE_RANKINGS: AggregateRankEntry[] = [
  {
    rank: 1,
    startupId: "payflow",
    name: "PayFlow",
    sector: "FinTech",
    stage: "Series A",
    compositeScore: 91,
    dimensions: { team: 94, product: 89, market: 92, traction: 96, vision: 88 },
    totalReviews: 47,
    trend: { direction: "up", pct: 8 },
  },
  {
    rank: 2,
    startupId: "healthstack",
    name: "HealthStack",
    sector: "HealthTech",
    stage: "Seed",
    compositeScore: 84,
    dimensions: { team: 88, product: 82, market: 85, traction: 79, vision: 90 },
    totalReviews: 31,
    trend: { direction: "up", pct: 5 },
  },
  {
    rank: 3,
    startupId: "spaceind",
    name: "SpaceX India",
    sector: "DeepTech",
    stage: "Series B",
    compositeScore: 79,
    dimensions: { team: 92, product: 76, market: 88, traction: 65, vision: 95 },
    totalReviews: 28,
    trend: { direction: "flat", pct: 0 },
  },
  {
    rank: 4,
    startupId: "greendrive",
    name: "GreenDrive",
    sector: "CleanTech",
    stage: "Series A",
    compositeScore: 74,
    dimensions: { team: 78, product: 72, market: 80, traction: 68, vision: 76 },
    totalReviews: 22,
    trend: { direction: "up", pct: 3 },
  },
  {
    rank: 5,
    startupId: "eduleap",
    name: "EduLeap",
    sector: "EdTech",
    stage: "Seed",
    compositeScore: 68,
    dimensions: { team: 72, product: 65, market: 70, traction: 60, vision: 74 },
    totalReviews: 18,
    trend: { direction: "down", pct: 2 },
  },
  {
    rank: 6,
    startupId: "meshwork",
    name: "Meshwork Labs",
    sector: "B2B SaaS",
    stage: "Pre-Seed",
    compositeScore: 61,
    dimensions: { team: 68, product: 58, market: 62, traction: 55, vision: 66 },
    totalReviews: 14,
    trend: { direction: "up", pct: 7 },
  },
  {
    rank: 7,
    startupId: "agrilink",
    name: "AgriLink",
    sector: "AgriTech",
    stage: "Pre-Seed",
    compositeScore: 54,
    dimensions: { team: 60, product: 50, market: 58, traction: 44, vision: 62 },
    totalReviews: 9,
    trend: { direction: "down", pct: 4 },
  },
];

const RANK_CONFIG = [
  {
    medal: "🥇",
    gradient: "linear-gradient(135deg, #F59E0B22, #F59E0B08)",
    border: "#F59E0B40",
    rankColor: "#F59E0B",
    glow: "rgba(245,158,11,0.18)",
  },
  {
    medal: "🥈",
    gradient: "linear-gradient(135deg, #94A3B822, #94A3B808)",
    border: "#94A3B840",
    rankColor: "#94A3B8",
    glow: "rgba(148,163,184,0.15)",
  },
  {
    medal: "🥉",
    gradient: "linear-gradient(135deg, #CD7F3222, #CD7F3208)",
    border: "#CD7F3240",
    rankColor: "#CD7F32",
    glow: "rgba(205,127,50,0.15)",
  },
];

function DimBar({ label, score }: { label: string; score: number }) {
  const color = score >= 80 ? "#10B981" : score >= 60 ? "#F59E0B" : "#EF4444";
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex items-center justify-between gap-1">
        <span className="text-[9px] font-semibold text-muted-foreground uppercase tracking-wide">
          {label}
        </span>
        <span className="text-[9px] font-bold" style={{ color }}>
          {score}
        </span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden bg-white/[0.07]">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${score}%`, background: color }}
        />
      </div>
    </div>
  );
}

function AggregateScoreArc({ score }: { score: number }) {
  const radius = 28;
  const circ = 2 * Math.PI * radius;
  const arcFrac = 0.7; // 70% of circle used for arc
  const dash = (score / 100) * circ * arcFrac;
  const color =
    score >= 80
      ? "#10B981"
      : score >= 60
        ? "#3B82F6"
        : score >= 40
          ? "#F59E0B"
          : "#EF4444";
  return (
    <div className="relative w-16 h-16 shrink-0">
      <svg viewBox="0 0 70 70" className="w-16 h-16 -rotate-[126deg]">
        <title>Score arc</title>
        <circle
          cx="35"
          cy="35"
          r={radius}
          fill="none"
          stroke="rgba(255,255,255,0.07)"
          strokeWidth="5.5"
          strokeDasharray={`${circ * arcFrac} ${circ}`}
          strokeLinecap="round"
        />
        <circle
          cx="35"
          cy="35"
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth="5.5"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          style={{ filter: `drop-shadow(0 0 4px ${color}80)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-base font-black leading-none" style={{ color }}>
          {score}
        </span>
        <span className="text-[8px] text-muted-foreground font-medium">
          /100
        </span>
      </div>
    </div>
  );
}

function AggregateRankingCard({
  entry,
  onViewReport,
}: { entry: AggregateRankEntry; onViewReport: (id: string) => void }) {
  const isPremium = entry.rank <= 3;
  const rc = isPremium ? RANK_CONFIG[entry.rank - 1] : null;
  const trendColor =
    entry.trend.direction === "up"
      ? "#10B981"
      : entry.trend.direction === "down"
        ? "#EF4444"
        : "#94A3B8";
  const TrendIcon =
    entry.trend.direction === "up"
      ? ArrowUpRight
      : entry.trend.direction === "down"
        ? TrendDown
        : TrendFlat;

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: entry.rank * 0.05 }}
      data-ocid={`startup_tools.aggregate_rank.item.${entry.rank}`}
      className="rounded-xl border transition-all hover:scale-[1.005] cursor-default"
      style={{
        background: isPremium
          ? rc!.gradient
          : "linear-gradient(135deg, rgba(255,255,255,0.025), rgba(255,255,255,0.01))",
        borderColor: isPremium ? rc!.border : "rgba(255,255,255,0.07)",
        boxShadow: isPremium ? `0 4px 24px ${rc!.glow}` : "none",
      }}
    >
      <div className="flex items-start gap-3 p-4">
        {/* Rank badge */}
        <div className="flex flex-col items-center gap-1 shrink-0 w-9">
          {isPremium ? (
            <>
              <span className="text-xl leading-none">{rc!.medal}</span>
              <span
                className="text-[10px] font-black"
                style={{ color: rc!.rankColor }}
              >
                #{entry.rank}
              </span>
            </>
          ) : (
            <span className="text-base font-black text-muted-foreground/50 mt-1">
              #{entry.rank}
            </span>
          )}
        </div>

        {/* Score arc */}
        <AggregateScoreArc score={entry.compositeScore} />

        {/* Main info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1.5">
            <div className="min-w-0">
              <h4 className="text-sm font-black text-foreground truncate">
                {entry.name}
              </h4>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full"
                  style={{
                    background: "rgba(59,130,246,0.15)",
                    color: "#60A5FA",
                  }}
                >
                  {entry.stage}
                </span>
                <span
                  className="text-[9px] font-semibold px-1.5 py-0.5 rounded-full"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    color: "rgba(255,255,255,0.45)",
                  }}
                >
                  {entry.sector}
                </span>
                <span className="flex items-center gap-0.5 text-[9px] text-muted-foreground">
                  <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                  {entry.totalReviews}
                </span>
                <span
                  className="flex items-center gap-0.5 text-[9px] font-bold"
                  style={{ color: trendColor }}
                >
                  <TrendIcon className="w-2.5 h-2.5" />
                  {entry.trend.direction !== "flat" && `${entry.trend.pct}%`}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onViewReport(entry.startupId)}
              data-ocid={`startup_tools.aggregate_rank.view_report.${entry.rank}`}
              className="shrink-0 text-[9px] font-bold px-2.5 py-1 rounded-lg transition-all hover:scale-[1.03] active:scale-[0.97]"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0,201,167,0.15), rgba(59,130,246,0.12))",
                color: "#00C9A7",
                border: "1px solid rgba(0,201,167,0.25)",
              }}
            >
              View Report
            </button>
          </div>

          {/* Dimension bars grid */}
          <div className="grid grid-cols-5 gap-x-2 gap-y-1 mt-2">
            <DimBar label="Team" score={entry.dimensions.team} />
            <DimBar label="Product" score={entry.dimensions.product} />
            <DimBar label="Market" score={entry.dimensions.market} />
            <DimBar label="Traction" score={entry.dimensions.traction} />
            <DimBar label="Vision" score={entry.dimensions.vision} />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Trend icon helpers
function TrendDown({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Trending down</title>
      <path
        d="M2 3L6 9L10 3"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
function TrendFlat({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 12 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <title>Trending flat</title>
      <path
        d="M2 6H10"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

// ── AggregateStartupRankings ──────────────────────────────────────────────────

function AggregateStartupRankings() {
  const [selectedStartup, setSelectedStartup] = useState<string | null>(null);
  const rankings = AGGREGATE_RANKINGS;

  const handleViewReport = (id: string) => {
    setSelectedStartup(id === selectedStartup ? null : id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1, duration: 0.4 }}
      className="mt-8 rounded-2xl overflow-hidden border border-border/40"
      data-ocid="startup_tools.aggregate_rankings"
      style={{ background: "rgba(10,14,26,0.6)" }}
    >
      {/* Section Header */}
      <div
        className="px-6 py-5 border-b border-border/30 flex items-start gap-4"
        style={{
          background:
            "linear-gradient(135deg, rgba(59,130,246,0.10), rgba(0,201,167,0.07), rgba(245,158,11,0.05))",
        }}
      >
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <div
              className="p-1.5 rounded-lg shrink-0"
              style={{ background: "rgba(245,158,11,0.18)" }}
            >
              <Trophy className="w-4 h-4 text-amber-400" />
            </div>
            <h3
              className="text-base font-black tracking-tight"
              style={{
                background: "linear-gradient(90deg, #F59E0B, #00C9A7, #3B82F6)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Aggregate Startup Rankings
            </h3>
          </div>
          <p className="text-xs text-muted-foreground ml-[2.125rem]">
            Community-rated scores across all dimensions
          </p>
        </div>
        {/* Column labels — shown on wider screens */}
        <div className="hidden lg:flex items-center gap-6 pr-2 pt-1 shrink-0">
          {["Team", "Product", "Market", "Traction", "Vision"].map((col) => (
            <span
              key={col}
              className="text-[9px] font-bold uppercase tracking-widest text-muted-foreground w-10 text-center"
            >
              {col}
            </span>
          ))}
        </div>
      </div>

      {/* Rankings list */}
      <div className="p-4 space-y-2">
        {rankings.map((entry) => (
          <AggregateRankingCard
            key={entry.startupId}
            entry={entry}
            onViewReport={handleViewReport}
          />
        ))}
      </div>

      {/* Footer */}
      <div
        className="px-6 py-3 border-t border-border/20 flex items-center justify-between"
        style={{ background: "rgba(255,255,255,0.01)" }}
      >
        <p className="text-[10px] text-muted-foreground">
          Rankings updated weekly · Based on verified community scores
        </p>
        <span className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          Live
        </span>
      </div>
    </motion.div>
  );
}

// ── StartupScorecard Component ─────────────────────────────────────────────────

function StartupScorecard() {
  const { data: summaries = [] } = useAllStartupRatings();
  const rateMutation = useRateStartup();

  const [mode, setMode] = useState<"self" | "rate">("self");
  const [selectedExchange, setSelectedExchange] = useState<string>("");
  const [customName, setCustomName] = useState("");
  const [scores, setScores] = useState<Record<string, number>>({
    traction: 5,
    team: 5,
    market: 5,
    product: 5,
    funding: 5,
  });
  const [comment, setComment] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [_showResult, setShowResult] = useState(false);

  const weightedScore = SCORE_DIMS.reduce(
    (sum, d) => sum + (scores[d.key] ?? 5) * d.weight,
    0,
  );

  const startupName =
    mode === "rate"
      ? (EXCHANGE_LISTINGS.find((l) => l.id === selectedExchange)?.name ??
        customName)
      : customName;

  const handleSubmitRating = (e: React.FormEvent) => {
    e.preventDefault();
    if (!startupName.trim()) {
      toast.error("Please select or enter a startup name");
      return;
    }
    const sid =
      mode === "rate"
        ? selectedExchange ||
          `custom_${customName.toLowerCase().replace(/\s+/g, "_")}`
        : `self_${customName.toLowerCase().replace(/\s+/g, "_")}`;

    rateMutation.mutate(
      {
        startupId: sid,
        startupName: startupName.trim(),
        traction: scores.traction,
        team: scores.team,
        market: scores.market,
        product: scores.product,
        funding: scores.funding,
        comment,
      },
      {
        onSuccess: () => {
          toast.success("Rating submitted!", {
            description: `${startupName} scored ${weightedScore.toFixed(1)}/10`,
          });
          setSubmitted(true);
        },
        onError: () => {
          toast.error("Failed to submit rating");
        },
      },
    );
  };

  return (
    <div
      data-ocid="startup_tools.scorecard_section"
      className="flex flex-col gap-0"
    >
      {/* Header */}
      <div
        className="px-6 py-5 border-b border-border/40 rounded-t-2xl"
        style={{
          background:
            "linear-gradient(135deg, rgba(99,102,241,0.10) 0%, rgba(236,72,153,0.06) 100%)",
        }}
      >
        <div className="flex items-center gap-2 mb-1">
          <div
            className="p-1.5 rounded-lg"
            style={{ background: "rgba(245,158,11,0.15)" }}
          >
            <Star className="w-4 h-4 text-amber-400" />
          </div>
          <h2 className="text-base font-bold text-foreground">
            Startup Rating
          </h2>
        </div>
        <p className="text-xs text-muted-foreground">
          5-dimension weighted scoring across Traction, Team, Market, Product &
          Funding
        </p>
      </div>

      <div
        className="p-5 space-y-5 rounded-b-2xl border border-border/40 border-t-0"
        style={{ background: "rgba(255,255,255,0.02)" }}
      >
        {/* Mode toggle */}
        <div
          className="flex rounded-lg border border-border/40 overflow-hidden"
          data-ocid="startup_tools.scorecard.mode_toggle"
        >
          <button
            type="button"
            onClick={() => {
              setMode("self");
              setShowResult(false);
            }}
            data-ocid="startup_tools.scorecard.self_mode_tab"
            className={`flex-1 py-2 text-xs font-semibold transition-all ${
              mode === "self"
                ? "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
            style={
              mode === "self"
                ? { background: "linear-gradient(135deg, #00C9A7, #3B82F6)" }
                : {}
            }
          >
            <BarChart3 className="w-3.5 h-3.5 inline mr-1.5" />
            Analyze My Startup
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("rate");
              setShowResult(false);
            }}
            data-ocid="startup_tools.scorecard.rate_mode_tab"
            className={`flex-1 py-2 text-xs font-semibold transition-all ${
              mode === "rate"
                ? "text-primary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
            style={
              mode === "rate"
                ? { background: "linear-gradient(135deg, #8B5CF6, #EC4899)" }
                : {}
            }
          >
            <Users className="w-3.5 h-3.5 inline mr-1.5" />
            Rate a Startup
          </button>
        </div>

        {/* Startup selector */}
        {mode === "rate" ? (
          <div>
            <Label className="text-xs text-muted-foreground mb-2 block">
              Select from Exchange Listings
            </Label>
            <div className="relative">
              <select
                value={selectedExchange}
                onChange={(e) => setSelectedExchange(e.target.value)}
                data-ocid="startup_tools.scorecard.exchange_select"
                className="w-full rounded-lg border border-border/50 bg-card text-foreground text-sm px-3 py-2 focus:outline-none focus:border-primary/50 appearance-none"
              >
                <option value="">— choose a startup —</option>
                {EXCHANGE_LISTINGS.map((l) => (
                  <option key={l.id} value={l.id}>
                    {l.name} ({l.sector}) — {l.valuation}
                  </option>
                ))}
                <option value="custom">+ Enter custom name</option>
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
            </div>
            {selectedExchange === "custom" && (
              <Input
                placeholder="Startup name"
                value={customName}
                onChange={(e) => setCustomName(e.target.value)}
                data-ocid="startup_tools.scorecard.custom_name_input"
                className="mt-2 bg-card border-border/50 text-sm"
              />
            )}
          </div>
        ) : (
          <div>
            <Label className="text-xs text-muted-foreground mb-1.5 block">
              Your Startup Name
            </Label>
            <Input
              placeholder="e.g. QuantumLeap AI"
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              data-ocid="startup_tools.scorecard.startup_name_input"
              className="bg-card border-border/50 text-sm"
            />
          </div>
        )}

        {/* Sliders */}
        <div className="space-y-4">
          {SCORE_DIMS.map((dim) => (
            <RatingSliderRow
              key={dim.key}
              dim={dim}
              value={scores[dim.key]}
              onChange={(v) => setScores((p) => ({ ...p, [dim.key]: v }))}
            />
          ))}
        </div>

        {/* Live preview */}
        <div
          className="rounded-xl border border-border/20 p-4"
          style={{ background: "rgba(255,255,255,0.02)" }}
        >
          <div className="flex items-center gap-6">
            <ScoreBadge score={weightedScore} />
            <div className="flex-1 min-w-0">
              <ScorecardRadar scores={scores} />
            </div>
          </div>
          <div className="mt-3 border-t border-border/20 pt-3">
            <ScoreSummary scores={scores} />
          </div>
        </div>

        {/* Calculate / Submit */}
        {!submitted ? (
          <div className="space-y-3">
            <div>
              <Label className="text-xs text-muted-foreground mb-1.5 block">
                Investment Thesis / Notes
              </Label>
              <Textarea
                placeholder="Share your analysis, key insights, or investment rationale..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={2}
                data-ocid="startup_tools.scorecard.comment_textarea"
                className="bg-card border-border/50 resize-none text-sm"
              />
            </div>

            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setShowResult(true)}
                data-ocid="startup_tools.scorecard.calculate_button"
                className="flex-1 text-xs"
              >
                <Zap className="w-3.5 h-3.5 mr-1" />
                Analyze Score
              </Button>
              {mode === "rate" && (
                <Button
                  type="button"
                  onClick={handleSubmitRating}
                  disabled={
                    rateMutation.isPending ||
                    (!selectedExchange && !customName.trim())
                  }
                  data-ocid="startup_tools.scorecard.submit_button"
                  className="flex-1 text-xs font-semibold text-white"
                  style={{
                    background: "linear-gradient(135deg, #8B5CF6, #EC4899)",
                  }}
                >
                  {rateMutation.isPending ? (
                    <span className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-full border-2 border-white border-t-transparent animate-spin" />
                      Submitting...
                    </span>
                  ) : (
                    "Submit Rating"
                  )}
                </Button>
              )}
            </div>
          </div>
        ) : (
          <div
            className="rounded-xl border border-primary/20 p-5 text-center"
            style={{ background: "rgba(0,201,167,0.05)" }}
            data-ocid="startup_tools.scorecard.success_state"
          >
            <div className="text-3xl mb-2">🎯</div>
            <h4 className="text-sm font-bold text-foreground mb-1">
              Rating Submitted!
            </h4>
            <p className="text-xs text-muted-foreground mb-4">
              <strong>{startupName}</strong> scored{" "}
              <strong style={{ color: getScoreColor(weightedScore) }}>
                {weightedScore.toFixed(1)}/10
              </strong>
            </p>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                setSubmitted(false);
                setCustomName("");
                setSelectedExchange("");
                setComment("");
                setScores({
                  traction: 5,
                  team: 5,
                  market: 5,
                  product: 5,
                  funding: 5,
                });
              }}
              data-ocid="startup_tools.scorecard.rate_another_button"
            >
              Rate Another Startup
            </Button>
          </div>
        )}

        {/* Community ratings */}
        <CommunityRatingSection summaries={summaries} />
      </div>
    </div>
  );
}

// ── Valuation Tips Section ─────────────────────────────────────────────────────

const VALUATION_TIPS = [
  {
    icon: TrendingUp,
    color: "#00C9A7",
    title: "Accelerate Revenue Growth",
    tip: "Investors apply growth-adjusted multiples. Crossing 100% YoY growth can double your valuation multiple versus 40% growth in the same sector.",
  },
  {
    icon: BarChart3,
    color: "#3B82F6",
    title: "Demonstrate a Large TAM",
    tip: "A ₹10,000 Cr+ addressable market signals enough headroom for 10–100x returns. Quantify SAM and SOM to show investors a credible path to market leadership.",
  },
  {
    icon: CheckCircle2,
    color: "#8B5CF6",
    title: "Validate with Comparable Exits",
    tip: "Reference 3–5 comparable acquisitions or IPOs in your sector. Investors will anchor to these comps, so knowing them lets you argue your premium.",
  },
  {
    icon: ArrowUpRight,
    color: "#F59E0B",
    title: "Improve Gross Margins",
    tip: "SaaS companies with ≥70% gross margin command 2–3× higher multiples than 40% margin businesses. Every 10 point margin improvement materially lifts valuation.",
  },
  {
    icon: Lightbulb,
    color: "#EC4899",
    title: "Show Strong Unit Economics",
    tip: "LTV:CAC ≥ 3× is table stakes for Series A. Present cohort-based LTV, payback period under 18 months, and net revenue retention above 110% to unlock premium pricing.",
  },
  {
    icon: Zap,
    color: "#10B981",
    title: "Build a Defensible Moat",
    tip: "Network effects, proprietary data, switching costs, or regulatory advantages push base multiples higher. Clearly articulate your moat in one sentence before every investor meeting.",
  },
];

function ValuationTipsSection() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.25, duration: 0.4 }}
      className="mt-8"
      data-ocid="valuation.tips_section"
    >
      {/* Section header */}
      <div
        className="rounded-t-2xl px-6 py-5 border border-border/40 border-b-0 flex items-center gap-3"
        style={{
          background:
            "linear-gradient(135deg, rgba(245,158,11,0.08), rgba(0,201,167,0.06))",
        }}
      >
        <div
          className="p-2 rounded-xl shrink-0"
          style={{ background: "rgba(245,158,11,0.15)" }}
        >
          <Lightbulb className="w-4 h-4 text-amber-400" />
        </div>
        <div>
          <h2 className="text-base font-black text-foreground tracking-tight">
            Suggestions & Tips to Valuation Escalation
          </h2>
          <p className="text-xs text-muted-foreground mt-0.5">
            Practical levers to improve your valuation before your next raise
          </p>
        </div>
      </div>

      {/* Tips grid */}
      <div
        className="rounded-b-2xl border border-border/40 p-5 grid gap-3 sm:grid-cols-2"
        style={{ background: "rgba(255,255,255,0.015)" }}
      >
        {VALUATION_TIPS.map((tip, idx) => {
          const Icon = tip.icon;
          return (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + idx * 0.06, duration: 0.3 }}
              className="rounded-xl border border-border/30 p-4 transition-all hover:border-border/50"
              style={{ background: "rgba(255,255,255,0.02)" }}
              data-ocid={`valuation.tips.item.${idx + 1}`}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="p-1.5 rounded-lg shrink-0"
                  style={{ background: `${tip.color}18` }}
                >
                  <Icon className="w-3.5 h-3.5" style={{ color: tip.color }} />
                </div>
                <span
                  className="text-xs font-bold"
                  style={{ color: tip.color }}
                >
                  {tip.title}
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {tip.tip}
              </p>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

// ── Page ──────────────────────────────────────────────────────────────────────

type TabId = "valuation" | "rating";

function getTabFromSearch(): TabId {
  if (typeof window !== "undefined") {
    const params = new URLSearchParams(window.location.search);
    const tab = params.get("tab");
    if (tab === "rating") return "rating";
  }
  return "valuation";
}

export default function StartupToolsPage() {
  const [activeTab, setActiveTab] = useState<TabId>("valuation");

  // Sync tab with URL search param changes (e.g. browser back/forward)
  useEffect(() => {
    const sync = () => setActiveTab(getTabFromSearch());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  // Also sync on mount and whenever location.search changes via pushState
  useEffect(() => {
    setActiveTab(getTabFromSearch());
  }, []);

  const isValuation = activeTab === "valuation";

  return (
    <div
      className="flex-1 p-4 sm:p-6 max-w-3xl mx-auto w-full"
      data-ocid="startup_tools.page"
    >
      {/* Page Header — dynamic per tab */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="mb-6"
      >
        <div className="flex items-center gap-3 mb-2">
          <div
            className="p-2 rounded-xl shrink-0"
            style={{
              background: isValuation
                ? "linear-gradient(135deg, rgba(0,201,167,0.15), rgba(59,130,246,0.10))"
                : "linear-gradient(135deg, rgba(245,158,11,0.15), rgba(139,92,246,0.10))",
            }}
          >
            {isValuation ? (
              <Calculator className="w-5 h-5 text-primary" />
            ) : (
              <Star className="w-5 h-5 text-amber-400" />
            )}
          </div>
          <div>
            <h1 className="text-2xl font-black text-foreground tracking-tight">
              {isValuation ? "Valuation Calculator" : "Startup Rating"}
            </h1>
            <p className="text-sm text-muted-foreground">
              {isValuation
                ? "Revenue-multiple model with stage & industry adjustments"
                : "5-dimension weighted scoring across Traction, Team, Market, Product & Funding"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 mt-3">
          {isValuation ? (
            <>
              <Badge variant="secondary" className="text-[10px] gap-1">
                <TrendingUp className="w-3 h-3" />
                Revenue Multiple Model
              </Badge>
              <Badge variant="secondary" className="text-[10px] gap-1">
                <BarChart3 className="w-3 h-3" />
                Stage & Sector Adjusted
              </Badge>
            </>
          ) : (
            <>
              <Badge variant="secondary" className="text-[10px] gap-1">
                <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                Weighted 5-Dimension Score
              </Badge>
              <Badge variant="secondary" className="text-[10px] gap-1">
                <Users className="w-3 h-3" />
                Community Reviews
              </Badge>
            </>
          )}
        </div>
      </motion.div>

      {/* Valuation info banner */}
      {isValuation && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1, duration: 0.4 }}
          className="rounded-xl border border-primary/20 p-3.5 flex items-start gap-3 mb-6"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,201,167,0.06), rgba(59,130,246,0.04))",
          }}
        >
          <Info className="w-4 h-4 text-primary mt-0.5 shrink-0" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            Valuations are indicative estimates based on revenue multiples
            adjusted for stage, sector, and growth. Actual valuations depend on
            market conditions, investor sentiment, and due diligence. Use
            alongside professional advice for fundraising decisions.
          </p>
        </motion.div>
      )}

      {/* Tab Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.3 }}
        >
          {isValuation ? (
            <>
              <ValuationCalculator />
              <ValuationTipsSection />
            </>
          ) : (
            <StartupScorecard />
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
