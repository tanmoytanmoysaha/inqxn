import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  ChevronDown,
  ChevronUp,
  DollarSign,
  Filter,
  Mail,
  Search,
  TrendingUp,
} from "lucide-react";
import { useEffect, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type DealStatus = "Open" | "In Discussion" | "Closed";
type DealCategory = "Tech" | "Services" | "Products" | "Consulting" | "Other";
type DealType = "RFQ" | "Buy Offer" | "Sell Offer" | "Partnership";

type FinanceType = "Equity" | "Debt" | "Grant";
type FundingStage = "Seed" | "Series A" | "Series B" | "Growth" | "Pre-seed";

interface Deal {
  id: string;
  title: string;
  seller: string;
  price: string;
  description: string;
  fullDescription: string;
  category: DealCategory;
  dealType: DealType;
  status: DealStatus;
  contactEmail: string;
  postedDate: string;
}

interface FinanceOpportunity {
  id: string;
  title: string;
  type: FinanceType;
  amountRange: string;
  stage: FundingStage;
  source: string;
  description: string;
  fullDescription: string;
  deadline?: string;
  sector: string;
}

// ─── Seed Data ────────────────────────────────────────────────────────────────

const SEED_DEALS: Deal[] = [
  {
    id: "d1",
    title: "Cloud Infrastructure Setup for FinTech Startup",
    seller: "CloudNova Solutions",
    price: "₹2,50,000",
    description:
      "End-to-end AWS/GCP setup including CI/CD, security, and monitoring for a regulated FinTech environment.",
    fullDescription:
      "Full cloud infrastructure implementation including VPC setup, IAM policies, CloudWatch monitoring, automated CI/CD pipelines using GitHub Actions, security hardening per RBI guidelines, and 3 months post-deployment support. Includes documentation handover and team training.",
    category: "Tech",
    dealType: "Sell Offer",
    status: "Open",
    contactEmail: "hello@cloudnova.in",
    postedDate: "12 Apr 2026",
  },
  {
    id: "d2",
    title: "B2B SaaS Lead Generation — EdTech Vertical",
    seller: "GrowthLabs India",
    price: "₹85,000/mo",
    description:
      "Targeted outbound campaigns for EdTech SaaS companies. 50+ qualified SQLs guaranteed per month.",
    fullDescription:
      "Performance-based B2B lead generation using LinkedIn outreach, email sequences, and paid intent signals. Minimum 50 sales-qualified leads per month with full CRM handover. 6-month contract minimum. Ideal for EdTech companies targeting schools, colleges, or corporate L&D.",
    category: "Services",
    dealType: "Sell Offer",
    status: "Open",
    contactEmail: "bd@growthlabs.in",
    postedDate: "10 Apr 2026",
  },
  {
    id: "d3",
    title: "RFQ: Custom ERP for Manufacturing Unit (250 employees)",
    seller: "Mehta Steel Works",
    price: "Negotiable",
    description:
      "Seeking quotations for a custom ERP covering inventory, production, and payroll for a mid-size manufacturing plant.",
    fullDescription:
      "Mehta Steel Works (Pune) is inviting proposals for a custom ERP solution. Scope: inventory management, production scheduling, quality checks, HR & payroll, and vendor management. Must integrate with Tally for accounting. On-premise deployment preferred. Timeline: 4 months from kickoff.",
    category: "Tech",
    dealType: "RFQ",
    status: "Open",
    contactEmail: "it@mehtasteel.com",
    postedDate: "9 Apr 2026",
  },
  {
    id: "d4",
    title: "WhiteLabel Telemedicine App — Ready for Rebranding",
    seller: "HealthStack Technologies",
    price: "₹18,00,000",
    description:
      "Production-ready telemedicine app (iOS + Android + Web) with video consultations, prescriptions, and lab reports.",
    fullDescription:
      "Fully developed and tested telemedicine platform available for white-labeling. Includes patient app, doctor app, admin panel, and video call integration (WebRTC). Supports Hindi, Tamil, Telugu, and Bengali. Passed NABH compliance review. Source code handover + 1 year support included.",
    category: "Products",
    dealType: "Sell Offer",
    status: "In Discussion",
    contactEmail: "sales@healthstack.io",
    postedDate: "7 Apr 2026",
  },
  {
    id: "d5",
    title: "Partnership: Co-develop AI Proctoring Solution",
    seller: "ExamSecure AI",
    price: "Revenue Share",
    description:
      "Looking for a tech partner to jointly build an AI proctoring engine for online exams. Revenue split 50/50.",
    fullDescription:
      "ExamSecure AI has the market relationships and go-to-market (20+ universities signed LOI). Seeking a tech co-builder with expertise in CV/ML and browser-based monitoring. Equity is on the table for the right partner. Expected ARR of ₹3Cr in year 1 based on confirmed pipeline.",
    category: "Tech",
    dealType: "Partnership",
    status: "Open",
    contactEmail: "founders@examsecure.ai",
    postedDate: "6 Apr 2026",
  },
  {
    id: "d6",
    title: "Bulk Purchase: Agri-Drones (50 units) for FPO Network",
    seller: "KisanTech Cooperative",
    price: "₹4,25,000/unit",
    description:
      "Buying 50 agricultural spray drones for distribution across 200 farmer-producer organizations in Maharashtra.",
    fullDescription:
      "KisanTech Cooperative is procuring 50 DGCA-approved agricultural drones for precision spraying. Preferred vendors must have CE certification, 25L payload capacity, and spare parts availability in Pune/Nashik. Government subsidy of 40% applicable. Delivery required within 60 days.",
    category: "Products",
    dealType: "RFQ",
    status: "Open",
    contactEmail: "procurement@kisantech.coop",
    postedDate: "5 Apr 2026",
  },
  {
    id: "d7",
    title: "Management Consulting — Series A Fundraise Prep",
    seller: "NexGen Advisors",
    price: "₹3,50,000",
    description:
      "2-month engagement to prepare your startup for Series A: data room, pitch deck, financial model, and investor introductions.",
    fullDescription:
      "Comprehensive Series A readiness program. Week 1–2: financial model and unit economics cleanup. Week 3–4: pitch narrative and deck refinement. Week 5–6: data room setup and legal audit. Week 7–8: warm introductions to 15+ relevant VCs. 3 portfolio companies raised successfully in 2025.",
    category: "Consulting",
    dealType: "Sell Offer",
    status: "Open",
    contactEmail: "connect@nexgenadvisors.in",
    postedDate: "3 Apr 2026",
  },
  {
    id: "d8",
    title: "SaaS Customer Support Outsourcing (24×7, Multilingual)",
    seller: "SupportGenius BPO",
    price: "₹45,000/agent/mo",
    description:
      "Experienced SaaS support agents fluent in English, Hindi, and Tamil. SLA: <2 hr first response, 95% CSAT guaranteed.",
    fullDescription:
      "Dedicated customer support team for SaaS startups. All agents are trained on product-led growth frameworks and have prior SaaS experience. Handles tickets, live chat, onboarding calls, and churn prevention. Free 15-day pilot available. Integrates with Intercom, Zendesk, Freshdesk.",
    category: "Services",
    dealType: "Sell Offer",
    status: "Closed",
    contactEmail: "sales@supportgenius.in",
    postedDate: "1 Apr 2026",
  },
];

const SEED_FINANCE: FinanceOpportunity[] = [
  {
    id: "f1",
    title: "Seed Round — Consumer FinTech Startup",
    type: "Equity",
    amountRange: "₹50L – ₹2Cr",
    stage: "Seed",
    source: "Blume Ventures",
    description:
      "Blume is actively investing in consumer FinTech with focus on credit, insurance, and savings for Bharat.",
    fullDescription:
      "Blume Ventures Fund IV is actively looking at consumer FinTech opportunities targeting the next 200M internet users. Strong preference for founders with prior FinTech experience or domain depth. Ticket size ₹50L to ₹2Cr. Co-investors welcome. Decision timeline: 4–6 weeks from first call.",
    sector: "FinTech",
    deadline: "Rolling",
  },
  {
    id: "f2",
    title: "Pre-Seed Cheque — EdTech B2C",
    type: "Equity",
    amountRange: "₹25L – ₹75L",
    stage: "Pre-seed",
    source: "100X.VC",
    description:
      "100X.VC writes ₹25L–₹75L pre-seed cheques for Indian founders building scalable EdTech products.",
    fullDescription:
      "India's most active pre-seed fund. Backs 50+ startups per year. Equity: 2–5% for ₹25L–₹75L. No board seat. Apply via iSAFE (India Simple Agreement for Future Equity). Focus on EdTech, FinTech, SaaS, and D2C. Strong community of 200+ founders for peer support and warm intros.",
    sector: "EdTech",
    deadline: "30 Apr 2026",
  },
  {
    id: "f3",
    title: "Growth Capital — B2B SaaS (Series A)",
    type: "Equity",
    amountRange: "₹5Cr – ₹25Cr",
    stage: "Series A",
    source: "Sequoia Capital India (Peak XV)",
    description:
      "Peak XV leads Series A rounds for B2B SaaS with proven product-market fit and ₹1Cr+ ARR.",
    fullDescription:
      "Peak XV Partners (formerly Sequoia India) is the region's most prominent Series A lead. Requirements: ₹1Cr+ ARR, 3× YoY growth, NRR >110%, product used by 50+ paying customers. Preferred sectors: vertical SaaS, developer tools, AI infrastructure. Process: 2 partner meetings + portfolio CEO references + IC presentation.",
    sector: "B2B SaaS",
    deadline: "Rolling",
  },
  {
    id: "f4",
    title: "Working Capital Loan — Startup-Friendly Terms",
    type: "Debt",
    amountRange: "₹10L – ₹2Cr",
    stage: "Seed",
    source: "SIDBI CGSSD Scheme",
    description:
      "Collateral-free working capital for startups recognized by DPIIT. 8–10% interest, 36-month tenure.",
    fullDescription:
      "SIDBI's Credit Guarantee Scheme for Startups (CGSSD) offers collateral-free debt to DPIIT-recognized startups. Minimum 1 year of operations required. Ticket: ₹10L to ₹2Cr. Interest: 8–10% p.a. Moratorium: 6 months. Processing via SIDBI partner banks. Required documents: DPIIT certificate, 2-year audited financials, founders' KYC.",
    sector: "All Sectors",
    deadline: "15 May 2026",
  },
  {
    id: "f5",
    title: "Deep Tech Innovation Grant",
    type: "Grant",
    amountRange: "₹50L – ₹2Cr",
    stage: "Seed",
    source: "Startup India — NIDHI TBI Program",
    description:
      "Non-dilutive grant for deep tech startups (AI, robotics, biotech, clean energy) incubated at NIDHI-approved TBIs.",
    fullDescription:
      "The National Initiative for Developing and Harnessing Innovations (NIDHI) provides non-dilutive grants of up to ₹2Cr for deep tech startups. No equity given. Eligibility: DPIIT recognized, incubated at a NIDHI-empaneled Technology Business Incubator (TBI), demonstrable IP or prototype. Selection via pitch presentation to NIDHI-EIR committee.",
    sector: "Deep Tech",
    deadline: "31 May 2026",
  },
  {
    id: "f6",
    title: "Series B Expansion Round — HealthTech",
    type: "Equity",
    amountRange: "₹30Cr – ₹100Cr",
    stage: "Series B",
    source: "General Catalyst India",
    description:
      "General Catalyst leading Series B in HealthTech companies with proven unit economics and path to profitability.",
    fullDescription:
      "General Catalyst India is running a dedicated HealthTech thesis for Series B. Target: companies with ₹10Cr+ ARR, positive gross margins, tech-enabled delivery models (hospital, pharma, diagnostics, or mental health). Prefers founders who have previously exited or have operated at scale. Lead or co-lead. Board seat expected.",
    sector: "HealthTech",
    deadline: "Rolling",
  },
  {
    id: "f7",
    title: "AgriTech Revenue-Based Financing",
    type: "Debt",
    amountRange: "₹25L – ₹5Cr",
    stage: "Growth",
    source: "Aye Finance × NABARD Tie-up",
    description:
      "Revenue-based financing for AgriTech startups with seasonal revenue cycles. Repayment linked to monthly revenues, not fixed EMIs.",
    fullDescription:
      "Flexible debt designed for AgriTech businesses with seasonal cash flows. Repayment is 8–15% of monthly revenue until 1.4× capital is returned. No equity dilution. Min 12 months operating history, ₹50L annual revenue. NABARD co-guarantee reduces cost of capital. Quick disbursal in 10 business days.",
    sector: "AgriTech",
    deadline: "Rolling",
  },
  {
    id: "f8",
    title: "Startup India Seed Fund Scheme",
    type: "Grant",
    amountRange: "₹5L – ₹20L",
    stage: "Pre-seed",
    source: "DPIIT — Startup India",
    description:
      "Government seed fund for early-stage startups to validate product-market fit. No equity taken.",
    fullDescription:
      "The Startup India Seed Fund Scheme (SISFS) disburses grants of up to ₹20L to startups for proof-of-concept and prototype development. Administered through 100 selected incubators across India. Apply to an SISFS-empaneled incubator. Selection criteria: innovative product, scalability, team capability. Funds released in two tranches.",
    sector: "All Sectors",
    deadline: "28 Apr 2026",
  },
];

// ─── Sub-components ───────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: DealStatus }) {
  if (status === "Open")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
        Open
      </span>
    );
  if (status === "In Discussion")
    return (
      <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-400 border border-amber-500/25">
        <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
        In Discussion
      </span>
    );
  return (
    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground border border-border">
      <span className="w-1.5 h-1.5 rounded-full bg-muted-foreground/50" />
      Closed
    </span>
  );
}

function FinanceTypeBadge({ type }: { type: FinanceType }) {
  if (type === "Equity")
    return (
      <Badge className="bg-sky-500/15 text-sky-400 border-sky-500/25 hover:bg-sky-500/20 text-[11px]">
        Equity
      </Badge>
    );
  if (type === "Debt")
    return (
      <Badge className="bg-violet-500/15 text-violet-400 border-violet-500/25 hover:bg-violet-500/20 text-[11px]">
        Debt
      </Badge>
    );
  return (
    <Badge className="bg-amber-500/15 text-amber-400 border-amber-500/25 hover:bg-amber-500/20 text-[11px]">
      Grant
    </Badge>
  );
}

function CategoryBadge({ category }: { category: DealCategory }) {
  const map: Record<DealCategory, string> = {
    Tech: "bg-cyan-500/15 text-cyan-400 border-cyan-500/25",
    Services: "bg-purple-500/15 text-purple-400 border-purple-500/25",
    Products: "bg-rose-500/15 text-rose-400 border-rose-500/25",
    Consulting: "bg-orange-500/15 text-orange-400 border-orange-500/25",
    Other: "bg-muted text-muted-foreground border-border",
  };
  return (
    <Badge className={`${map[category]} hover:${map[category]} text-[11px]`}>
      {category}
    </Badge>
  );
}

// ─── Deal Card ────────────────────────────────────────────────────────────────

function DealCard({
  deal,
  index,
  expanded,
  onToggle,
}: {
  deal: Deal;
  index: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      data-ocid={`economy.deal.item.${index}`}
      className="rounded-2xl border border-white/10 overflow-hidden transition-all duration-200 hover:border-white/20"
      style={{
        background: "rgba(255,255,255,0.03)",
        backdropFilter: "blur(8px)",
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full text-left p-5 flex flex-col gap-3"
        data-ocid={`economy.deal.expand.${index}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <CategoryBadge category={deal.category} />
              <span className="text-[11px] text-muted-foreground border border-border/50 px-1.5 py-0.5 rounded-full">
                {deal.dealType}
              </span>
              <StatusBadge status={deal.status} />
            </div>
            <h3 className="text-sm font-semibold text-foreground leading-snug">
              {deal.title}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {deal.seller} · {deal.postedDate}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p className="text-base font-bold" style={{ color: "#00C9A7" }}>
              {deal.price}
            </p>
            <div className="flex items-center justify-end mt-1 text-muted-foreground">
              {expanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </div>
          </div>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {deal.description}
        </p>
      </button>

      {expanded && (
        <div
          className="px-5 pb-5 border-t border-white/[0.06]"
          data-ocid={`economy.deal.detail.${index}`}
        >
          <div className="pt-4 space-y-4">
            <p className="text-sm text-foreground/80 leading-relaxed">
              {deal.fullDescription}
            </p>
            <div
              className="rounded-xl p-4 flex items-center justify-between gap-4"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0,201,167,0.06), rgba(59,130,246,0.06))",
                border: "1px solid rgba(0,201,167,0.15)",
              }}
            >
              <div className="flex items-center gap-2.5">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ background: "rgba(0,201,167,0.15)" }}
                >
                  <Mail className="w-4 h-4" style={{ color: "#00C9A7" }} />
                </div>
                <div>
                  <p className="text-xs font-semibold text-foreground">
                    Contact Seller
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {deal.contactEmail}
                  </p>
                </div>
              </div>
              <Button
                size="sm"
                data-ocid={`economy.deal.contact.${index}`}
                className="text-white text-xs font-semibold"
                style={{
                  background:
                    "linear-gradient(135deg, #00C9A7 0%, #3B82F6 100%)",
                }}
                onClick={() => {
                  window.location.href = `mailto:${deal.contactEmail}?subject=${encodeURIComponent(deal.title)}`;
                }}
              >
                Contact Seller
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Finance Card ─────────────────────────────────────────────────────────────

function FinanceCard({
  opp,
  index,
  expanded,
  onToggle,
}: {
  opp: FinanceOpportunity;
  index: number;
  expanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      data-ocid={`economy.finance.item.${index}`}
      className="rounded-2xl border border-white/10 overflow-hidden transition-all duration-200 hover:border-white/20"
      style={{
        background: "rgba(255,255,255,0.03)",
        backdropFilter: "blur(8px)",
      }}
    >
      <button
        type="button"
        onClick={onToggle}
        className="w-full text-left p-5 flex flex-col gap-3"
        data-ocid={`economy.finance.expand.${index}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <FinanceTypeBadge type={opp.type} />
              <Badge className="bg-muted text-muted-foreground border-border text-[11px] hover:bg-muted">
                {opp.stage}
              </Badge>
              <Badge className="bg-muted text-muted-foreground border-border text-[11px] hover:bg-muted">
                {opp.sector}
              </Badge>
            </div>
            <h3 className="text-sm font-semibold text-foreground leading-snug">
              {opp.title}
            </h3>
            <p className="text-xs text-muted-foreground mt-0.5">
              {opp.source}
              {opp.deadline && ` · Deadline: ${opp.deadline}`}
            </p>
          </div>
          <div className="text-right shrink-0">
            <p
              className="text-sm font-bold leading-tight"
              style={{ color: "#F59E0B" }}
            >
              {opp.amountRange}
            </p>
            <div className="flex items-center justify-end mt-1 text-muted-foreground">
              {expanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </div>
          </div>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">
          {opp.description}
        </p>
      </button>

      {expanded && (
        <div
          className="px-5 pb-5 border-t border-white/[0.06]"
          data-ocid={`economy.finance.detail.${index}`}
        >
          <div className="pt-4 space-y-4">
            <p className="text-sm text-foreground/80 leading-relaxed">
              {opp.fullDescription}
            </p>
            <div
              className="rounded-xl p-4 flex items-center justify-between gap-4"
              style={{
                background:
                  "linear-gradient(135deg, rgba(245,158,11,0.06), rgba(99,102,241,0.06))",
                border: "1px solid rgba(245,158,11,0.2)",
              }}
            >
              <div>
                <p className="text-xs font-semibold text-foreground">
                  {opp.source}
                </p>
                {opp.deadline && opp.deadline !== "Rolling" && (
                  <p className="text-xs text-amber-400 mt-0.5">
                    Application deadline: {opp.deadline}
                  </p>
                )}
                {opp.deadline === "Rolling" && (
                  <p className="text-xs text-muted-foreground mt-0.5">
                    Rolling applications — apply anytime
                  </p>
                )}
              </div>
              <Button
                size="sm"
                data-ocid={`economy.finance.apply.${index}`}
                className="text-white text-xs font-semibold shrink-0"
                style={{
                  background:
                    "linear-gradient(135deg, #F59E0B 0%, #6366F1 100%)",
                }}
              >
                Apply Now
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function Economy() {
  const [activeTab, setActiveTab] = useState<"deals" | "finance">("deals");
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<DealStatus | "All">("All");
  const [sortOrder, setSortOrder] = useState<
    "Newest" | "Price Low-High" | "Price High-Low"
  >("Newest");
  const [financeTypeFilter, setFinanceTypeFilter] = useState<
    FinanceType | "All"
  >("All");
  const [financeStageFilter, setFinanceStageFilter] = useState<
    FundingStage | "All"
  >("All");
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const [deals, setDeals] = useState<Deal[]>(SEED_DEALS);

  // Listen for new deals posted via GlobalCreateModal
  useEffect(() => {
    function handleNewDeal(e: Event) {
      const deal = (e as CustomEvent<Deal>).detail;
      setDeals((prev) => [deal, ...prev]);
    }
    window.addEventListener("inqxn:new_deal", handleNewDeal);
    return () => window.removeEventListener("inqxn:new_deal", handleNewDeal);
  }, []);

  // Filter & sort deals
  const filteredDeals = deals
    .filter((d) => {
      const matchesSearch =
        !searchQuery ||
        d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.seller.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === "All" || d.status === statusFilter;
      return matchesSearch && matchesStatus;
    })
    .sort((a, b) => {
      if (sortOrder === "Newest") return 0;
      const aPrice =
        a.price === "Negotiable" ? 0 : Number(a.price.replace(/[^\d]/g, ""));
      const bPrice =
        b.price === "Negotiable" ? 0 : Number(b.price.replace(/[^\d]/g, ""));
      return sortOrder === "Price Low-High" ? aPrice - bPrice : bPrice - aPrice;
    });

  // Filter finance
  const filteredFinance = SEED_FINANCE.filter((f) => {
    const matchesSearch =
      !searchQuery ||
      f.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.source.toLowerCase().includes(searchQuery.toLowerCase()) ||
      f.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType =
      financeTypeFilter === "All" || f.type === financeTypeFilter;
    const matchesStage =
      financeStageFilter === "All" || f.stage === financeStageFilter;
    return matchesSearch && matchesType && matchesStage;
  });

  const toggleExpand = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const DEAL_STATUSES: (DealStatus | "All")[] = [
    "All",
    "Open",
    "In Discussion",
    "Closed",
  ];
  const FINANCE_TYPES: (FinanceType | "All")[] = [
    "All",
    "Equity",
    "Debt",
    "Grant",
  ];
  const FINANCE_STAGES: (FundingStage | "All")[] = [
    "All",
    "Pre-seed",
    "Seed",
    "Series A",
    "Series B",
    "Growth",
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div
        className="px-6 py-8 border-b border-border/40"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,201,167,0.05) 0%, rgba(99,102,241,0.05) 100%)",
        }}
        data-ocid="economy.header"
      >
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center"
              style={{
                background: "linear-gradient(135deg, #00C9A7 0%, #6366F1 100%)",
              }}
            >
              <TrendingUp className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1
                className="text-2xl font-bold"
                style={{
                  background: "linear-gradient(135deg, #00C9A7, #3B82F6)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                }}
              >
                Economy
              </h1>
              <p className="text-xs text-muted-foreground">
                Discover business deals, funding opportunities, and market
                opportunities across India's startup ecosystem
              </p>
            </div>
          </div>

          {/* Stats bar */}
          <div className="flex flex-wrap gap-4 mt-5">
            {[
              {
                label: "Active Deals",
                value: deals
                  .filter((d) => d.status === "Open")
                  .length.toString(),
                color: "#00C9A7",
              },
              {
                label: "In Discussion",
                value: deals
                  .filter((d) => d.status === "In Discussion")
                  .length.toString(),
                color: "#F59E0B",
              },
              {
                label: "Finance Opportunities",
                value: SEED_FINANCE.length.toString(),
                color: "#6366F1",
              },
              {
                label: "Grants Available",
                value: SEED_FINANCE.filter(
                  (f) => f.type === "Grant",
                ).length.toString(),
                color: "#10B981",
              },
            ].map((stat) => (
              <div
                key={stat.label}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                }}
              >
                <DollarSign
                  className="w-3.5 h-3.5"
                  style={{ color: stat.color }}
                />
                <span
                  className="text-sm font-bold"
                  style={{ color: stat.color }}
                >
                  {stat.value}
                </span>
                <span className="text-xs text-muted-foreground">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-6">
        {/* Tabs */}
        <div
          className="flex gap-1 p-1 rounded-xl mb-6"
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.08)",
          }}
          data-ocid="economy.tabs"
        >
          {(["deals", "finance"] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => {
                setActiveTab(tab);
                setSearchQuery("");
                setExpandedId(null);
              }}
              data-ocid={`economy.tab.${tab}`}
              className="flex-1 py-2 px-4 rounded-lg text-sm font-semibold transition-all duration-200"
              style={
                activeTab === tab
                  ? {
                      background:
                        "linear-gradient(135deg, rgba(0,201,167,0.2), rgba(59,130,246,0.2))",
                      color: "#00C9A7",
                      border: "1px solid rgba(0,201,167,0.25)",
                    }
                  : { color: "var(--muted-foreground)" }
              }
            >
              {tab === "deals" ? "Deals" : "Finance"}
            </button>
          ))}
        </div>

        {/* Search + Filters */}
        <div
          className="flex flex-col sm:flex-row gap-3 mb-5"
          data-ocid="economy.filters"
        >
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder={
                activeTab === "deals"
                  ? "Search deals, sellers…"
                  : "Search opportunities, sources…"
              }
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              data-ocid="economy.search_input"
              className="pl-9 bg-card border-border text-sm"
            />
          </div>

          {activeTab === "deals" && (
            <>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
                <select
                  value={statusFilter}
                  onChange={(e) =>
                    setStatusFilter(e.target.value as DealStatus | "All")
                  }
                  data-ocid="economy.deals.status_filter"
                  className="text-sm rounded-lg border border-border bg-card text-foreground px-3 py-2 focus:outline-none focus:border-primary/50"
                >
                  {DEAL_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s === "All" ? "All Status" : s}
                    </option>
                  ))}
                </select>
              </div>
              <select
                value={sortOrder}
                onChange={(e) =>
                  setSortOrder(e.target.value as typeof sortOrder)
                }
                data-ocid="economy.deals.sort_select"
                className="text-sm rounded-lg border border-border bg-card text-foreground px-3 py-2 focus:outline-none focus:border-primary/50"
              >
                <option value="Newest">Newest First</option>
                <option value="Price Low-High">Price: Low → High</option>
                <option value="Price High-Low">Price: High → Low</option>
              </select>
            </>
          )}

          {activeTab === "finance" && (
            <>
              <div className="flex items-center gap-2">
                <Filter className="w-4 h-4 text-muted-foreground shrink-0" />
                <select
                  value={financeTypeFilter}
                  onChange={(e) =>
                    setFinanceTypeFilter(e.target.value as FinanceType | "All")
                  }
                  data-ocid="economy.finance.type_filter"
                  className="text-sm rounded-lg border border-border bg-card text-foreground px-3 py-2 focus:outline-none focus:border-primary/50"
                >
                  {FINANCE_TYPES.map((t) => (
                    <option key={t} value={t}>
                      {t === "All" ? "All Types" : t}
                    </option>
                  ))}
                </select>
              </div>
              <select
                value={financeStageFilter}
                onChange={(e) =>
                  setFinanceStageFilter(e.target.value as FundingStage | "All")
                }
                data-ocid="economy.finance.stage_filter"
                className="text-sm rounded-lg border border-border bg-card text-foreground px-3 py-2 focus:outline-none focus:border-primary/50"
              >
                {FINANCE_STAGES.map((s) => (
                  <option key={s} value={s}>
                    {s === "All" ? "All Stages" : s}
                  </option>
                ))}
              </select>
            </>
          )}
        </div>

        {/* Deals Tab */}
        {activeTab === "deals" && (
          <div data-ocid="economy.deals.list">
            {filteredDeals.length === 0 ? (
              <div
                className="text-center py-16 rounded-2xl border border-border/40"
                data-ocid="economy.deals.empty_state"
                style={{ background: "rgba(255,255,255,0.02)" }}
              >
                <TrendingUp className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm font-semibold text-foreground">
                  No deals found
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Try adjusting your search or filters
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredDeals.map((deal, idx) => (
                  <DealCard
                    key={deal.id}
                    deal={deal}
                    index={idx + 1}
                    expanded={expandedId === deal.id}
                    onToggle={() => toggleExpand(deal.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}

        {/* Finance Tab */}
        {activeTab === "finance" && (
          <div data-ocid="economy.finance.list">
            {filteredFinance.length === 0 ? (
              <div
                className="text-center py-16 rounded-2xl border border-border/40"
                data-ocid="economy.finance.empty_state"
                style={{ background: "rgba(255,255,255,0.02)" }}
              >
                <DollarSign className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
                <p className="text-sm font-semibold text-foreground">
                  No opportunities found
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Try adjusting your search or filters
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredFinance.map((opp, idx) => (
                  <FinanceCard
                    key={opp.id}
                    opp={opp}
                    index={idx + 1}
                    expanded={expandedId === opp.id}
                    onToggle={() => toggleExpand(opp.id)}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
