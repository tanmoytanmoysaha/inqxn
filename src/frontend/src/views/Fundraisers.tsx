import { GlassCard } from "@/components/GlassCard";
import { GradientText } from "@/components/GradientText";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { FundraiserCampaign } from "@/types";
import {
  ChevronRight,
  Clock,
  Flame,
  IndianRupee,
  Plus,
  Target,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

const CAMPAIGNS: FundraiserCampaign[] = [
  {
    id: "1",
    name: "PayFlow",
    tagline: "AI-powered B2B payment reconciliation for Indian SMEs",
    sector: "FinTech",
    stage: "Series A",
    founderName: "Arjun Mehta",
    founderAvatar: "AM",
    raised: 8.2,
    target: 15,
    currency: "Cr",
    daysRemaining: 42,
    investors: 68,
    minInvestment: "₹5L",
    logoInitial: "PF",
    logoColor: "from-teal-500 to-blue-600",
    description:
      "Automating payment reconciliation for 2M+ SMEs using ML, reducing processing time by 80%.",
  },
  {
    id: "2",
    name: "HealthStack",
    tagline: "Unified health records & telemedicine for Tier-2 India",
    sector: "HealthTech",
    stage: "Seed",
    founderName: "Priya Nair",
    founderAvatar: "PN",
    raised: 1.8,
    target: 3,
    currency: "Cr",
    daysRemaining: 18,
    investors: 35,
    minInvestment: "₹1L",
    logoInitial: "HS",
    logoColor: "from-emerald-500 to-teal-600",
    description:
      "Bridging healthcare access gaps for 300M underserved patients through affordable digital health.",
  },
  {
    id: "3",
    name: "EduLeap",
    tagline: "Gamified skill-based learning for working professionals",
    sector: "EdTech",
    stage: "Seed",
    founderName: "Rishi Kapoor",
    founderAvatar: "RK",
    raised: 0.95,
    target: 2,
    currency: "Cr",
    daysRemaining: 30,
    investors: 22,
    minInvestment: "₹50K",
    logoInitial: "EL",
    logoColor: "from-violet-500 to-purple-700",
    description:
      "India's first bite-sized upskilling platform with peer challenges and job-linked certificates.",
  },
  {
    id: "4",
    name: "GreenDrive",
    tagline: "EV fleet management & charging infra for logistics",
    sector: "CleanTech",
    stage: "Series B",
    founderName: "Shreya Bose",
    founderAvatar: "SB",
    raised: 22,
    target: 30,
    currency: "Cr",
    daysRemaining: 60,
    investors: 120,
    minInvestment: "₹10L",
    logoInitial: "GD",
    logoColor: "from-green-500 to-emerald-600",
    description:
      "Operating India's largest EV logistics network across 12 cities with 3,000+ vehicles.",
  },
  {
    id: "5",
    name: "AgriLink",
    tagline: "Farm-to-fork supply chain for organic produce",
    sector: "AgriTech",
    stage: "Impact",
    founderName: "Mohan Yadav",
    founderAvatar: "MY",
    raised: 1.2,
    target: 2.5,
    currency: "Cr",
    daysRemaining: 25,
    investors: 48,
    minInvestment: "₹25K",
    logoInitial: "AL",
    logoColor: "from-lime-500 to-green-600",
    description:
      "Connecting 50,000 organic farmers directly to 500+ D2C brands, eliminating 4 middlemen.",
  },
  {
    id: "6",
    name: "SpaceX India",
    tagline: "Low-cost satellite IoT connectivity for remote India",
    sector: "DeepTech",
    stage: "Series A",
    founderName: "Vikram Pillai",
    founderAvatar: "VP",
    raised: 12,
    target: 20,
    currency: "Cr",
    daysRemaining: 55,
    investors: 85,
    minInvestment: "₹8L",
    logoInitial: "SXI",
    logoColor: "from-blue-600 to-indigo-700",
    description:
      "Building nano-satellite constellation for sub-₹50/month connectivity across 600K remote villages.",
  },
];

const FILTER_TABS = ["All", "Seed", "Series A", "Series B", "Impact"] as const;
type FilterTab = (typeof FILTER_TABS)[number];

const STAGE_COLORS: Record<string, string> = {
  Seed: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  "Series A": "bg-teal-500/20 text-teal-300 border-teal-500/30",
  "Series B": "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Impact: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
};

const SECTOR_COLORS: Record<string, string> = {
  FinTech: "bg-amber-500/15 text-amber-300 border-amber-500/25",
  HealthTech: "bg-pink-500/15 text-pink-300 border-pink-500/25",
  EdTech: "bg-purple-500/15 text-purple-300 border-purple-500/25",
  CleanTech: "bg-green-500/15 text-green-300 border-green-500/25",
  AgriTech: "bg-lime-500/15 text-lime-300 border-lime-500/25",
  DeepTech: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
};

function ProgressBar({ percent }: { percent: number }) {
  return (
    <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
        className="h-full rounded-full"
        style={{ background: "linear-gradient(90deg, #00C9A7, #0099FF)" }}
      />
    </div>
  );
}

function CampaignCard({
  campaign,
  index,
}: { campaign: FundraiserCampaign; index: number }) {
  const percent = Math.round((campaign.raised / campaign.target) * 100);
  const raisedStr =
    campaign.raised >= 1
      ? `₹${campaign.raised}${campaign.currency}`
      : `₹${Math.round(campaign.raised * 100)}L`;
  const targetStr = `₹${campaign.target}${campaign.currency}`;

  return (
    <div
      data-ocid={`fundraisers.item.${index + 1}`}
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <GlassCard hover className="p-5 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-start gap-3">
          <div
            className={`w-12 h-12 rounded-xl bg-gradient-to-br ${campaign.logoColor} flex items-center justify-center font-display font-bold text-white text-sm shrink-0`}
          >
            {campaign.logoInitial}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-display font-bold text-foreground text-base">
                {campaign.name}
              </h3>
              <span
                className={`text-xs px-2 py-0.5 rounded-full border font-medium ${STAGE_COLORS[campaign.stage] ?? ""}`}
              >
                {campaign.stage}
              </span>
              <span
                className={`text-xs px-2 py-0.5 rounded-full border font-medium ${SECTOR_COLORS[campaign.sector] ?? ""}`}
              >
                {campaign.sector}
              </span>
            </div>
            <p className="text-sm text-muted-foreground mt-0.5 line-clamp-1">
              {campaign.tagline}
            </p>
          </div>
        </div>

        {/* Description */}
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {campaign.description}
        </p>

        {/* Progress */}
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span
              className="font-bold text-base"
              style={{
                background: "linear-gradient(90deg, #FFD43B, #FFA500)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {raisedStr}
            </span>
            <span className="text-muted-foreground">
              of {targetStr} ·{" "}
              <span className="text-foreground font-semibold">{percent}%</span>
            </span>
          </div>
          <ProgressBar percent={percent} />
        </div>

        {/* Meta row */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground flex-wrap">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            <span
              className={
                campaign.daysRemaining <= 20
                  ? "text-orange-400 font-semibold"
                  : ""
              }
            >
              {campaign.daysRemaining}d left
            </span>
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {campaign.investors} investors
          </span>
          <span className="flex items-center gap-1">
            <IndianRupee className="w-3 h-3" />
            Min {campaign.minInvestment}
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-primary to-blue-500 flex items-center justify-center text-xs font-bold text-white">
              {campaign.founderAvatar}
            </div>
            <span className="text-xs text-muted-foreground">
              {campaign.founderName}
            </span>
          </div>
          <Button
            type="button"
            size="sm"
            data-ocid={`fundraisers.invest_button.${index + 1}`}
            className="text-xs h-8 px-4 font-semibold rounded-full border-0 text-white"
            style={{ background: "linear-gradient(90deg, #00C9A7, #0099FF)" }}
          >
            Invest Now <ChevronRight className="w-3 h-3 ml-0.5" />
          </Button>
        </div>
      </GlassCard>
    </div>
  );
}

export default function Fundraisers() {
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");

  const filtered =
    activeFilter === "All"
      ? CAMPAIGNS
      : CAMPAIGNS.filter((c) => c.stage === activeFilter);

  const totalRaised = CAMPAIGNS.reduce((sum, c) => sum + c.raised, 0);

  return (
    <div className="min-h-screen pb-12">
      {/* Hero */}
      <div className="hero-gradient px-4 pt-10 pb-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs text-muted-foreground mb-4">
            <Flame className="w-3 h-3 text-orange-400" />
            Live fundraising rounds
          </div>
          <h1 className="font-display font-black text-3xl md:text-5xl leading-tight">
            <GradientText>Back the Next</GradientText>
            <br />
            <span className="text-foreground">Unicorn</span>
          </h1>
          <p className="text-muted-foreground mt-3 text-sm md:text-base max-w-lg mx-auto">
            Invest in vetted Indian startups. Seed rounds to Series B — your
            portfolio, your future.
          </p>
        </motion.div>

        {/* Stats Bar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex items-center justify-center gap-6 md:gap-10 flex-wrap"
          data-ocid="fundraisers.stats_bar"
        >
          {[
            {
              icon: <IndianRupee className="w-4 h-4" />,
              value: `₹${Math.round(totalRaised + 80)}Cr+`,
              label: "Total Raised",
              gold: true,
            },
            {
              icon: <Target className="w-4 h-4" />,
              value: "48",
              label: "Active Campaigns",
              gold: false,
            },
            {
              icon: <Users className="w-4 h-4" />,
              value: "320+",
              label: "Investors",
              gold: false,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-0.5"
            >
              <div className="flex items-center gap-1">
                <span className={stat.gold ? "text-amber-400" : "text-primary"}>
                  {stat.icon}
                </span>
                <span
                  className={`font-display font-black text-xl ${stat.gold ? "text-amber-400" : "text-foreground"}`}
                >
                  {stat.value}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Filter Tabs */}
      <div className="sticky top-0 z-10 glass-card border-b border-white/10 px-4 py-3 flex items-center gap-2 overflow-x-auto scrollbar-hide">
        <div className="flex gap-2 flex-1 overflow-x-auto scrollbar-hide">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              data-ocid={`fundraisers.filter.${tab.toLowerCase().replace(" ", "_")}`}
              onClick={() => setActiveFilter(tab)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-smooth ${
                activeFilter === tab
                  ? "text-white border-0"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground border border-white/10"
              }`}
              style={
                activeFilter === tab
                  ? { background: "linear-gradient(90deg, #00C9A7, #0099FF)" }
                  : {}
              }
            >
              {tab}
            </button>
          ))}
        </div>
        {/* Start Campaign button */}
        <button
          type="button"
          data-ocid="fundraisers.start_campaign_button"
          className="shrink-0 h-8 px-3 font-semibold text-xs rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 flex items-center gap-1 transition-all"
        >
          <Plus className="w-3 h-3" /> Start Campaign
        </button>
      </div>

      {/* Campaign Grid */}
      <div className="px-4 pt-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm text-muted-foreground">
              Showing{" "}
              <span className="text-foreground font-semibold">
                {filtered.length}
              </span>{" "}
              campaigns
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400">
              <TrendingUp className="w-3 h-3" />
              High traction this week
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((campaign, i) => (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <CampaignCard campaign={campaign} index={i} />
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div
              data-ocid="fundraisers.empty_state"
              className="text-center py-20"
            >
              <Target className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
              <p className="text-muted-foreground">
                No campaigns found for this stage.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
