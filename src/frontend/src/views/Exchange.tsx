import { GlassCard } from "@/components/GlassCard";
import { GradientText } from "@/components/GradientText";
import {
  Activity,
  BarChart3,
  ChevronDown,
  ChevronUp,
  DollarSign,
  Eye,
  Filter,
  Info,
  Layers,
  Phone,
  Plus,
  Search,
  Star,
  TrendingUp,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useMemo, useRef, useState } from "react";

// ─── Types ─────────────────────────────────────────────────────────────────

interface ShowcaseData {
  description: string;
  problem: string;
  solution: string;
  revenueModel: string;
  founderName: string;
  founderBrief: string;
}

interface EquityListing {
  id: string;
  name: string;
  initials: string;
  sectorColor: string;
  sector: string;
  valuation: string;
  equityPct: number;
  askPrice: string;
  marketCap: string;
  isTop?: boolean;
  showcase: ShowcaseData;
}

interface StartupRating {
  startupId: string;
  traction: number;
  team: number;
  market: number;
  product: number;
  funding: number;
  overallScore: number;
}

type SortOption =
  | "default"
  | "rating-desc"
  | "rating-asc"
  | "valuation-desc"
  | "valuation-asc"
  | "ask-desc"
  | "ask-asc";

type SortDir = "asc" | "desc" | null;

// Unique sectors derived from LISTINGS for filter chips
const ALL_SECTORS = [
  "FinTech",
  "HealthTech",
  "EdTech",
  "CleanTech",
  "AgriTech",
  "DeepTech",
  "B2B SaaS",
] as const;

// Parse valuation/ask strings like "₹320Cr" → numeric for sorting
function parseValuation(v: string): number {
  const num = Number.parseFloat(v.replace(/[₹,Cr\s]/g, ""));
  return Number.isNaN(num) ? 0 : num;
}
function parseAskPrice(v: string): number {
  const num = Number.parseFloat(v.replace(/[₹,\s]/g, ""));
  return Number.isNaN(num) ? 0 : num;
}

// ─── Mock ratings data (from useAllStartupRatings hook simulation) ──────────

const RATINGS: Record<string, StartupRating> = {
  "1": {
    startupId: "1",
    traction: 8.5,
    team: 9.0,
    market: 8.0,
    product: 8.8,
    funding: 7.5,
    overallScore: 8.4,
  },
  "2": {
    startupId: "2",
    traction: 6.2,
    team: 7.0,
    market: 7.5,
    product: 6.8,
    funding: 5.0,
    overallScore: 6.5,
  },
  "3": {
    startupId: "3",
    traction: 5.0,
    team: 6.5,
    market: 7.0,
    product: 5.8,
    funding: 4.5,
    overallScore: 5.8,
  },
  "4": {
    startupId: "4",
    traction: 7.8,
    team: 8.0,
    market: 8.5,
    product: 7.5,
    funding: 7.0,
    overallScore: 7.8,
  },
  "5": {
    startupId: "5",
    traction: 4.2,
    team: 5.5,
    market: 6.0,
    product: 4.8,
    funding: 3.5,
    overallScore: 4.8,
  },
  "6": {
    startupId: "6",
    traction: 9.2,
    team: 9.5,
    market: 9.0,
    product: 9.3,
    funding: 8.8,
    overallScore: 9.2,
  },
  "7": {
    startupId: "7",
    traction: 6.8,
    team: 7.2,
    market: 7.0,
    product: 7.5,
    funding: 6.0,
    overallScore: 6.9,
  },
  "8": {
    startupId: "8",
    traction: 5.5,
    team: 6.0,
    market: 6.5,
    product: 5.8,
    funding: 4.8,
    overallScore: 5.7,
  },
};

const LISTINGS: EquityListing[] = [
  {
    id: "1",
    name: "PayFlow",
    initials: "PF",
    sectorColor: "#00C9A7",
    sector: "FinTech",
    valuation: "₹320Cr",
    equityPct: 2.5,
    askPrice: "₹8,000",
    marketCap: "₹320Cr",
    isTop: true,
    showcase: {
      description:
        "PayFlow is India's fastest-growing B2B payments infrastructure platform, enabling 10,000+ SMEs to automate collections, reconciliations, and payouts in real time. With native UPI stack and bank partnerships, we process ₹2,400Cr in monthly transaction volume.",
      problem:
        "85% of Indian SMEs lose 3-5 hours daily to manual payment reconciliation, causing cash-flow blind spots and delayed supplier payments.",
      solution:
        "PayFlow's AI-powered payment OS auto-reconciles every transaction within 60 seconds, giving finance teams real-time cash visibility with zero manual effort.",
      revenueModel:
        "SaaS subscription (₹4,999–₹49,999/mo) + 0.18% take rate on payment volume processed through the platform.",
      founderName: "Aryan Kapoor",
      founderBrief:
        "Ex-Razorpay product lead (0→₹500Cr ARR). IIT Delhi CS, 2 prior fintech exits. Led payment infra at PayTM Money. Angel-backed by 12 ex-unicorn founders.",
    },
  },
  {
    id: "2",
    name: "HealthStack",
    initials: "HS",
    sectorColor: "#EF4444",
    sector: "HealthTech",
    valuation: "₹85Cr",
    equityPct: 5.0,
    askPrice: "₹4,250",
    marketCap: "₹85Cr",
    showcase: {
      description:
        "HealthStack digitizes India's fragmented primary care ecosystem by connecting 50,000+ independent clinics to a unified EHR, diagnostics, and telemedicine platform. Doctors reduce admin time by 60% while patients get continuity of care across providers.",
      problem:
        "India's 6.5 lakh independent clinics each run on paper records, creating dangerous data silos that lead to misdiagnoses and redundant tests costing patients ₹12,000+ annually.",
      solution:
        "HealthStack's one-tap EHR syncs patient history across all care touchpoints, cutting diagnostic redundancy by 45% while enabling AI-driven early disease detection.",
      revenueModel:
        "₹999/mo per clinic subscription + diagnostic lab referral commission (8%) + telemedicine consultation fee split (30%).",
      founderName: "Dr. Meera Pillai",
      founderBrief:
        "AIIMS Delhi MD, MBA from ISB. Former McKinsey healthcare consultant. Co-founded and sold MedConnect (acquired by Apollo Hospitals, 2021). Backed by Kalaari Capital.",
    },
  },
  {
    id: "3",
    name: "EduLeap",
    initials: "EL",
    sectorColor: "#F59E0B",
    sector: "EdTech",
    valuation: "₹45Cr",
    equityPct: 8.0,
    askPrice: "₹3,600",
    marketCap: "₹45Cr",
    showcase: {
      description:
        "EduLeap delivers hyper-personalized K-12 learning through adaptive AI that adjusts curriculum difficulty in real time based on each student's mastery gaps. Operating in 1,200 schools across Tier 2/3 cities with 4.2L active monthly learners.",
      problem:
        "70% of Indian students fall behind grade-level benchmarks because one-size-fits-all classrooms cannot address individual learning gaps at scale.",
      solution:
        "EduLeap's adaptive engine continuously maps each student's knowledge graph and serves micro-lessons that precisely target their weakest concepts — improving test scores 38% in 90 days.",
      revenueModel:
        "B2B school licensing (₹150/student/year) + B2C family subscription (₹299/mo) + live tutoring marketplace commission (25%).",
      founderName: "Rohan Verma",
      founderBrief:
        "IIT Bombay + Stanford Education Technology. Former product manager at BYJU's (growth phase). Taught at an NGO school for 2 years before founding EduLeap. Y Combinator W22 alumnus.",
    },
  },
  {
    id: "4",
    name: "GreenDrive",
    initials: "GD",
    sectorColor: "#10B981",
    sector: "CleanTech",
    valuation: "₹180Cr",
    equityPct: 3.0,
    askPrice: "₹5,400",
    marketCap: "₹180Cr",
    showcase: {
      description:
        "GreenDrive operates India's largest EV fleet-charging-as-a-service network with 3,800 fast-charging stations across 28 cities. We serve logistics fleets, ride-hailing operators, and corporate campuses with guaranteed 99.2% uptime SLA.",
      problem:
        "EV fleet operators lose ₹4,200/vehicle/month to charging downtime and range anxiety because India lacks reliable, high-density fast-charging infrastructure.",
      solution:
        "GreenDrive's IoT-managed charging grid with predictive maintenance and dynamic load balancing ensures every fleet vehicle charges in under 45 minutes with zero scheduling friction.",
      revenueModel:
        "Per-kWh energy dispensed (₹14/kWh margin) + monthly station management SLA fee (₹8,500/station) + carbon credit monetization.",
      founderName: "Siddharth Rao",
      founderBrief:
        "Ex-Tesla Supercharger network engineer (San Francisco). IIT Madras EE + MIT Energy. Returned to India in 2021. GreenDrive won NITI Aayog's EV Infrastructure Challenge 2023.",
    },
  },
  {
    id: "5",
    name: "AgriLink",
    initials: "AL",
    sectorColor: "#84CC16",
    sector: "AgriTech",
    valuation: "₹38Cr",
    equityPct: 10.0,
    askPrice: "₹3,800",
    marketCap: "₹38Cr",
    showcase: {
      description:
        "AgriLink is a farm-to-fork marketplace that connects 85,000 smallholder farmers directly to 2,400 HORECA buyers, eliminating 4-tier middlemen chains. Farmers earn 28% more; buyers pay 18% less for fresher produce with full traceability.",
      problem:
        "Indian farmers receive only 18–25% of the final consumer price because fragmented cold-chain and predatory middlemen extract 75%+ of produce value between farm and fork.",
      solution:
        "AgriLink's demand-aggregation engine matches farmer harvest forecasts with buyer procurement schedules 7 days ahead, ensuring zero wastage and fair-price discovery for both sides.",
      revenueModel:
        "2.5% transaction fee on GMV + ₹199/mo farmer premium subscription (logistics tools, price alerts) + B2B supply-chain financing spread (1.8%).",
      founderName: "Kavya Nair",
      founderBrief:
        "Agriculture Economics, Delhi University + LSE. 5 years at ITC Agri-business. Founded AgriLink after seeing farmers dump tomatoes worth ₹80Cr in Maharashtra during 2019 glut. DST-NASSCOM award winner.",
    },
  },
  {
    id: "6",
    name: "SpaceX India",
    initials: "SI",
    sectorColor: "#8B5CF6",
    sector: "DeepTech",
    valuation: "₹550Cr",
    equityPct: 1.5,
    askPrice: "₹11,000",
    marketCap: "₹550Cr",
    isTop: true,
    showcase: {
      description:
        "SpaceX India is building India's first private small-satellite launch vehicle (SSLV) with reusable first-stage technology, targeting sub-₹8Cr per launch economics for the booming LEO constellation market. ISRO technology transfer recipient with 3 confirmed government payloads.",
      problem:
        "Global small-satellite operators pay $3–6M per dedicated launch, creating a massive backlog with 18-month wait times that is throttling India's ₹36,000Cr space economy.",
      solution:
        "Our Surya-1 rocket with a recoverable first stage brings launch costs to under $900K and turnaround to 45 days, unlocking rapid constellation deployment for Indian and global operators.",
      revenueModel:
        "Per-launch contracts (₹7–9Cr) + payload insurance premium (2.5%) + satellite bus manufacturing + government mission contracts.",
      founderName: "Dr. Vikram Iyer",
      founderBrief:
        "Former ISRO scientist (15 years, GSLV programme). PhD Aerospace Engineering, IISc. Co-founded after ISRO's IN-SPACe private sector reforms. Backed by Blume Ventures, Nandan Nilekani's family office.",
    },
  },
  {
    id: "7",
    name: "Meshwork Labs",
    initials: "ML",
    sectorColor: "#0099FF",
    sector: "B2B SaaS",
    valuation: "₹72Cr",
    equityPct: 6.0,
    askPrice: "₹4,320",
    marketCap: "₹72Cr",
    showcase: {
      description:
        "Meshwork Labs provides an AI-native data mesh platform that helps mid-market Indian enterprises unify siloed databases, build real-time analytics pipelines, and deploy LLM-powered business intelligence — without data engineering teams.",
      problem:
        "Mid-market Indian companies spend ₹60–90L annually on fragmented BI tools and data engineers yet still make critical decisions on week-old spreadsheet exports.",
      solution:
        "Meshwork's no-code data pipeline builder with embedded GPT-4 querying lets any business analyst build live dashboards and AI reports in 4 hours, not 4 months.",
      revenueModel:
        "Annual SaaS contract ₹12–48L based on data volume + professional services for enterprise integrations (₹2–8L one-time) + marketplace connector fees.",
      founderName: "Aditya Bhatt",
      founderBrief:
        "Ex-Databricks enterprise architect (3 years, APAC region). IIT Kharagpur CS + Carnegie Mellon MSML. Previously at ThoughtWorks data practice. 1 prior B2B SaaS startup (acqui-hired by Freshworks).",
    },
  },
  {
    id: "8",
    name: "FinovateIN",
    initials: "FI",
    sectorColor: "#EC4899",
    sector: "FinTech",
    valuation: "₹95Cr",
    equityPct: 4.0,
    askPrice: "₹3,800",
    marketCap: "₹95Cr",
    showcase: {
      description:
        "FinovateIN is a neo-lending platform that uses alternative credit scoring — GST returns, UPI transaction history, and supply-chain data — to underwrite India's 6.3 crore MSME businesses locked out of formal credit. ₹840Cr disbursed, 0.8% NPA.",
      problem:
        "63 million Indian MSMEs are creditworthy but invisible to traditional banks because they lack ITRs, collateral, or 3-year financials, leaving a ₹25 lakh crore credit gap unaddressed.",
      solution:
        "FinovateIN's alternative credit engine makes lending decisions in 8 minutes using 1,400+ non-traditional data signals, enabling same-day disbursals for working capital up to ₹50L.",
      revenueModel:
        "Interest income (18–24% p.a.) + co-lending arrangement spread with 3 partner NBFCs + credit bureau data licensing to banks (₹12Cr ARR).",
      founderName: "Preethi Subramaniam",
      founderBrief:
        "Former RBI fintech officer, 8 years. CA + IIM Calcutta MBA. Co-founded after serving on MSME credit committee. India Forbes 30 Under 30 (Finance, 2023). Backed by Accel and Lightspeed.",
    },
  },
];

const MARKET_STATS = [
  { label: "Total Market Cap", value: "₹2,400Cr", icon: BarChart3, gold: true },
  { label: "Active Listings", value: "48", icon: Layers, gold: false },
  { label: "Trades Today", value: "127", icon: Activity, gold: false },
  { label: "Volume Today", value: "₹18.5Cr", icon: DollarSign, gold: true },
];

const SECTOR_COLORS: Record<string, string> = {
  FinTech: "bg-teal-500/20 text-teal-300 border-teal-500/30",
  HealthTech: "bg-red-500/20 text-red-300 border-red-500/30",
  EdTech: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  CleanTech: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  AgriTech: "bg-lime-500/20 text-lime-300 border-lime-500/30",
  DeepTech: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  "B2B SaaS": "bg-blue-500/20 text-blue-300 border-blue-500/30",
};

// ─── Helpers ────────────────────────────────────────────────────────────────

function getRatingColor(score: number): {
  bg: string;
  text: string;
  glow: string;
} {
  if (score >= 8)
    return {
      bg: "rgba(16,185,129,0.2)",
      text: "#10B981",
      glow: "rgba(16,185,129,0.5)",
    };
  if (score >= 6)
    return {
      bg: "rgba(234,179,8,0.2)",
      text: "#EAB308",
      glow: "rgba(234,179,8,0.5)",
    };
  if (score >= 4)
    return {
      bg: "rgba(249,115,22,0.2)",
      text: "#F97316",
      glow: "rgba(249,115,22,0.5)",
    };
  return {
    bg: "rgba(239,68,68,0.2)",
    text: "#EF4444",
    glow: "rgba(239,68,68,0.5)",
  };
}

const RATING_DIMS: { key: keyof StartupRating; label: string }[] = [
  { key: "traction", label: "Traction" },
  { key: "team", label: "Team" },
  { key: "market", label: "Market" },
  { key: "product", label: "Product" },
  { key: "funding", label: "Funding" },
];

// ─── Sub-components ──────────────────────────────────────────────────────────

function StartupLogo({
  initials,
  color,
  name,
}: { initials: string; color: string; name: string }) {
  return (
    <div
      className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0"
      style={{
        background: `linear-gradient(135deg, ${color}cc, ${color}44)`,
        border: `1px solid ${color}33`,
      }}
      aria-label={name}
    >
      {initials}
    </div>
  );
}

function RatingBadge({
  score,
  onClick,
}: { score: number; onClick: (e: React.MouseEvent) => void }) {
  const { bg, text, glow } = getRatingColor(score);
  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid="exchange.rating_badge"
      className="inline-flex items-center justify-center w-11 h-11 rounded-full font-bold text-sm transition-smooth hover:scale-110 cursor-pointer"
      style={{
        background: bg,
        color: text,
        border: `1.5px solid ${text}44`,
        boxShadow: `0 0 8px ${glow}`,
      }}
      aria-label={`Rating ${score}/10 — click for breakdown`}
    >
      {score.toFixed(1)}
    </button>
  );
}

function RatingBreakdownPopover({
  rating,
  name,
  anchorRef,
  onClose,
}: {
  rating: StartupRating;
  name: string;
  anchorRef: React.RefObject<HTMLTableCellElement | null>;
  onClose: () => void;
}) {
  const { text } = getRatingColor(rating.overallScore);
  return (
    <div
      className="absolute z-50 w-64 rounded-xl shadow-2xl p-4"
      style={{
        background: "rgba(15,20,35,0.97)",
        border: "1px solid rgba(255,255,255,0.12)",
        backdropFilter: "blur(16px)",
        top: anchorRef.current
          ? anchorRef.current.getBoundingClientRect().height + 4
          : 48,
        right: 0,
      }}
      data-ocid="exchange.rating_breakdown.popover"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-display font-bold text-foreground text-sm">
          {name} — Rating
        </span>
        <button
          type="button"
          onClick={onClose}
          data-ocid="exchange.rating_breakdown.close_button"
          className="text-muted-foreground hover:text-foreground transition-smooth"
          aria-label="Close breakdown"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      <div className="space-y-2">
        {RATING_DIMS.map(({ key, label }) => {
          const val = rating[key] as number;
          const { text: dimText } = getRatingColor(val);
          return (
            <div key={key} className="flex items-center gap-2">
              <span className="text-xs text-muted-foreground w-16 shrink-0">
                {label}
              </span>
              <div className="flex-1 score-meter">
                <div
                  className="score-meter-fill"
                  style={{ width: `${val * 10}%`, background: dimText }}
                />
              </div>
              <span
                className="text-xs font-semibold w-6 text-right"
                style={{ color: dimText }}
              >
                {val.toFixed(1)}
              </span>
            </div>
          );
        })}
      </div>

      <div
        className="mt-3 pt-3 flex items-center justify-between"
        style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
      >
        <span className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">
          Overall
        </span>
        <span
          className="font-display font-bold text-base"
          style={{ color: text }}
        >
          {rating.overallScore.toFixed(1)}/10
        </span>
      </div>
    </div>
  );
}

function RateStartupModal({
  listing,
  onClose,
  onSubmit,
}: {
  listing: EquityListing;
  onClose: () => void;
  onSubmit: (ratings: Record<string, number>) => void;
}) {
  const [scores, setScores] = useState<Record<string, number>>({
    traction: 5,
    team: 5,
    market: 5,
    product: 5,
    funding: 5,
  });

  const weighted =
    scores.traction * 0.25 +
    scores.team * 0.2 +
    scores.market * 0.2 +
    scores.product * 0.25 +
    scores.funding * 0.1;

  const { text: wColor } = getRatingColor(weighted);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(6px)" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.92 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-md rounded-2xl p-6 shadow-2xl"
        style={{
          background: "rgba(15,20,35,0.98)",
          border: "1px solid rgba(255,255,255,0.12)",
          backdropFilter: "blur(20px)",
        }}
        data-ocid="exchange.rate_startup.dialog"
      >
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-3">
            <StartupLogo
              initials={listing.initials}
              color={listing.sectorColor}
              name={listing.name}
            />
            <div>
              <h3 className="font-display font-bold text-foreground">
                {listing.name}
              </h3>
              <p className="text-xs text-muted-foreground">Rate this startup</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-ocid="exchange.rate_startup.close_button"
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/5 transition-smooth"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="space-y-4">
          {RATING_DIMS.map(({ key, label }) => {
            const val = scores[key as string] ?? 5;
            const { text: dimColor } = getRatingColor(val);
            const inputId = `rate-${key}`;
            return (
              <div key={key}>
                <div className="flex items-center justify-between mb-1.5">
                  <label
                    htmlFor={inputId}
                    className="text-xs font-semibold text-muted-foreground uppercase tracking-wider"
                  >
                    {label}
                  </label>
                  <span
                    className="text-xs font-bold"
                    style={{ color: dimColor }}
                  >
                    {val.toFixed(1)}
                  </span>
                </div>
                <input
                  id={inputId}
                  type="range"
                  min={0}
                  max={10}
                  step={0.5}
                  value={val}
                  data-ocid={`exchange.rate_startup.${key}_input`}
                  onChange={(e) =>
                    setScores((prev) => ({
                      ...prev,
                      [key as string]: Number.parseFloat(e.target.value),
                    }))
                  }
                  className="w-full h-2 rounded-full cursor-pointer accent-teal-400"
                  style={{ accentColor: dimColor }}
                />
              </div>
            );
          })}
        </div>

        <div
          className="mt-5 pt-4 flex items-center justify-between"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          <div>
            <p className="text-xs text-muted-foreground">Weighted Score</p>
            <p
              className="font-display font-bold text-lg"
              style={{ color: wColor }}
            >
              {weighted.toFixed(1)}/10
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onClose}
              data-ocid="exchange.rate_startup.cancel_button"
              className="px-4 py-2 rounded-lg text-sm font-semibold text-muted-foreground border border-white/10 hover:border-white/20 hover:text-foreground transition-smooth"
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={() => {
                onSubmit(scores);
                onClose();
              }}
              data-ocid="exchange.rate_startup.submit_button"
              className="px-5 py-2 rounded-lg text-sm font-bold text-white transition-smooth"
              style={{
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                boxShadow: "0 0 12px rgba(0,201,167,0.3)",
              }}
            >
              Submit Rating
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Showcase Modal ──────────────────────────────────────────────────────────

function ShowcaseModal({
  listing,
  onClose,
  onRateClick,
}: {
  listing: EquityListing;
  onClose: () => void;
  onRateClick: () => void;
}) {
  const { showcase } = listing;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)" }}
      onClick={onClose}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      role="presentation"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.93, y: 16 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
        className="w-full max-w-lg rounded-2xl overflow-hidden shadow-2xl"
        style={{
          background: "rgba(12,18,32,0.98)",
          border: "1px solid rgba(255,255,255,0.10)",
          backdropFilter: "blur(24px)",
        }}
        onClick={(e) => e.stopPropagation()}
        data-ocid="exchange.showcase.dialog"
      >
        {/* Gradient header */}
        <div
          className="px-6 py-5 relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${listing.sectorColor}33 0%, rgba(59,130,246,0.25) 60%, rgba(139,92,246,0.15) 100%)`,
            borderBottom: "1px solid rgba(255,255,255,0.08)",
          }}
        >
          {/* decorative blur circle */}
          <div
            className="absolute -top-8 -right-8 w-32 h-32 rounded-full blur-2xl pointer-events-none"
            style={{ background: `${listing.sectorColor}22` }}
          />
          <div className="flex items-start justify-between relative z-10">
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center text-base font-black text-white shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${listing.sectorColor}cc, ${listing.sectorColor}44)`,
                  border: `1.5px solid ${listing.sectorColor}55`,
                  boxShadow: `0 0 16px ${listing.sectorColor}33`,
                }}
              >
                {listing.initials}
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <h2 className="font-display font-black text-foreground text-lg leading-tight">
                    {listing.name}
                  </h2>
                  {listing.isTop && (
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded font-bold"
                      style={{
                        background: "rgba(255,212,59,0.18)",
                        color: "#FFD43B",
                        border: "1px solid rgba(255,212,59,0.35)",
                      }}
                    >
                      TOP PICK
                    </span>
                  )}
                  <span
                    className="text-[10px] px-2 py-0.5 rounded-full font-semibold border"
                    style={{
                      background: `${listing.sectorColor}18`,
                      color: listing.sectorColor,
                      borderColor: `${listing.sectorColor}40`,
                    }}
                  >
                    {listing.sector}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Valuation:{" "}
                  <span className="font-bold" style={{ color: "#FFD43B" }}>
                    {listing.valuation}
                  </span>{" "}
                  · Equity: {listing.equityPct}% · Ask: {listing.askPrice}
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              data-ocid="exchange.showcase.close_button"
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/10 transition-smooth shrink-0"
              aria-label="Close showcase"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* Brief Description */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-2">
              About
            </p>
            <p className="text-sm text-foreground/85 leading-relaxed">
              {showcase.description}
            </p>
          </div>

          {/* Problem & Solution */}
          <div className="grid grid-cols-1 gap-3">
            <div
              className="rounded-xl p-4 border"
              style={{
                background: "rgba(239,68,68,0.06)",
                borderColor: "rgba(239,68,68,0.20)",
              }}
            >
              <div className="flex items-center gap-1.5 mb-2">
                <div
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: "#EF4444" }}
                />
                <p className="text-[10px] font-bold uppercase tracking-widest text-red-400">
                  Problem
                </p>
              </div>
              <p className="text-sm font-semibold text-foreground leading-snug">
                {showcase.problem}
              </p>
            </div>
            <div
              className="rounded-xl p-4 border"
              style={{
                background: "rgba(0,201,167,0.06)",
                borderColor: "rgba(0,201,167,0.20)",
              }}
            >
              <div className="flex items-center gap-1.5 mb-2">
                <div
                  className="w-1.5 h-1.5 rounded-full shrink-0"
                  style={{ background: "#00C9A7" }}
                />
                <p className="text-[10px] font-bold uppercase tracking-widest text-teal-400">
                  Solution
                </p>
              </div>
              <p className="text-sm font-semibold text-foreground leading-snug">
                {showcase.solution}
              </p>
            </div>
          </div>

          {/* Revenue Model */}
          <div
            className="rounded-xl p-4 border"
            style={{
              background: "rgba(255,212,59,0.05)",
              borderColor: "rgba(255,212,59,0.18)",
            }}
          >
            <div className="flex items-center gap-1.5 mb-2">
              <Zap
                className="w-3.5 h-3.5 shrink-0"
                style={{ color: "#FFD43B" }}
              />
              <p className="text-[10px] font-bold uppercase tracking-widest text-yellow-400">
                Revenue Model
              </p>
            </div>
            <p className="text-sm text-foreground/85 leading-relaxed">
              {showcase.revenueModel}
            </p>
          </div>

          {/* Founder Brief */}
          <div
            className="rounded-xl p-4 border"
            style={{
              background: "rgba(139,92,246,0.06)",
              borderColor: "rgba(139,92,246,0.20)",
            }}
          >
            <p className="text-[10px] font-bold uppercase tracking-widest text-purple-400 mb-2">
              Founder Brief
            </p>
            <div className="flex items-start gap-3">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black text-white shrink-0"
                style={{
                  background: `linear-gradient(135deg, ${listing.sectorColor}cc, #8B5CF6aa)`,
                }}
              >
                {showcase.founderName
                  .split(" ")
                  .map((n) => n[0])
                  .join("")
                  .slice(0, 2)}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-foreground">
                  {showcase.founderName}
                </p>
                <p className="text-xs text-foreground/75 leading-relaxed mt-0.5">
                  {showcase.founderBrief}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Footer actions */}
        <div
          className="px-6 py-4 flex items-center justify-between gap-3"
          style={{ borderTop: "1px solid rgba(255,255,255,0.07)" }}
        >
          <button
            type="button"
            onClick={onClose}
            data-ocid="exchange.showcase.cancel_button"
            className="px-4 py-2 rounded-lg text-sm font-semibold text-muted-foreground border border-white/10 hover:border-white/20 hover:text-foreground transition-smooth"
          >
            Close
          </button>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                onRateClick();
              }}
              data-ocid="exchange.showcase.rate_startup_button"
              className="flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold text-white transition-smooth hover:scale-[1.03] active:scale-[0.97]"
              style={{
                background: "linear-gradient(135deg, #8B5CF6, #6366F1)",
                boxShadow: "0 0 14px rgba(139,92,246,0.35)",
              }}
            >
              <Star className="w-3.5 h-3.5" />
              Rate This Startup
            </button>
            <button
              type="button"
              data-ocid="exchange.showcase.request_meeting_button"
              className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-bold text-white transition-smooth"
              style={{
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                boxShadow: "0 0 16px rgba(0,201,167,0.3)",
              }}
            >
              <Phone className="w-3.5 h-3.5" />
              Request Meeting
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Exchange Row ────────────────────────────────────────────────────────────

function ExchangeRow({
  listing,
  index,
  rating,
}: {
  listing: EquityListing;
  index: number;
  rating?: StartupRating;
}) {
  const [watchlisted, setWatchlisted] = useState(false);
  const [showBreakdown, setShowBreakdown] = useState(false);
  const [showRateModal, setShowRateModal] = useState(false);
  const [showShowcase, setShowShowcase] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [userRating, setUserRating] = useState<StartupRating | undefined>(
    rating,
  );
  const tdRef = useRef<HTMLTableCellElement>(null);

  const activeRating = userRating ?? rating;

  return (
    <>
      <motion.tr
        initial={{ opacity: 0, x: -16 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.35, delay: index * 0.06 }}
        className="border-b border-white/[0.06] hover:bg-white/[0.03] transition-smooth relative group"
        data-ocid={`exchange.item.${index + 1}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Startup */}
        <td className="px-4 py-4">
          <div className="flex items-center gap-3">
            <StartupLogo
              initials={listing.initials}
              color={listing.sectorColor}
              name={listing.name}
            />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-display font-bold text-foreground text-sm">
                  {listing.name}
                </span>
                {listing.isTop && (
                  <span
                    className="text-xs px-1.5 py-0.5 rounded font-semibold"
                    style={{
                      background: "rgba(255,212,59,0.15)",
                      color: "#FFD43B",
                      border: "1px solid rgba(255,212,59,0.3)",
                    }}
                  >
                    TOP
                  </span>
                )}
              </div>
              <span
                className={`inline-flex items-center px-2 py-0.5 mt-0.5 rounded-full text-xs font-medium border ${SECTOR_COLORS[listing.sector] ?? "bg-muted/30 text-muted-foreground border-white/10"}`}
              >
                {listing.sector}
              </span>
            </div>
          </div>
        </td>

        {/* Showcase */}
        <td className="px-4 py-4 text-center">
          <button
            type="button"
            onClick={() => setShowShowcase(true)}
            data-ocid={`exchange.showcase_button.${index + 1}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold text-white transition-smooth hover:scale-[1.05] active:scale-[0.97] whitespace-nowrap"
            style={{
              background: `linear-gradient(135deg, ${listing.sectorColor}cc, #3B82F6cc)`,
              boxShadow: `0 2px 10px ${listing.sectorColor}30`,
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                `0 4px 16px ${listing.sectorColor}50`;
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLButtonElement).style.boxShadow =
                `0 2px 10px ${listing.sectorColor}30`;
            }}
          >
            <Eye className="w-3 h-3" />
            Showcase
          </button>
        </td>

        {/* Valuation */}
        <td className="px-4 py-4 text-right">
          <span className="text-sm font-semibold" style={{ color: "#FFD43B" }}>
            {listing.valuation}
          </span>
        </td>

        {/* Equity % */}
        <td className="px-4 py-4 text-right">
          <span className="text-sm text-foreground font-medium">
            {listing.equityPct}%
          </span>
        </td>

        {/* Ask Price */}
        <td className="px-4 py-4 text-right">
          <span className="text-sm font-bold text-foreground">
            {listing.askPrice}
          </span>
          <span className="text-xs text-muted-foreground block">/unit</span>
        </td>

        {/* Rating */}
        <td className="px-4 py-4 text-center relative" ref={tdRef}>
          {activeRating ? (
            <div className="flex flex-col items-center gap-1 relative">
              <RatingBadge
                score={activeRating.overallScore}
                onClick={(e) => {
                  e.stopPropagation();
                  setShowBreakdown((v) => !v);
                }}
              />
              <AnimatePresence>
                {showBreakdown && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.95 }}
                    transition={{ duration: 0.18 }}
                    className="absolute top-full mt-1 right-0 z-50"
                    style={{ minWidth: 260 }}
                  >
                    <RatingBreakdownPopover
                      rating={activeRating}
                      name={listing.name}
                      anchorRef={tdRef}
                      onClose={() => setShowBreakdown(false)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <span className="text-xs text-muted-foreground italic">
              No rating
            </span>
          )}
        </td>

        {/* Actions */}
        <td className="px-4 py-4">
          <div className="flex items-center gap-2 justify-end">
            {/* Rate button — visible on hover */}
            <AnimatePresence>
              {isHovered && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.15 }}
                  type="button"
                  onClick={() => setShowRateModal(true)}
                  data-ocid={`exchange.rate_button.${index + 1}`}
                  className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-smooth border border-yellow-400/40 bg-yellow-400/10 text-yellow-400 hover:bg-yellow-400/20 whitespace-nowrap"
                  aria-label="Rate this startup"
                >
                  <Star className="w-3 h-3" />
                  Rate
                </motion.button>
              )}
            </AnimatePresence>

            <button
              type="button"
              onClick={() => setWatchlisted((w) => !w)}
              data-ocid={`exchange.watchlist_button.${index + 1}`}
              className={`p-2 rounded-lg transition-smooth border ${
                watchlisted
                  ? "border-yellow-500/50 text-yellow-400"
                  : "border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20"
              }`}
              aria-label="Watchlist"
            >
              <Eye className="w-4 h-4" />
            </button>
            <button
              type="button"
              data-ocid={`exchange.invest_button.${index + 1}`}
              className="px-4 py-2 rounded-lg text-sm font-bold text-white transition-smooth whitespace-nowrap"
              style={{
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                boxShadow: "0 0 12px rgba(0,201,167,0.3)",
              }}
            >
              Invest
            </button>
            <button
              type="button"
              data-ocid={`exchange.discuss_button.${index + 1}`}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-semibold transition-smooth whitespace-nowrap border border-teal-400/40 bg-teal-400/10 text-teal-400 hover:bg-teal-400/20"
            >
              <Phone className="w-3.5 h-3.5" />
              Discuss over call
            </button>
          </div>
        </td>
      </motion.tr>

      {/* Rate startup modal */}
      <AnimatePresence>
        {showRateModal && (
          <RateStartupModal
            listing={listing}
            onClose={() => setShowRateModal(false)}
            onSubmit={(scores) => {
              const overall =
                scores.traction * 0.25 +
                scores.team * 0.2 +
                scores.market * 0.2 +
                scores.product * 0.25 +
                scores.funding * 0.1;
              setUserRating({
                startupId: listing.id,
                traction: scores.traction,
                team: scores.team,
                market: scores.market,
                product: scores.product,
                funding: scores.funding,
                overallScore: Number.parseFloat(overall.toFixed(1)),
              });
            }}
          />
        )}
      </AnimatePresence>

      {/* Showcase modal */}
      <AnimatePresence>
        {showShowcase && (
          <ShowcaseModal
            listing={listing}
            onClose={() => setShowShowcase(false)}
            onRateClick={() => {
              setShowShowcase(false);
              setShowRateModal(true);
            }}
          />
        )}
      </AnimatePresence>
    </>
  );
}

// ─── Main Page ───────────────────────────────────────────────────────────────

export default function Exchange() {
  const [activeTab, setActiveTab] = useState<
    "live-listing" | "equity-dilution" | "ask-price" | "reports"
  >("live-listing");

  // Filter/sort state
  const [searchQuery, setSearchQuery] = useState("");
  const [sortOption, setSortOption] = useState<SortOption>("default");
  const [activeSector, setActiveSector] = useState<string>("All");
  const [showSortDropdown, setShowSortDropdown] = useState(false);

  // Legacy sort for rating column header toggle (kept for header button compat)
  const [sortDir, setSortDir] = useState<SortDir>(null);

  const TABS = [
    { id: "live-listing" as const, label: "Live Listing" },
    { id: "equity-dilution" as const, label: "Equity Dilution" },
    { id: "ask-price" as const, label: "Ask Price" },
    { id: "reports" as const, label: "Reports" },
  ];

  const SORT_OPTIONS: { value: SortOption; label: string }[] = [
    { value: "default", label: "Default Order" },
    { value: "rating-desc", label: "Highest Rated" },
    { value: "rating-asc", label: "Lowest Rated" },
    { value: "valuation-desc", label: "Highest Valuation" },
    { value: "valuation-asc", label: "Lowest Valuation" },
    { value: "ask-desc", label: "Highest Ask Price" },
    { value: "ask-asc", label: "Lowest Ask Price" },
  ];

  // Derived visible listings (search + sector filter + sort) — all real-time
  const visibleListings = useMemo(() => {
    let result = [...LISTINGS];

    // 1. Search filter
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.sector.toLowerCase().includes(q),
      );
    }

    // 2. Sector filter
    if (activeSector !== "All") {
      result = result.filter((l) => l.sector === activeSector);
    }

    // 3. Sort — dropdown takes precedence, rating column toggle is fallback
    const activeSortOption: SortOption =
      sortOption !== "default"
        ? sortOption
        : sortDir
          ? sortDir === "desc"
            ? "rating-desc"
            : "rating-asc"
          : "default";

    switch (activeSortOption) {
      case "rating-desc":
        result.sort(
          (a, b) =>
            (RATINGS[b.id]?.overallScore ?? 0) -
            (RATINGS[a.id]?.overallScore ?? 0),
        );
        break;
      case "rating-asc":
        result.sort(
          (a, b) =>
            (RATINGS[a.id]?.overallScore ?? 0) -
            (RATINGS[b.id]?.overallScore ?? 0),
        );
        break;
      case "valuation-desc":
        result.sort(
          (a, b) => parseValuation(b.valuation) - parseValuation(a.valuation),
        );
        break;
      case "valuation-asc":
        result.sort(
          (a, b) => parseValuation(a.valuation) - parseValuation(b.valuation),
        );
        break;
      case "ask-desc":
        result.sort(
          (a, b) => parseAskPrice(b.askPrice) - parseAskPrice(a.askPrice),
        );
        break;
      case "ask-asc":
        result.sort(
          (a, b) => parseAskPrice(a.askPrice) - parseAskPrice(b.askPrice),
        );
        break;
      default:
        break;
    }

    return result;
  }, [searchQuery, activeSector, sortOption, sortDir]);

  function toggleSort() {
    setSortDir((prev) =>
      prev === null ? "desc" : prev === "desc" ? "asc" : null,
    );
    // When using the column header toggle, reset dropdown sort to default
    setSortOption("default");
  }

  const activeSortLabel =
    SORT_OPTIONS.find((o) => o.value === sortOption)?.label ?? "Sort by";

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative overflow-hidden py-14 px-6">
        <div className="hero-gradient absolute inset-0 pointer-events-none" />
        <div className="max-w-6xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-semibold text-primary mb-4">
              <BarChart3 className="w-3.5 h-3.5" />
              Exchange
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              <span className="text-foreground">Trade Equity in </span>
              <GradientText>India&apos;s Next Unicorns</GradientText>
            </h1>
            <p className="text-muted-foreground max-w-xl mx-auto text-lg leading-relaxed">
              Discover, invest, and trade fractional equity in India's
              fastest-growing startups. Transparent. Verified. Decentralized.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 pb-16 space-y-8">
        {/* Disclaimer */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          data-ocid="exchange.disclaimer.panel"
          className="flex items-start gap-3 px-4 py-3 rounded-xl border"
          style={{
            background: "rgba(255,212,59,0.07)",
            borderColor: "rgba(255,212,59,0.25)",
          }}
        >
          <Info
            className="w-5 h-5 shrink-0 mt-0.5"
            style={{ color: "#FFD43B" }}
          />
          <p className="text-sm" style={{ color: "#FFD43B" }}>
            <strong>Demo purposes only.</strong> All equity listings and
            valuations shown are simulated for demonstration. INQXN does not
            facilitate actual securities trading. Consult a SEBI-registered
            advisor before making real investment decisions.
          </p>
        </motion.div>

        {/* Market Stats */}
        <div
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          data-ocid="exchange.stats.section"
        >
          {MARKET_STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
            >
              <GlassCard className="p-4 text-center">
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center mx-auto mb-2"
                  style={{
                    background: stat.gold
                      ? "rgba(255,212,59,0.15)"
                      : "rgba(0,201,167,0.12)",
                  }}
                >
                  <stat.icon
                    className="w-5 h-5"
                    style={{ color: stat.gold ? "#FFD43B" : "#00C9A7" }}
                  />
                </div>
                <p
                  className="text-xl font-display font-bold"
                  style={{ color: stat.gold ? "#FFD43B" : undefined }}
                >
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {stat.label}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>

        {/* Tab Bar */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="flex items-center gap-2 flex-wrap"
          data-ocid="exchange.tabs"
        >
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              data-ocid={`exchange.tab.${tab.id}`}
              className={`px-4 py-2 rounded-full text-sm font-semibold transition-smooth border ${
                activeTab === tab.id
                  ? "border-transparent text-white"
                  : "border-white/10 text-muted-foreground hover:text-foreground hover:border-white/20 glass-card"
              }`}
              style={
                activeTab === tab.id
                  ? {
                      background: "linear-gradient(90deg, #00C9A7, #0099FF)",
                      boxShadow: "0 0 16px rgba(0,201,167,0.3)",
                    }
                  : {}
              }
            >
              {tab.label}
            </button>
          ))}
          <button
            type="button"
            data-ocid="exchange.create_listing_button"
            className="shrink-0 h-8 px-3 font-semibold text-xs rounded-full border border-teal-400/40 bg-teal-400/10 text-teal-400 hover:bg-teal-400/20 flex items-center gap-1 ml-auto transition-smooth"
          >
            <Plus className="w-3.5 h-3.5" />
            Create Listing
          </button>
        </motion.div>

        {/* Tab Content */}
        {activeTab === "live-listing" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.3 }}
          >
            <GlassCard className="overflow-hidden">
              <div className="px-6 py-4 border-b border-white/[0.08] flex items-center justify-between">
                <h2 className="font-display font-bold text-foreground text-lg">
                  Live Listings
                </h2>
                <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-semibold">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  Market Open
                </span>
              </div>

              {/* ── Filter / Search / Sort bar ── */}
              <div
                className="px-6 py-4 border-b border-white/[0.06] space-y-3"
                data-ocid="exchange.filter_bar"
              >
                {/* Row 1: search + sort dropdown */}
                <div className="flex flex-col sm:flex-row gap-3">
                  {/* Search */}
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search by startup name or sector…"
                      data-ocid="exchange.search_input"
                      className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl text-foreground placeholder:text-muted-foreground/60 outline-none focus:border-teal-500/60 focus:ring-1 focus:ring-teal-500/30 transition-smooth"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.10)",
                        backdropFilter: "blur(8px)",
                      }}
                    />
                    {searchQuery && (
                      <button
                        type="button"
                        onClick={() => setSearchQuery("")}
                        aria-label="Clear search"
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-smooth"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {/* Sort dropdown */}
                  <div className="relative shrink-0">
                    <button
                      type="button"
                      onClick={() => setShowSortDropdown((v) => !v)}
                      data-ocid="exchange.sort_select"
                      className="flex items-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-xl transition-smooth whitespace-nowrap"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border:
                          sortOption !== "default"
                            ? "1px solid rgba(0,201,167,0.45)"
                            : "1px solid rgba(255,255,255,0.10)",
                        backdropFilter: "blur(8px)",
                        color: sortOption !== "default" ? "#00C9A7" : undefined,
                      }}
                    >
                      <Filter className="w-3.5 h-3.5" />
                      {activeSortLabel}
                      <ChevronDown
                        className={`w-3.5 h-3.5 transition-transform ${showSortDropdown ? "rotate-180" : ""}`}
                      />
                    </button>

                    <AnimatePresence>
                      {showSortDropdown && (
                        <motion.div
                          initial={{ opacity: 0, y: -6, scale: 0.96 }}
                          animate={{ opacity: 1, y: 0, scale: 1 }}
                          exit={{ opacity: 0, y: -6, scale: 0.96 }}
                          transition={{ duration: 0.15 }}
                          className="absolute right-0 top-full mt-1.5 z-40 w-52 rounded-xl shadow-2xl overflow-hidden"
                          style={{
                            background: "rgba(12,18,32,0.98)",
                            border: "1px solid rgba(255,255,255,0.12)",
                            backdropFilter: "blur(20px)",
                          }}
                          data-ocid="exchange.sort_dropdown"
                        >
                          {SORT_OPTIONS.map((opt) => (
                            <button
                              key={opt.value}
                              type="button"
                              onClick={() => {
                                setSortOption(opt.value);
                                setSortDir(null);
                                setShowSortDropdown(false);
                              }}
                              data-ocid={`exchange.sort_option.${opt.value}`}
                              className="w-full text-left px-4 py-2.5 text-sm transition-smooth hover:bg-white/[0.06] flex items-center justify-between"
                              style={{
                                color:
                                  sortOption === opt.value
                                    ? "#00C9A7"
                                    : undefined,
                              }}
                            >
                              {opt.label}
                              {sortOption === opt.value && (
                                <span
                                  className="w-1.5 h-1.5 rounded-full"
                                  style={{ background: "#00C9A7" }}
                                />
                              )}
                            </button>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                {/* Row 2: sector filter chips */}
                <div
                  className="flex items-center gap-2 flex-wrap"
                  data-ocid="exchange.sector_filter"
                >
                  <button
                    type="button"
                    onClick={() => setActiveSector("All")}
                    data-ocid="exchange.sector_chip.all"
                    className="px-3 py-1 rounded-full text-xs font-semibold border transition-smooth"
                    style={
                      activeSector === "All"
                        ? {
                            background:
                              "linear-gradient(90deg,#00C9A7,#0099FF)",
                            borderColor: "transparent",
                            color: "#fff",
                            boxShadow: "0 0 10px rgba(0,201,167,0.3)",
                          }
                        : {
                            background: "rgba(255,255,255,0.04)",
                            borderColor: "rgba(255,255,255,0.10)",
                            color: "var(--muted-foreground)",
                          }
                    }
                  >
                    All Sectors
                  </button>
                  {ALL_SECTORS.map((sector) => (
                    <button
                      key={sector}
                      type="button"
                      onClick={() =>
                        setActiveSector(
                          activeSector === sector ? "All" : sector,
                        )
                      }
                      data-ocid={`exchange.sector_chip.${sector.toLowerCase().replace(/\s+/g, "_")}`}
                      className="px-3 py-1 rounded-full text-xs font-semibold border transition-smooth"
                      style={
                        activeSector === sector
                          ? {
                              background: `${SECTOR_COLORS[sector]?.split(" ")[0] ?? "rgba(0,201,167,0.2)"}`,
                              borderColor: "transparent",
                              color: "#fff",
                            }
                          : {
                              background: "rgba(255,255,255,0.04)",
                              borderColor: "rgba(255,255,255,0.10)",
                              color: "var(--muted-foreground)",
                            }
                      }
                    >
                      {sector}
                    </button>
                  ))}
                </div>

                {/* Active filter summary */}
                {(searchQuery || activeSector !== "All") && (
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>
                      Showing{" "}
                      <strong className="text-foreground">
                        {visibleListings.length}
                      </strong>{" "}
                      of {LISTINGS.length} listings
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery("");
                        setActiveSector("All");
                        setSortOption("default");
                      }}
                      className="text-teal-400 hover:text-teal-300 font-semibold transition-smooth"
                      data-ocid="exchange.clear_filters_button"
                    >
                      Clear all
                    </button>
                  </div>
                )}
              </div>

              <div className="overflow-x-auto">
                <table className="w-full" data-ocid="exchange.table">
                  <thead>
                    <tr className="border-b border-white/[0.06]">
                      {/* Startup column */}
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-left">
                        Startup
                      </th>

                      {/* Showcase column */}
                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-center">
                        <span
                          className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold"
                          style={{
                            background: "rgba(0,201,167,0.12)",
                            color: "#00C9A7",
                            border: "1px solid rgba(0,201,167,0.25)",
                          }}
                        >
                          <Eye className="w-3 h-3" />
                          Showcase
                        </span>
                      </th>

                      {/* Other sortable columns */}
                      {["Valuation", "Equity %", "Ask Price"].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right"
                        >
                          {h}
                        </th>
                      ))}

                      {/* Sortable Rating column */}
                      <th className="px-4 py-3 text-center">
                        <button
                          type="button"
                          onClick={toggleSort}
                          data-ocid="exchange.rating_sort_button"
                          className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-muted-foreground hover:text-foreground transition-smooth mx-auto"
                          aria-label={`Sort by rating ${sortDir === "asc" ? "descending" : "ascending"}`}
                        >
                          Rating
                          {sortDir === "desc" && (
                            <ChevronDown className="w-3 h-3 text-teal-400" />
                          )}
                          {sortDir === "asc" && (
                            <ChevronUp className="w-3 h-3 text-teal-400" />
                          )}
                          {sortDir === null && (
                            <span className="flex flex-col">
                              <ChevronUp className="w-2.5 h-2.5 opacity-40" />
                              <ChevronDown className="w-2.5 h-2.5 opacity-40 -mt-1" />
                            </span>
                          )}
                        </button>
                      </th>

                      <th className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleListings.length > 0 ? (
                      visibleListings.map((listing, i) => (
                        <ExchangeRow
                          key={listing.id}
                          listing={listing}
                          index={i}
                          rating={RATINGS[listing.id]}
                        />
                      ))
                    ) : (
                      <tr>
                        <td
                          colSpan={7}
                          className="px-6 py-12 text-center"
                          data-ocid="exchange.table.empty_state"
                        >
                          <div className="flex flex-col items-center gap-2">
                            <Search className="w-8 h-8 text-muted-foreground/40" />
                            <p className="text-sm font-semibold text-muted-foreground">
                              No listings match your filters
                            </p>
                            <button
                              type="button"
                              onClick={() => {
                                setSearchQuery("");
                                setActiveSector("All");
                              }}
                              className="text-xs text-teal-400 hover:text-teal-300 font-semibold transition-smooth mt-1"
                            >
                              Clear filters
                            </button>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>

              <div className="px-6 py-4 border-t border-white/[0.06] text-center">
                <button
                  type="button"
                  data-ocid="exchange.load_more_button"
                  className="text-sm text-primary hover:text-foreground transition-smooth font-semibold"
                >
                  View all 48 listings →
                </button>
              </div>
            </GlassCard>
          </motion.div>
        )}

        {activeTab === "equity-dilution" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            data-ocid="exchange.equity_dilution.panel"
          >
            <GlassCard className="p-8 text-center">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: "rgba(0,201,167,0.12)" }}
              >
                <Layers className="w-7 h-7" style={{ color: "#00C9A7" }} />
              </div>
              <h3 className="font-display font-bold text-foreground text-xl mb-2">
                Equity Dilution Analysis
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Track how equity is distributed across funding rounds.
              </p>
            </GlassCard>
          </motion.div>
        )}

        {activeTab === "ask-price" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            data-ocid="exchange.ask_price.panel"
          >
            <GlassCard className="p-8 text-center">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: "rgba(0,153,255,0.12)" }}
              >
                <TrendingUp className="w-7 h-7" style={{ color: "#0099FF" }} />
              </div>
              <h3 className="font-display font-bold text-foreground text-xl mb-2">
                Ask Price Tracker
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Monitor real-time ask prices for all listed startups.
              </p>
            </GlassCard>
          </motion.div>
        )}

        {activeTab === "reports" && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            data-ocid="exchange.reports.panel"
          >
            <GlassCard className="p-8 text-center">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4"
                style={{ background: "rgba(255,212,59,0.12)" }}
              >
                <BarChart3 className="w-7 h-7" style={{ color: "#FFD43B" }} />
              </div>
              <h3 className="font-display font-bold text-foreground text-xl mb-2">
                Exchange Reports
              </h3>
              <p className="text-muted-foreground max-w-md mx-auto">
                Access detailed reports, performance analytics, and investment
                summaries.
              </p>
            </GlassCard>
          </motion.div>
        )}
      </div>
    </div>
  );
}
