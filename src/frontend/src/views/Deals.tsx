import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BadgeCheck,
  Briefcase,
  CheckCircle2,
  ChevronRight,
  Eye,
  FileText,
  Filter,
  Handshake,
  Lock,
  Search,
  Shield,
  TrendingUp,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { GlassCard } from "../components/GlassCard";
import { GradientText } from "../components/GradientText";

// ─── Types ────────────────────────────────────────────────────────────────────

type DealStatus = "Open" | "In Discussion" | "Term Sheet" | "Closed";
type DetailTab = "overview" | "financials" | "team" | "due_diligence";

interface DealFounder {
  name: string;
  role: string;
  bio: string;
}

interface Deal {
  id: number;
  startup: string;
  sector: string;
  stage: string;
  ask: string;
  askCr: number;
  equity: string;
  valuation: string;
  useOfFunds: string;
  traction: string;
  team: DealFounder[];
  description: string;
  problem: string;
  solution: string;
  revenueModel: string;
  status: DealStatus;
  investorsMatched: number;
  views: number;
  responseRate: string;
  arr: string;
  momGrowth: string;
  users: string;
  preMoney: string;
  existingInvestors: string;
  capTableNotes: string;
  kyc: boolean;
}

// ─── Demo Data ────────────────────────────────────────────────────────────────

const DEMO_DEALS: Deal[] = [
  {
    id: 1,
    startup: "FinFlux AI",
    sector: "FinTech",
    stage: "Seed",
    ask: "₹3.5 Cr",
    askCr: 3.5,
    equity: "12%",
    valuation: "₹29 Cr",
    useOfFunds: "Product dev 50% · GTM 30% · Hiring 20%",
    traction: "8,200 waitlist users, ₹12L MRR, 3 LOIs from NBFCs",
    team: [
      {
        name: "Rahul Kapoor",
        role: "CEO & Co-founder",
        bio: "IIT Bombay, ex-Paytm PM",
      },
      {
        name: "Sneha Iyer",
        role: "CTO & Co-founder",
        bio: "IIT Delhi, ex-PhonePe",
      },
    ],
    description:
      "AI-driven credit scoring platform for India's 200M gig economy workers who lack formal credit history.",
    problem:
      "Gig workers are excluded from formal credit due to absence of traditional income proof.",
    solution:
      "Alternative data (UPI, delivery apps, GST) + ML model to compute creditworthiness in real-time.",
    revenueModel: "SaaS licensing to NBFCs and FinTechs; ₹2–5 per credit pull.",
    status: "Open",
    investorsMatched: 7,
    views: 482,
    responseRate: "34%",
    arr: "₹1.44 Cr",
    momGrowth: "18%",
    users: "8,200",
    preMoney: "₹25.5 Cr",
    existingInvestors: "Angle Investor — Bootstrapped",
    capTableNotes: "Clean cap table, 2 ESOP holders",
    kyc: true,
  },
  {
    id: 2,
    startup: "MedNext Health",
    sector: "HealthTech",
    stage: "Series A",
    ask: "₹18 Cr",
    askCr: 18,
    equity: "15%",
    valuation: "₹120 Cr",
    useOfFunds: "Tech infra 40% · Sales 35% · Compliance 25%",
    traction: "500K MAU, ₹42L MRR, 8 hospital partnerships",
    team: [
      {
        name: "Dr. Aman Gupta",
        role: "CEO & Founder",
        bio: "AIIMS + IIM Ahmedabad, ex-Apollo",
      },
      { name: "Vikrant Sharma", role: "CTO", bio: "IIT Kharagpur, ex-1mg" },
    ],
    description:
      "Preventive healthcare platform connecting patients, doctors, and diagnostics labs in tier 2/3 cities.",
    problem:
      "70% of India's 800M rural population has no access to specialist care within 50km.",
    solution:
      "Teleconsultation + at-home diagnostics + AI triage — all under ₹200 per session.",
    revenueModel:
      "Subscription ₹299/mo · Per-consultation 20% commission · Lab kit margin",
    status: "In Discussion",
    investorsMatched: 12,
    views: 1340,
    responseRate: "58%",
    arr: "₹5.04 Cr",
    momGrowth: "23%",
    users: "500K",
    preMoney: "₹102 Cr",
    existingInvestors: "Blume Ventures (Seed, ₹2.5 Cr)",
    capTableNotes: "ESOP pool 12%, clean structure",
    kyc: true,
  },
  {
    id: 3,
    startup: "AgriPulse",
    sector: "AgriTech",
    stage: "Series A",
    ask: "₹22 Cr",
    askCr: 22,
    equity: "14%",
    valuation: "₹157 Cr",
    useOfFunds: "IoT hardware 45% · R&D 30% · Distribution 25%",
    traction: "12,000 farmers onboarded, ₹31L MRR, 3 state govt pilots",
    team: [
      {
        name: "Arjun Patel",
        role: "CEO & Founder",
        bio: "IIT Madras + ICAR, ex-Mahindra Agri",
      },
      { name: "Kavya Reddy", role: "CTO", bio: "IIT Hyderabad, ex-CropIn" },
    ],
    description:
      "IoT + AI platform providing precision farming insights to smallholder farmers in Gujarat and MP.",
    problem:
      "Indian farmers lose 35% yield annually due to poor soil/water management and late pest detection.",
    solution:
      "Solar-powered IoT sensors + satellite data + regional language app for actionable farming decisions.",
    revenueModel:
      "Device sale + ₹499/season subscription + government subsidy pass-through",
    status: "Term Sheet",
    investorsMatched: 5,
    views: 892,
    responseRate: "62%",
    arr: "₹3.72 Cr",
    momGrowth: "31%",
    users: "12,000",
    preMoney: "₹135 Cr",
    existingInvestors: "Omnivore Partners (₹3 Cr)",
    capTableNotes: "ESOP 8%, Founders retain 72%",
    kyc: true,
  },
  {
    id: 4,
    startup: "EdSpark",
    sector: "EdTech",
    stage: "Pre-Seed",
    ask: "₹1.2 Cr",
    askCr: 1.2,
    equity: "18%",
    valuation: "₹6.7 Cr",
    useOfFunds: "Content 60% · Tech 25% · Marketing 15%",
    traction: "28,000 users, ₹2.8L MRR, Blume pre-seed backed",
    team: [
      {
        name: "Priya Menon",
        role: "CEO & Co-founder",
        bio: "Ex-IAS, IIT Roorkee alumna",
      },
      { name: "Karan Bhatia", role: "CPO", bio: "NIT Trichy, ex-BYJU'S" },
    ],
    description:
      "Skill-based assessment and certification platform for India's 50M job-seeking youth.",
    problem:
      "80% of Indian graduates are unemployable — degrees don't signal job readiness.",
    solution:
      "Verified micro-skill badges + employer integration + job placement portal.",
    revenueModel:
      "B2B employer hiring subscriptions · B2C ₹199 certification fee · B2G state skilling",
    status: "Open",
    investorsMatched: 3,
    views: 218,
    responseRate: "22%",
    arr: "₹0.34 Cr",
    momGrowth: "14%",
    users: "28,000",
    preMoney: "₹5.5 Cr",
    existingInvestors: "Blume Ventures (Pre-seed, ₹0.8 Cr)",
    capTableNotes: "Simple SAFE structure",
    kyc: true,
  },
  {
    id: 5,
    startup: "CollabOS",
    sector: "SaaS",
    stage: "Seed",
    ask: "₹5 Cr",
    askCr: 5,
    equity: "10%",
    valuation: "₹50 Cr",
    useOfFunds: "Engineering 55% · Sales 30% · Ops 15%",
    traction: "120 paid teams, ₹8.4L MRR, 94 NPS",
    team: [
      {
        name: "Rohan Desai",
        role: "CEO & Co-founder",
        bio: "Ex-Notion, IIM Bangalore",
      },
      { name: "Tanvi Joshi", role: "CTO", bio: "Ex-Freshworks, IIT Bombay" },
    ],
    description:
      "All-in-one collaboration OS for Indian remote-first startups — docs, projects, and communication.",
    problem:
      "Indian startups use 5+ fragmented tools with no India-specific compliance or INR pricing.",
    solution:
      "Single workspace with GST billing, INR pricing, local data residency, and vernacular UI.",
    revenueModel: "₹499/user/month SaaS; annual contracts for 50+ seat teams",
    status: "Closed",
    investorsMatched: 9,
    views: 1102,
    responseRate: "71%",
    arr: "₹1.0 Cr",
    momGrowth: "28%",
    users: "2,400",
    preMoney: "₹45 Cr",
    existingInvestors: "Lightspeed India (₹5 Cr Seed)",
    capTableNotes: "ESOP 10%, fully clean",
    kyc: true,
  },
  {
    id: 6,
    startup: "GreenKart",
    sector: "D2C",
    stage: "Pre-Seed",
    ask: "₹2 Cr",
    askCr: 2,
    equity: "16%",
    valuation: "₹12.5 Cr",
    useOfFunds: "Inventory 50% · Marketing 30% · Logistics 20%",
    traction: "4,200 orders/month, ₹6.2L GMV, 3.4x repeat rate",
    team: [
      {
        name: "Nisha Kumar",
        role: "Founder & CEO",
        bio: "ISB Hyderabad, ex-BigBasket",
      },
    ],
    description:
      "Subscription-based organic and natural grocery delivery for urban households.",
    problem:
      "Urban families struggle to access verified organic products at fair prices.",
    solution:
      "Farm-to-home supply chain with QR-traceable sourcing and flexible subscription bundles.",
    revenueModel:
      "₹1,499/mo subscription · One-time orders with 35% gross margin",
    status: "Open",
    investorsMatched: 4,
    views: 301,
    responseRate: "29%",
    arr: "₹0.74 Cr",
    momGrowth: "19%",
    users: "4,200",
    preMoney: "₹10.5 Cr",
    existingInvestors: "Angel (₹0.5 Cr)",
    capTableNotes: "Founder-held, SAFE issued",
    kyc: false,
  },
  {
    id: 7,
    startup: "DeepVision AI",
    sector: "DeepTech",
    stage: "Series A",
    ask: "₹30 Cr",
    askCr: 30,
    equity: "13%",
    valuation: "₹230 Cr",
    useOfFunds: "R&D 60% · Enterprise sales 25% · Infra 15%",
    traction: "6 enterprise clients, ₹58L MRR, 2 pilot contracts signed",
    team: [
      {
        name: "Dr. Ashwin Rao",
        role: "CEO & Founder",
        bio: "PhD IISc, ex-Google Brain India",
      },
      {
        name: "Preet Malhotra",
        role: "CTO",
        bio: "IIT Delhi, ex-Microsoft Research",
      },
    ],
    description:
      "Computer vision AI platform enabling defect detection and quality control in Indian manufacturing.",
    problem:
      "Indian manufacturers lose ₹40,000 Cr annually to quality defects and production downtime.",
    solution:
      "Edge AI cameras + real-time anomaly detection trained on Indian factory conditions.",
    revenueModel:
      "Annual SaaS ₹18–45L/site + professional services + hardware margin",
    status: "In Discussion",
    investorsMatched: 8,
    views: 762,
    responseRate: "51%",
    arr: "₹6.96 Cr",
    momGrowth: "22%",
    users: "6 enterprises",
    preMoney: "₹200 Cr",
    existingInvestors: "Elevation Capital (₹6 Cr Seed)",
    capTableNotes: "ESOP 9%, clean term sheet history",
    kyc: true,
  },
  {
    id: 8,
    startup: "ClearChain",
    sector: "FinTech",
    stage: "Seed",
    ask: "₹4 Cr",
    askCr: 4,
    equity: "11%",
    valuation: "₹36 Cr",
    useOfFunds: "Tech 50% · BD 30% · Compliance 20%",
    traction: "2,100 SMEs, ₹9.8L MRR, NPCI integration complete",
    team: [
      {
        name: "Rohit Misra",
        role: "CEO",
        bio: "Ex-ICICI Bank, XLRI Jamshedpur",
      },
      { name: "Anjali Bose", role: "CTO", bio: "IIT Madras, ex-Razorpay" },
    ],
    description:
      "GST and compliance automation platform for India's 63M SMEs with built-in credit access.",
    problem:
      "SMEs spend 60+ hours/year on GST compliance with zero integration to their cash-flow needs.",
    solution:
      "One-click GST filing + working capital credit linked to GST data — all in a mobile-first app.",
    revenueModel: "₹299/mo SaaS per SME + 1.5% fee on credit disbursals",
    status: "Open",
    investorsMatched: 6,
    views: 445,
    responseRate: "41%",
    arr: "₹1.18 Cr",
    momGrowth: "26%",
    users: "2,100",
    preMoney: "₹32 Cr",
    existingInvestors: "Accel India (₹2 Cr pre-seed)",
    capTableNotes: "Clean, no liquidation prefs",
    kyc: true,
  },
];

const SECTORS = [
  "All",
  "FinTech",
  "HealthTech",
  "AgriTech",
  "EdTech",
  "SaaS",
  "D2C",
  "DeepTech",
];
const STAGES = ["All", "Pre-Seed", "Seed", "Series A", "Series B+"];

const STATUS_CONFIG: Record<
  DealStatus,
  { bg: string; text: string; border: string; label: string }
> = {
  Open: {
    bg: "oklch(0.62 0.22 175 / 0.12)",
    text: "oklch(0.62 0.22 175)",
    border: "oklch(0.62 0.22 175 / 0.3)",
    label: "Open",
  },
  "In Discussion": {
    bg: "oklch(0.78 0.2 50 / 0.12)",
    text: "oklch(0.75 0.22 50)",
    border: "oklch(0.78 0.2 50 / 0.3)",
    label: "In Discussion",
  },
  "Term Sheet": {
    bg: "oklch(0.68 0.2 290 / 0.12)",
    text: "oklch(0.7 0.2 290)",
    border: "oklch(0.68 0.2 290 / 0.3)",
    label: "Term Sheet",
  },
  Closed: {
    bg: "oklch(0.72 0.2 150 / 0.12)",
    text: "oklch(0.68 0.2 150)",
    border: "oklch(0.72 0.2 150 / 0.3)",
    label: "Closed",
  },
};

const PIPELINE_STAGES: { status: DealStatus; color: string; label: string }[] =
  [
    { status: "Open", color: "oklch(0.62 0.22 175)", label: "Open" },
    {
      status: "In Discussion",
      color: "oklch(0.75 0.22 50)",
      label: "In Discussion",
    },
    { status: "Term Sheet", color: "oklch(0.7 0.2 290)", label: "Term Sheet" },
    { status: "Closed", color: "oklch(0.68 0.2 150)", label: "Closed" },
  ];

const ACTIVE_INVESTORS = [
  {
    name: "Vikram Nair",
    fund: "Peak XV Partners",
    sectors: "FinTech, SaaS",
    ticket: "₹2–10 Cr",
  },
  {
    name: "Ananya Bose",
    fund: "Blume Ventures",
    sectors: "HealthTech, EdTech",
    ticket: "₹0.5–3 Cr",
  },
  {
    name: "Deepak Malhotra",
    fund: "Elevation Capital",
    sectors: "D2C, AgriTech",
    ticket: "₹5–20 Cr",
  },
  {
    name: "Preethi Rao",
    fund: "Lightspeed India",
    sectors: "DeepTech, SaaS",
    ticket: "₹8–30 Cr",
  },
  {
    name: "Sanjay Mehta",
    fund: "100x Entrepreneur",
    sectors: "All sectors",
    ticket: "₹0.25–1.5 Cr",
  },
];

const DD_CHECKLIST = [
  "MCA Filing",
  "GST Registration",
  "Pitch Deck",
  "Financial Model",
  "Founder Background Check",
  "IP / Trademark",
];

// ─── Lock Gate ─────────────────────────────────────────────────────────────────

function LockGate({ onUnlock }: { onUnlock: () => void }) {
  const TILES = [
    {
      icon: TrendingUp,
      label: "Verified Deal Flow",
      desc: "KYC-verified founders, live deal listings",
    },
    {
      icon: Users,
      label: "Investor Matching",
      desc: "AI-matched investors by sector and stage",
    },
    {
      icon: Handshake,
      label: "Deal Rooms",
      desc: "Private spaces for negotiation and docs",
    },
    {
      icon: FileText,
      label: "Term Sheet Tracking",
      desc: "Pipeline from Open to Closed",
    },
    {
      icon: Shield,
      label: "Due Diligence Vault",
      desc: "Secure document repository per deal",
    },
    {
      icon: TrendingUp,
      label: "Deal Analytics",
      desc: "Response rates, investor interest, velocity",
    },
  ];

  return (
    <div className="min-h-[calc(100vh-8rem)] flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="w-full max-w-2xl"
        data-ocid="deals.lock_gate.card"
      >
        {/* Header */}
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
              <Briefcase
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
            INQXN Deal Room
          </h1>
          <p
            className="text-sm leading-relaxed relative z-10 max-w-md mx-auto"
            style={{ color: "oklch(0.65 0.02 250)" }}
          >
            Exclusive access to verified deal flow — connect with KYC-verified
            investors, manage deal pipelines, and close funding rounds
          </p>
        </div>

        {/* Feature tiles */}
        <div className="grid grid-cols-3 gap-2.5 mb-4">
          {TILES.map(({ icon: Icon, label, desc }, i) => (
            <motion.div
              key={label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 + i * 0.06 }}
              className="rounded-xl p-3.5 relative overflow-hidden"
              style={{
                background: "oklch(0.13 0.02 255 / 0.8)",
                border: "1px solid oklch(0.78 0.2 50 / 0.1)",
              }}
            >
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
              data-ocid="deals.unlock.button"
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
              Unlock Deal Room
            </Button>
          </motion.div>
          <p className="text-xs mt-3" style={{ color: "oklch(0.5 0.02 250)" }}>
            Available on Premium &amp; Prime plans · KYC verification required ·
            Prices exclusive of GST
          </p>
        </div>
      </motion.div>
    </div>
  );
}

// ─── Deal Detail Panel ─────────────────────────────────────────────────────────

function DealDetailPanel({
  deal,
  onClose,
}: {
  deal: Deal;
  onClose: () => void;
}) {
  const [tab, setTab] = useState<DetailTab>("overview");
  const sc = STATUS_CONFIG[deal.status];

  const TABS: { key: DetailTab; label: string }[] = [
    { key: "overview", label: "Overview" },
    { key: "financials", label: "Financials" },
    { key: "team", label: "Team" },
    { key: "due_diligence", label: "Due Diligence" },
  ];

  function handleDealRoom() {
    toast.success(
      `Deal room request sent to ${deal.startup}. They'll respond within 24 hours.`,
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-end p-4"
      style={{ background: "oklch(0 0 0 / 0.65)", backdropFilter: "blur(4px)" }}
      onClick={onClose}
    >
      <motion.div
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: 60, opacity: 0 }}
        transition={{ type: "spring", stiffness: 280, damping: 30 }}
        onClick={(e) => e.stopPropagation()}
        data-ocid="deals.deal_detail.dialog"
        className="glass-card rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto flex flex-col"
      >
        {/* Panel header */}
        <div
          className="p-5 shrink-0"
          style={{ borderBottom: "1px solid oklch(0.5 0.01 280 / 0.15)" }}
        >
          <div className="flex items-start justify-between gap-3 mb-3">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-bold text-sm text-white shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.62 0.22 175), oklch(0.7 0.18 255))",
                }}
              >
                {deal.startup.slice(0, 2).toUpperCase()}
              </div>
              <div>
                <h2 className="font-display text-lg font-bold text-foreground">
                  {deal.startup}
                </h2>
                <p className="text-xs text-muted-foreground">
                  {deal.description.slice(0, 60)}…
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              data-ocid="deals.deal_detail.close_button"
              aria-label="Close"
              className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/10 transition-smooth shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Badges row */}
          <div className="flex items-center gap-2 flex-wrap">
            <span
              className="text-[10px] px-2 py-0.5 rounded-full font-medium"
              style={{
                background: "oklch(0.62 0.22 175 / 0.1)",
                color: "oklch(0.62 0.22 175)",
                border: "1px solid oklch(0.62 0.22 175 / 0.2)",
              }}
            >
              {deal.sector}
            </span>
            <span
              className="text-[10px] px-2 py-0.5 rounded-full font-medium"
              style={{
                background: "oklch(0.68 0.2 255 / 0.1)",
                color: "oklch(0.68 0.2 255)",
                border: "1px solid oklch(0.68 0.2 255 / 0.2)",
              }}
            >
              {deal.stage}
            </span>
            <span
              className="text-[10px] px-2 py-0.5 rounded-full font-semibold"
              style={{
                background: sc.bg,
                color: sc.text,
                border: `1px solid ${sc.border}`,
              }}
            >
              {deal.status}
            </span>
            {deal.kyc && (
              <span
                className="flex items-center gap-0.5 text-[10px] px-2 py-0.5 rounded-full font-semibold"
                style={{
                  background: "oklch(0.78 0.2 50 / 0.12)",
                  color: "oklch(0.75 0.22 50)",
                  border: "1px solid oklch(0.78 0.2 50 / 0.25)",
                }}
              >
                <Shield className="w-2.5 h-2.5" /> KYC Verified
              </span>
            )}
          </div>

          {/* Key metrics strip */}
          <div className="grid grid-cols-3 gap-2 mt-3">
            {[
              { label: "Raise Ask", value: deal.ask },
              { label: "Equity", value: deal.equity },
              { label: "Valuation", value: deal.valuation },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="p-2.5 rounded-xl text-center"
                style={{
                  background: "oklch(0.62 0.22 175 / 0.06)",
                  border: "1px solid oklch(0.62 0.22 175 / 0.12)",
                }}
              >
                <p className="font-mono text-sm font-bold text-primary">
                  {value}
                </p>
                <p className="text-[10px] text-muted-foreground mt-0.5">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Tabs */}
        <div
          className="flex gap-0 shrink-0"
          style={{ borderBottom: "1px solid oklch(0.5 0.01 280 / 0.15)" }}
        >
          {TABS.map(({ key, label }) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              data-ocid={`deals.detail.tab.${key}`}
              className="flex-1 px-2 py-2.5 text-[11px] font-semibold transition-smooth"
              style={
                tab === key
                  ? {
                      color: "oklch(0.62 0.22 175)",
                      borderBottom: "2px solid oklch(0.62 0.22 175)",
                    }
                  : { color: "oklch(0.5 0.01 280)" }
              }
            >
              {label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="p-5 flex-1 space-y-4">
          {tab === "overview" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-4"
            >
              {[
                { label: "Problem", value: deal.problem },
                { label: "Solution", value: deal.solution },
                { label: "Revenue Model", value: deal.revenueModel },
                { label: "Use of Funds", value: deal.useOfFunds },
                { label: "Traction", value: deal.traction },
              ].map(({ label, value }) => (
                <div key={label}>
                  <p
                    className="text-[10px] font-bold uppercase tracking-wider mb-1"
                    style={{ color: "oklch(0.62 0.22 175)" }}
                  >
                    {label}
                  </p>
                  <p className="text-xs text-foreground/80 leading-relaxed">
                    {value}
                  </p>
                </div>
              ))}
              {/* Traction KPIs */}
              <div className="grid grid-cols-3 gap-2 pt-1">
                {[
                  { label: "ARR", value: deal.arr },
                  { label: "MoM Growth", value: deal.momGrowth },
                  { label: "Active Users", value: deal.users },
                ].map(({ label, value }) => (
                  <div
                    key={label}
                    className="p-2.5 rounded-xl text-center"
                    style={{
                      background: "oklch(0.68 0.2 150 / 0.06)",
                      border: "1px solid oklch(0.68 0.2 150 / 0.12)",
                    }}
                  >
                    <p
                      className="font-mono text-sm font-bold"
                      style={{ color: "oklch(0.68 0.2 150)" }}
                    >
                      {value}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {tab === "financials" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-2"
            >
              {[
                { label: "Pre-Money Valuation", value: deal.preMoney },
                { label: "Ask Amount", value: deal.ask },
                { label: "Equity Offered", value: deal.equity },
                { label: "Existing Investors", value: deal.existingInvestors },
                { label: "Cap Table Notes", value: deal.capTableNotes },
              ].map(({ label, value }) => (
                <div
                  key={label}
                  className="flex items-start justify-between gap-3 py-2.5"
                  style={{
                    borderBottom: "1px solid oklch(0.5 0.01 280 / 0.1)",
                  }}
                >
                  <p className="text-xs text-muted-foreground">{label}</p>
                  <p className="text-xs font-semibold text-foreground text-right max-w-[55%]">
                    {value}
                  </p>
                </div>
              ))}
            </motion.div>
          )}

          {tab === "team" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-3"
            >
              {deal.team.map((founder) => (
                <div
                  key={founder.name}
                  className="flex items-start gap-3 p-3 rounded-xl"
                  style={{
                    background: "oklch(0.62 0.22 175 / 0.04)",
                    border: "1px solid oklch(0.62 0.22 175 / 0.1)",
                  }}
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center font-bold text-xs text-white shrink-0"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.62 0.22 175), oklch(0.7 0.18 255))",
                    }}
                  >
                    {founder.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-foreground">
                      {founder.name}
                    </p>
                    <p className="text-[10px] font-medium text-primary">
                      {founder.role}
                    </p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">
                      {founder.bio}
                    </p>
                  </div>
                </div>
              ))}
            </motion.div>
          )}

          {tab === "due_diligence" && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="space-y-2"
            >
              <p
                className="text-[10px] font-bold uppercase tracking-wider mb-3"
                style={{ color: "oklch(0.62 0.22 175)" }}
              >
                Due Diligence Checklist
              </p>
              {DD_CHECKLIST.map((item) => (
                <div
                  key={item}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
                  style={{
                    background: "oklch(0.68 0.2 150 / 0.05)",
                    border: "1px solid oklch(0.68 0.2 150 / 0.12)",
                  }}
                >
                  <CheckCircle2
                    className="w-4 h-4 shrink-0"
                    style={{ color: "oklch(0.68 0.2 150)" }}
                  />
                  <span className="text-xs text-foreground/80">{item}</span>
                  <span
                    className="ml-auto text-[10px] font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      background: "oklch(0.68 0.2 150 / 0.1)",
                      color: "oklch(0.68 0.2 150)",
                    }}
                  >
                    Verified ✓
                  </span>
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Panel footer CTA */}
        <div
          className="p-5 shrink-0 space-y-3"
          style={{ borderTop: "1px solid oklch(0.5 0.01 280 / 0.15)" }}
        >
          <div
            className="flex items-start gap-2 p-3 rounded-xl"
            style={{
              background: "oklch(0.78 0.2 50 / 0.06)",
              border: "1px solid oklch(0.78 0.2 50 / 0.15)",
            }}
          >
            <Shield
              className="w-3.5 h-3.5 shrink-0 mt-0.5"
              style={{ color: "oklch(0.75 0.22 50)" }}
            />
            <p className="text-[10px] text-muted-foreground leading-relaxed">
              Only{" "}
              <strong className="text-foreground">
                KYC-verified investors
              </strong>{" "}
              can request deal room access. Complete your verification to
              proceed.
            </p>
          </div>
          <Button
            type="button"
            onClick={handleDealRoom}
            data-ocid="deals.deal_room.button"
            className="w-full h-11 font-bold rounded-xl border-0 text-white text-sm"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.62 0.22 175), oklch(0.7 0.18 255))",
              boxShadow: "0 0 20px oklch(0.62 0.22 175 / 0.3)",
            }}
          >
            <Handshake className="w-4 h-4 mr-2" />
            Request Deal Room Access
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ─── Deals Content ─────────────────────────────────────────────────────────────

function DealsContent() {
  const [sector, setSector] = useState("All");
  const [stage, setStage] = useState("All");
  const [statusFilter, setStatusFilter] = useState<DealStatus | "All">("All");
  const [search, setSearch] = useState("");
  const [selectedDeal, setSelectedDeal] = useState<Deal | null>(null);
  const [showFilters, setShowFilters] = useState(false);

  const filtered = DEMO_DEALS.filter((d) => {
    if (sector !== "All" && d.sector !== sector) return false;
    if (stage !== "All" && d.stage !== stage) return false;
    if (statusFilter !== "All" && d.status !== statusFilter) return false;
    if (
      search &&
      !d.startup.toLowerCase().includes(search.toLowerCase()) &&
      !d.sector.toLowerCase().includes(search.toLowerCase())
    )
      return false;
    return true;
  });

  return (
    <div className="px-4 sm:px-6 py-6 max-w-6xl mx-auto space-y-5">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1"
      >
        <Link
          to="/dating"
          data-ocid="deals.back.link"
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
              <Briefcase
                className="w-5 h-5"
                style={{ color: "oklch(0.78 0.2 50)" }}
              />
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold tracking-tight">
                <GradientText>Deal Flow Dashboard</GradientText>
              </h1>
              <p className="text-xs text-muted-foreground mt-0.5">
                Verified deal flow — KYC-backed founders &amp; investor matching
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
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
            <Button
              type="button"
              data-ocid="deals.post_deal.button"
              className="h-8 px-4 text-xs font-bold rounded-xl border-0 text-white"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.62 0.22 175), oklch(0.7 0.18 255))",
                boxShadow: "0 0 16px oklch(0.62 0.22 175 / 0.25)",
              }}
            >
              <Zap className="w-3 h-3 mr-1.5" /> Post a Deal
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Pipeline View */}
      <div className="grid grid-cols-4 gap-3">
        {PIPELINE_STAGES.map(({ status, color, label }) => {
          const count = DEMO_DEALS.filter((d) => d.status === status).length;
          const totalCr = DEMO_DEALS.filter((d) => d.status === status).reduce(
            (sum, d) => sum + d.askCr,
            0,
          );
          return (
            <motion.div
              key={status}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay:
                  PIPELINE_STAGES.findIndex((s) => s.status === status) * 0.08,
              }}
              className="rounded-xl p-3.5 relative overflow-hidden"
              style={{
                background: `${color} / 0.06`,
                border: `1px solid ${color} / 0.18`,
              }}
            >
              <div
                className="absolute top-0 left-0 right-0 h-0.5 rounded-t-xl"
                style={{ background: color }}
              />
              <p
                className="text-[10px] font-bold uppercase tracking-wider mb-2"
                style={{ color }}
              >
                {label}
              </p>
              <p className="font-mono text-2xl font-bold text-foreground">
                {count}
              </p>
              <p className="text-[10px] text-muted-foreground mt-1">
                ₹{totalCr.toFixed(1)} Cr total
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* Filters + Search row */}
      <div className="space-y-2">
        <div className="flex items-center gap-2">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by startup or sector..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-ocid="deals.search_input"
              className="w-full pl-8 pr-3 h-9 rounded-xl text-xs bg-card border border-border/50 text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-primary/50 transition-colors"
            />
          </div>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => setShowFilters((f) => !f)}
            data-ocid="deals.filters.toggle"
            className="h-9 gap-1.5 text-xs border-border/50 hover:border-primary/30"
          >
            <Filter className="w-3 h-3" /> Filters
          </Button>
        </div>

        {showFilters && (
          <motion.div
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap gap-2 py-2"
          >
            <div className="flex flex-wrap gap-1.5">
              {SECTORS.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setSector(s)}
                  data-ocid={`deals.sector.filter.${s.toLowerCase()}`}
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium transition-smooth"
                  style={
                    sector === s
                      ? {
                          background: "oklch(0.62 0.22 175 / 0.18)",
                          color: "oklch(0.62 0.22 175)",
                          border: "1px solid oklch(0.62 0.22 175 / 0.35)",
                        }
                      : {
                          color: "oklch(0.5 0.01 280)",
                          border: "1px solid oklch(0.9 0.01 280 / 0.4)",
                        }
                  }
                >
                  {s}
                </button>
              ))}
            </div>
            <div className="flex flex-wrap gap-1.5">
              {STAGES.map((s) => (
                <button
                  type="button"
                  key={s}
                  onClick={() => setStage(s)}
                  data-ocid={`deals.stage.filter.${s.toLowerCase().replace(/\s+/g, "_")}`}
                  className="px-2.5 py-1 rounded-full text-[11px] font-medium transition-smooth"
                  style={
                    stage === s
                      ? {
                          background: "oklch(0.78 0.2 50 / 0.15)",
                          color: "oklch(0.75 0.22 50)",
                          border: "1px solid oklch(0.78 0.2 50 / 0.3)",
                        }
                      : {
                          color: "oklch(0.5 0.01 280)",
                          border: "1px solid oklch(0.9 0.01 280 / 0.4)",
                        }
                  }
                >
                  {s}
                </button>
              ))}
            </div>
            {/* Status filter pills */}
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  "All",
                  "Open",
                  "In Discussion",
                  "Term Sheet",
                  "Closed",
                ] as const
              ).map((s) => {
                const cfg = s !== "All" ? STATUS_CONFIG[s] : null;
                return (
                  <button
                    type="button"
                    key={s}
                    onClick={() => setStatusFilter(s)}
                    data-ocid={`deals.status.filter.${s.toLowerCase().replace(/\s+/g, "_")}`}
                    className="px-2.5 py-1 rounded-full text-[11px] font-medium transition-smooth"
                    style={
                      statusFilter === s && cfg
                        ? {
                            background: cfg.bg,
                            color: cfg.text,
                            border: `1px solid ${cfg.border}`,
                          }
                        : statusFilter === s
                          ? {
                              background: "oklch(0.62 0.22 175 / 0.12)",
                              color: "oklch(0.62 0.22 175)",
                              border: "1px solid oklch(0.62 0.22 175 / 0.3)",
                            }
                          : {
                              color: "oklch(0.5 0.01 280)",
                              border: "1px solid oklch(0.9 0.01 280 / 0.4)",
                            }
                    }
                  >
                    {s}
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </div>

      {/* Main layout: table + sidebar */}
      <div className="flex gap-4">
        {/* Deal Table */}
        <div className="flex-1 min-w-0">
          {filtered.length === 0 ? (
            <div
              data-ocid="deals.list.empty_state"
              className="glass-card rounded-2xl p-12 text-center"
            >
              <Handshake className="w-8 h-8 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground">
                No deals match your filters
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <GlassCard className="p-0 overflow-hidden">
                <table className="w-full text-xs" data-ocid="deals.list">
                  <thead>
                    <tr
                      style={{
                        borderBottom: "1px solid oklch(0.5 0.01 280 / 0.15)",
                      }}
                    >
                      {[
                        "Company",
                        "Sector",
                        "Stage",
                        "Ask",
                        "Equity %",
                        "Valuation",
                        "Status",
                        "KYC",
                        "",
                      ].map((h) => (
                        <th
                          key={h}
                          className="px-4 py-3 text-left text-[10px] font-semibold text-muted-foreground whitespace-nowrap"
                        >
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((deal, i) => {
                      const sc = STATUS_CONFIG[deal.status];
                      return (
                        <motion.tr
                          key={deal.id}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: i * 0.04 }}
                          data-ocid={`deals.item.${i + 1}`}
                          className="hover:bg-white/[0.03] transition-colors cursor-pointer group"
                          style={{
                            borderBottom:
                              "1px solid oklch(0.5 0.01 280 / 0.08)",
                          }}
                          onClick={() => setSelectedDeal(deal)}
                        >
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <div
                                className="w-7 h-7 rounded-lg flex items-center justify-center font-bold text-[10px] text-white shrink-0"
                                style={{
                                  background:
                                    "linear-gradient(135deg, oklch(0.62 0.22 175), oklch(0.7 0.18 255))",
                                }}
                              >
                                {deal.startup.slice(0, 2).toUpperCase()}
                              </div>
                              <span className="font-semibold text-foreground group-hover:text-primary transition-colors whitespace-nowrap">
                                {deal.startup}
                              </span>
                            </div>
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {deal.sector}
                          </td>
                          <td className="px-4 py-3 text-muted-foreground">
                            {deal.stage}
                          </td>
                          <td
                            className="px-4 py-3 font-mono font-bold"
                            style={{ color: "oklch(0.62 0.22 175)" }}
                          >
                            {deal.ask}
                          </td>
                          <td className="px-4 py-3 font-mono text-foreground/80">
                            {deal.equity}
                          </td>
                          <td className="px-4 py-3 font-mono text-foreground/80">
                            {deal.valuation}
                          </td>
                          <td className="px-4 py-3">
                            <span
                              className="px-2 py-0.5 rounded-full text-[10px] font-semibold whitespace-nowrap"
                              style={{
                                background: sc.bg,
                                color: sc.text,
                                border: `1px solid ${sc.border}`,
                              }}
                            >
                              {deal.status}
                            </span>
                          </td>
                          <td className="px-4 py-3">
                            {deal.kyc && (
                              <span
                                className="flex items-center gap-0.5"
                                style={{ color: "oklch(0.75 0.22 50)" }}
                                title="KYC Verified"
                              >
                                <Shield className="w-3.5 h-3.5" />
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <button
                              type="button"
                              data-ocid={`deals.view_deal.${i + 1}`}
                              className="flex items-center gap-1 text-[10px] font-semibold px-2.5 py-1 rounded-lg transition-smooth"
                              style={{
                                background: "oklch(0.62 0.22 175 / 0.08)",
                                color: "oklch(0.62 0.22 175)",
                                border: "1px solid oklch(0.62 0.22 175 / 0.18)",
                              }}
                            >
                              View <ChevronRight className="w-2.5 h-2.5" />
                            </button>
                          </td>
                        </motion.tr>
                      );
                    })}
                  </tbody>
                </table>
              </GlassCard>
            </div>
          )}
        </div>

        {/* Active Investors Sidebar */}
        <div className="w-56 shrink-0 hidden lg:block">
          <GlassCard className="p-4">
            <p
              className="text-[10px] font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5"
              style={{ color: "oklch(0.62 0.22 175)" }}
            >
              <BadgeCheck className="w-3 h-3" />
              Active Investors This Week
            </p>
            <div className="space-y-3">
              {ACTIVE_INVESTORS.map((inv) => (
                <div
                  key={inv.name}
                  className="p-2.5 rounded-xl"
                  style={{
                    background: "oklch(0.62 0.22 175 / 0.04)",
                    border: "1px solid oklch(0.62 0.22 175 / 0.1)",
                  }}
                >
                  <div className="flex items-center gap-2 mb-1.5">
                    <div
                      className="w-6 h-6 rounded-lg flex items-center justify-center text-[9px] font-bold text-white shrink-0"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.62 0.22 175), oklch(0.7 0.18 255))",
                      }}
                    >
                      {inv.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </div>
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold text-foreground truncate">
                        {inv.name}
                      </p>
                      <p className="text-[9px] text-muted-foreground truncate">
                        {inv.fund}
                      </p>
                    </div>
                  </div>
                  <p className="text-[9px] text-muted-foreground mb-0.5">
                    <span className="text-foreground/70">Sectors:</span>{" "}
                    {inv.sectors}
                  </p>
                  <p className="text-[9px] text-muted-foreground mb-2">
                    <span className="text-foreground/70">Ticket:</span>{" "}
                    {inv.ticket}
                  </p>
                  <button
                    type="button"
                    data-ocid={`deals.investor.connect.${ACTIVE_INVESTORS.indexOf(inv) + 1}`}
                    className="w-full text-[9px] font-bold py-1 rounded-lg transition-smooth"
                    style={{
                      background: "oklch(0.62 0.22 175 / 0.1)",
                      color: "oklch(0.62 0.22 175)",
                      border: "1px solid oklch(0.62 0.22 175 / 0.2)",
                    }}
                  >
                    Connect
                  </button>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>

      {/* Deal Detail Panel */}
      <AnimatePresence>
        {selectedDeal && (
          <DealDetailPanel
            deal={selectedDeal}
            onClose={() => setSelectedDeal(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function DealsPage() {
  const [unlocked, setUnlocked] = useState(false);

  if (!unlocked) {
    return <LockGate onUnlock={() => setUnlocked(true)} />;
  }

  return <DealsContent />;
}
