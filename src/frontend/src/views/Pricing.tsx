import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  ChevronDown,
  ChevronUp,
  Crown,
  HelpCircle,
  Minus,
  Rocket,
  Star,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { useDemoAuth } from "../contexts/DemoAuthContext";

// ── Plan definitions (from INQXN pricing spreadsheet) ────────────────────────

const PLANS = [
  {
    key: "plus" as const,
    name: "Plus",
    monthlyPrice: 99,
    annualMonthlyPrice: 79,
    annualTotal: 948,
    tagline: "Get started & explore",
    icon: Zap,
    color: "#3B82F6",
    gradient: "from-[#3B82F6]/20 to-cyan-500/20",
    border: "rgba(59,130,246,0.4)",
    glow: "rgba(59,130,246,0.18)",
    cta: "Start with Plus",
    popular: false,
    highlights: [
      "50 connections",
      "Basic feeds & polls",
      "View events",
      "20% comm. on calls",
    ],
  },
  {
    key: "pro" as const,
    name: "Pro",
    monthlyPrice: 499,
    annualMonthlyPrice: 399,
    annualTotal: 4788,
    tagline: "For serious networkers",
    icon: Star,
    color: "#00C9A7",
    gradient: "from-[#00C9A7]/20 to-[#0099FF]/20",
    border: "rgba(0,201,167,0.5)",
    glow: "rgba(0,201,167,0.25)",
    cta: "Go Pro",
    popular: true,
    highlights: [
      "500 connections",
      "Create 2 events/mo",
      "Book advisory 5/mo",
      "₹2,000 ad credit",
    ],
  },
  {
    key: "premium" as const,
    name: "Premium",
    monthlyPrice: 1499,
    annualMonthlyPrice: 1199,
    annualTotal: 14388,
    tagline: "For founders & creators",
    icon: Rocket,
    color: "#A855F7",
    gradient: "from-[#A855F7]/20 to-[#0099FF]/20",
    border: "rgba(168,85,247,0.4)",
    glow: "rgba(168,85,247,0.18)",
    cta: "Go Premium",
    popular: false,
    highlights: [
      "5,000 connections",
      "Create 10 events/mo",
      "15% comm. on calls",
      "₹5,000 ad credit",
    ],
  },
  {
    key: "prime" as const,
    name: "Prime",
    monthlyPrice: 2499,
    annualMonthlyPrice: 1999,
    annualTotal: 23988,
    tagline: "For power users & leaders",
    icon: Crown,
    color: "#FFD43B",
    gradient: "from-[#FFD43B]/20 to-[#FFA500]/20",
    border: "rgba(255,212,59,0.45)",
    glow: "rgba(255,212,59,0.22)",
    cta: "Contact Sales",
    popular: false,
    highlights: [
      "Unlimited connections",
      "Unlimited events",
      "10% comm. on calls",
      "₹15,000 ad credit",
    ],
  },
] as const;

type PlanKey = "plus" | "pro" | "premium" | "prime";

interface FeatureRow {
  label: string;
  values: Record<PlanKey, string>;
  commission?: string;
  qmail?: boolean;
}

const FEATURE_ROWS: FeatureRow[] = [
  {
    label: "Qmail (message anyone)",
    values: {
      plus: "❌",
      pro: "50/month",
      premium: "200/month",
      prime: "Unlimited",
    },
    qmail: true,
  },
  {
    label: "Connections",
    values: { plus: "50", pro: "500", premium: "5,000", prime: "Unlimited" },
  },
  {
    label: "Feeds",
    values: {
      plus: "Basic",
      pro: "Advanced",
      premium: "Premium",
      prime: "Full Access",
    },
  },
  {
    label: "Polls",
    values: {
      plus: "2/month",
      pro: "10/month",
      premium: "Unlimited",
      prime: "Unlimited",
    },
  },
  {
    label: "Events",
    values: {
      plus: "View only",
      pro: "Create 2/mo",
      premium: "Create 10/mo",
      prime: "Unlimited",
    },
    commission: "2% ticket fee",
  },
  {
    label: "Chat / Audio / Video",
    values: {
      plus: "20% comm.",
      pro: "20% comm.",
      premium: "15% comm.",
      prime: "10% comm.",
    },
    commission: "10–20% comm.",
  },
  {
    label: "Advisory",
    values: {
      plus: "View only",
      pro: "Book 5/mo",
      premium: "Book 20/mo",
      prime: "Unlimited",
    },
    commission: "10–15% booking",
  },
  {
    label: "Boardroom",
    values: {
      plus: "View only",
      pro: "Join 5/mo",
      premium: "Host & Join",
      prime: "Full Access",
    },
  },
  {
    label: "Jobs",
    values: {
      plus: "Apply only",
      pro: "Post 3/mo",
      premium: "Post 15/mo",
      prime: "Unlimited",
    },
  },
  {
    label: "Fundraiser",
    values: {
      plus: "View only",
      pro: "1 Campaign",
      premium: "3 Campaigns",
      prime: "Unlimited",
    },
  },
  {
    label: "Marketplace",
    values: {
      plus: "Browse only",
      pro: "List 5 items",
      premium: "List 25 items",
      prime: "Unlimited",
    },
    commission: "5–8% platform fee",
  },
  {
    label: "Insights",
    values: {
      plus: "Basic",
      pro: "Standard",
      premium: "Advanced",
      prime: "Full Analytics",
    },
  },
  {
    label: "Exchange (Equity)",
    values: {
      plus: "View only",
      pro: "1 Listing",
      premium: "5 Listings",
      prime: "Unlimited",
    },
    commission: "1–2% equity fee",
  },
  {
    label: "Advertising / Promotions",
    values: {
      plus: "❌",
      pro: "₹2,000 credit",
      premium: "₹5,000 credit",
      prime: "₹15,000 credit",
    },
    commission: "10% ad spend",
  },
  {
    label: "Know-How",
    values: {
      plus: "View 5/mo",
      pro: "Access All",
      premium: "Create & Sell",
      prime: "Premium Creator",
    },
  },
  {
    label: "Workstation / Collab Hub",
    values: {
      plus: "❌",
      pro: "1 Project",
      premium: "5 Projects",
      prime: "Unlimited",
    },
    commission: "2% platform fee",
  },
];

const COMMISSION_RATES = [
  {
    type: "Chat / Audio / Video",
    rate: "10–20%",
    note: "Depends on plan tier",
  },
  { type: "Ticket Sales (Events)", rate: "2%", note: "Per transaction" },
  { type: "Marketplace", rate: "5–8%", note: "Per sale" },
  { type: "Advisory Booking", rate: "10–15%", note: "Per session booked" },
  { type: "Ad Spend", rate: "10%", note: "Per campaign budget" },
  { type: "Equity / Exchange", rate: "1–2%", note: "Per listing deal" },
];

const FAQS = [
  {
    q: "Can I switch plans anytime?",
    a: "Yes! You can upgrade or downgrade your plan at any time. Upgrades take effect immediately; downgrades take effect at the next billing cycle.",
  },
  {
    q: "What does the annual billing discount mean?",
    a: "Choosing annual billing saves you 20% compared to monthly billing. You pay upfront for the full year and get two months free effectively.",
  },
  {
    q: "What are commissions and when do they apply?",
    a: "Commissions are a percentage of revenue processed through INQXN — such as paid calls, event tickets, marketplace sales, or advisory bookings. They vary by transaction type and your plan tier.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes — use our Demo Login to explore all features with sample data at no cost. You can upgrade to a paid plan whenever you're ready.",
  },
  {
    q: "Are prices inclusive of taxes?",
    a: "All displayed prices are exclusive of applicable GST. GST will be added at checkout based on your billing details. No other hidden fees.",
  },
];

// ── Cell rendering helpers ────────────────────────────────────────────────────

function CellValue({ value, planColor }: { value: string; planColor: string }) {
  if (value === "❌") {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-red-500/10">
        <X className="w-3.5 h-3.5 text-red-400" />
      </span>
    );
  }
  if (value === "✅") {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-emerald-500/10">
        <Check className="w-3.5 h-3.5 text-emerald-400" />
      </span>
    );
  }
  if (value === "—") {
    return (
      <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-muted/30">
        <Minus className="w-3.5 h-3.5 text-muted-foreground/40" />
      </span>
    );
  }
  // Text value — show as styled label
  return (
    <span
      className="text-[11px] font-medium leading-tight block text-center"
      style={{ color: planColor }}
    >
      {value}
    </span>
  );
}

// ── FAQ accordion ─────────────────────────────────────────────────────────────

function FAQItem({ q, a, idx }: { q: string; a: string; idx: number }) {
  const [open, setOpen] = useState(false);
  return (
    <div
      className="glass-card rounded-xl border border-white/[0.08] overflow-hidden transition-all duration-200"
      data-ocid={`pricing.faq.item.${idx + 1}`}
    >
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left hover:bg-white/[0.04] transition-smooth"
        aria-expanded={open}
      >
        <span className="text-sm font-semibold text-foreground">{q}</span>
        {open ? (
          <ChevronUp className="w-4 h-4 text-muted-foreground shrink-0" />
        ) : (
          <ChevronDown className="w-4 h-4 text-muted-foreground shrink-0" />
        )}
      </button>
      {open && (
        <div className="px-5 pb-4 pt-0">
          <p className="text-sm text-muted-foreground leading-relaxed">{a}</p>
        </div>
      )}
    </div>
  );
}

// ── Main Component ────────────────────────────────────────────────────────────

export default function Pricing() {
  const navigate = useNavigate();
  const { setDemoMode } = useDemoAuth();
  const [annual, setAnnual] = useState(false);

  const handleCTA = (planKey: PlanKey) => {
    if (planKey === "prime") {
      // Contact Sales — for now scroll to FAQ or open demo
      document
        .getElementById("pricing-faq")
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setDemoMode(true);
    navigate({ to: "/dashboard" });
  };

  const formatPrice = (monthly: number, annualMonthly: number) => {
    const price = annual ? annualMonthly : monthly;
    return `₹${price.toLocaleString("en-IN")}`;
  };

  return (
    <div className="min-h-screen bg-background pb-24 overflow-x-hidden">
      {/* Ambient glows */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 65% 45% at 50% -5%, rgba(0,201,167,0.14), transparent 70%), radial-gradient(ellipse 40% 35% at 90% 60%, rgba(168,85,247,0.1), transparent 70%)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-12">
        {/* ── Hero ── */}
        <div className="text-center mb-12" data-ocid="pricing.hero.section">
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass-card text-xs font-semibold mb-5"
            style={{
              border: "1px solid rgba(0,201,167,0.3)",
              color: "#00C9A7",
            }}
          >
            <Crown className="w-3.5 h-3.5" style={{ color: "#FFD43B" }} />
            Simple, Transparent Pricing
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-3 leading-tight">
            Choose Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              INQXN Plan
            </span>
          </h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto mb-2">
            India&apos;s Quick &amp; Xtreme Networks — from exploring to
            leading, unlock every layer.
          </p>
          <p className="text-sm text-muted-foreground/60 max-w-lg mx-auto">
            All prices in INR · Exclusive of GST · Cancel anytime
          </p>

          {/* Billing toggle */}
          <div
            className="flex items-center justify-center gap-3 mt-8"
            data-ocid="pricing.billing.toggle"
          >
            <span
              className={`text-sm font-medium ${!annual ? "text-foreground" : "text-muted-foreground"}`}
            >
              Monthly
            </span>
            <button
              type="button"
              role="switch"
              aria-checked={annual}
              onClick={() => setAnnual((v) => !v)}
              data-ocid="pricing.annual.switch"
              className="relative w-12 h-6 rounded-full transition-all duration-300"
              style={{
                background: annual
                  ? "linear-gradient(135deg, #00C9A7, #0099FF)"
                  : "rgba(255,255,255,0.1)",
                border: "1px solid rgba(255,255,255,0.15)",
              }}
            >
              <span
                className="absolute top-0.5 w-5 h-5 rounded-full bg-white shadow-md transition-all duration-300"
                style={{ left: annual ? "calc(100% - 22px)" : "2px" }}
              />
            </button>
            <span
              className={`text-sm font-medium ${annual ? "text-foreground" : "text-muted-foreground"}`}
            >
              Annual
            </span>
            <span
              className="text-xs font-bold px-2.5 py-1 rounded-full"
              style={{
                background: annual
                  ? "rgba(0,201,167,0.15)"
                  : "rgba(255,255,255,0.06)",
                color: annual ? "#00C9A7" : "#888",
                border: `1px solid ${annual ? "rgba(0,201,167,0.3)" : "rgba(255,255,255,0.08)"}`,
                transition: "all 0.3s ease",
              }}
            >
              Save 20%
            </span>
          </div>
        </div>

        {/* ── Plan Cards ── */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-16"
          data-ocid="pricing.plans.section"
        >
          {PLANS.map((plan, idx) => {
            const Icon = plan.icon;
            return (
              <div
                key={plan.key}
                data-ocid={`pricing.plan.item.${idx + 1}`}
                className="relative rounded-2xl p-6 flex flex-col glass-card transition-all duration-300 hover:scale-[1.025] hover:shadow-xl"
                style={{
                  border: `1.5px solid ${plan.border}`,
                  boxShadow: plan.popular
                    ? `0 0 48px ${plan.glow}, 0 8px 32px rgba(0,0,0,0.2)`
                    : "0 4px 16px rgba(0,0,0,0.12)",
                }}
              >
                {/* Popular badge */}
                {plan.popular && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 text-xs font-extrabold px-4 py-1.5 rounded-full text-black tracking-wide shadow-lg"
                    style={{
                      background: "linear-gradient(90deg, #00C9A7, #0099FF)",
                      boxShadow: "0 4px 14px rgba(0,201,167,0.4)",
                    }}
                  >
                    ⭐ Most Popular
                  </div>
                )}

                {/* Plan icon & name */}
                <div className="flex items-center gap-3 mb-5 mt-1">
                  <div
                    className={`w-11 h-11 rounded-xl bg-gradient-to-br ${plan.gradient} flex items-center justify-center border border-white/10 shrink-0`}
                  >
                    <Icon className="w-5 h-5" style={{ color: plan.color }} />
                  </div>
                  <div>
                    <h3
                      className="font-display font-bold text-lg leading-none"
                      style={{ color: plan.color }}
                    >
                      {plan.name}
                    </h3>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {plan.tagline}
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="mb-4">
                  <div className="flex items-end gap-1.5">
                    <span className="font-display text-4xl font-extrabold text-foreground leading-none">
                      {formatPrice(plan.monthlyPrice, plan.annualMonthlyPrice)}
                    </span>
                    <span className="text-sm text-muted-foreground mb-0.5">
                      /mo
                    </span>
                  </div>
                  {annual && (
                    <p className="text-xs text-muted-foreground mt-1.5">
                      Billed ₹{plan.annualTotal.toLocaleString("en-IN")}/year
                    </p>
                  )}
                  {!annual && (
                    <p className="text-xs mt-1.5" style={{ color: "#00C9A7" }}>
                      Save ₹
                      {Math.round(plan.monthlyPrice * 12 * 0.2).toLocaleString(
                        "en-IN",
                      )}
                      /yr with annual
                    </p>
                  )}
                  <p
                    className="text-xs font-semibold mt-1"
                    style={{ color: "#FFD43B" }}
                  >
                    + GST applicable
                  </p>
                </div>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-6 flex-1">
                  {plan.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2 text-xs text-muted-foreground"
                    >
                      <span
                        className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                        style={{ background: `${plan.color}22` }}
                      >
                        <Check
                          className="w-2.5 h-2.5"
                          style={{ color: plan.color }}
                        />
                      </span>
                      {h}
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Button
                  size="sm"
                  onClick={() => handleCTA(plan.key)}
                  data-ocid={`pricing.plan.cta.${idx + 1}`}
                  className="w-full font-bold text-sm h-10 transition-all duration-200 hover:scale-[1.03]"
                  style={
                    plan.popular
                      ? {
                          background:
                            "linear-gradient(135deg, #00C9A7, #0099FF)",
                          color: "white",
                          border: "none",
                          boxShadow: "0 4px 20px rgba(0,201,167,0.35)",
                        }
                      : {
                          background: `${plan.color}18`,
                          color: plan.color,
                          border: `1px solid ${plan.color}44`,
                        }
                  }
                >
                  {plan.cta}
                  <ArrowRight className="w-3.5 h-3.5 ml-1.5" />
                </Button>
              </div>
            );
          })}
        </div>

        {/* ── Feature Comparison Table ── */}
        <div
          className="glass-card rounded-2xl overflow-hidden mb-16"
          style={{ border: "1px solid rgba(255,255,255,0.08)" }}
          data-ocid="pricing.comparison.table"
        >
          <div className="px-6 py-5 border-b border-white/[0.07]">
            <h2 className="font-display text-2xl font-bold">
              Full Feature Comparison
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              See exactly what you get with each INQXN plan across all 15
              modules.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b border-white/[0.07]">
                  <th className="text-left px-6 py-4 text-sm font-semibold text-muted-foreground w-[28%]">
                    Feature / Module
                  </th>
                  {PLANS.map((plan) => (
                    <th
                      key={plan.key}
                      className="text-center px-3 py-4 text-sm font-bold w-[14%]"
                      style={{ color: plan.color }}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <span>{plan.name}</span>
                        <span className="text-[11px] font-normal text-muted-foreground">
                          {formatPrice(
                            plan.monthlyPrice,
                            plan.annualMonthlyPrice,
                          )}
                          /mo
                        </span>
                      </div>
                    </th>
                  ))}
                  <th className="text-center px-3 py-4 text-xs font-semibold text-muted-foreground w-[16%]">
                    Commission
                  </th>
                </tr>
              </thead>
              <tbody>
                {FEATURE_ROWS.map((row, i) => (
                  <tr
                    key={row.label}
                    className={`border-b transition-colors hover:bg-white/[0.03] ${
                      row.qmail
                        ? "bg-gradient-to-r from-[rgba(0,201,167,0.06)] to-[rgba(255,212,59,0.04)] border-white/[0.08]"
                        : i % 2 === 0
                          ? "bg-transparent border-white/[0.04]"
                          : "bg-white/[0.015] border-white/[0.04]"
                    }`}
                  >
                    <td className="px-6 py-3.5 text-sm font-medium text-foreground/90">
                      <div className="flex items-center gap-2">
                        {row.qmail && (
                          <span
                            className="text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-wide"
                            style={{
                              background:
                                "linear-gradient(135deg, rgba(0,201,167,0.15), rgba(255,212,59,0.12))",
                              color: "#00C9A7",
                              border: "1px solid rgba(0,201,167,0.25)",
                            }}
                          >
                            Qmail
                          </span>
                        )}
                        {row.label}
                      </div>
                    </td>
                    {PLANS.map((plan) => (
                      <td
                        key={plan.key}
                        className="px-3 py-3.5 text-center align-middle"
                      >
                        <div className="flex items-center justify-center">
                          <CellValue
                            value={row.values[plan.key]}
                            planColor={plan.color}
                          />
                        </div>
                      </td>
                    ))}
                    <td className="px-3 py-3.5 text-center">
                      {row.commission ? (
                        <span
                          className="text-[10px] font-semibold px-2 py-1 rounded-full leading-tight inline-block"
                          style={{
                            background: "rgba(255,212,59,0.1)",
                            color: "#FFD43B",
                            border: "1px solid rgba(255,212,59,0.2)",
                          }}
                        >
                          {row.commission}
                        </span>
                      ) : (
                        <span className="text-muted-foreground/30 text-xs">
                          —
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="px-6 py-4 border-t border-white/[0.07] bg-white/[0.015]">
            <p className="text-xs text-muted-foreground">
              * Commissions apply only to transactions processed through INQXN.
              Annual billing saves 20% vs monthly.{" "}
              <span style={{ color: "#FFD43B" }}>
                All prices exclusive of GST. GST added at checkout.
              </span>
            </p>
          </div>
        </div>

        {/* ── Commission Structure ── */}
        <div className="mb-16" data-ocid="pricing.commission.section">
          <div className="text-center mb-8">
            <h2 className="font-display text-2xl sm:text-3xl font-extrabold mb-2">
              Platform{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #FFD43B, #FFA500)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Commission Structure
              </span>
            </h2>
            <p className="text-muted-foreground max-w-md mx-auto text-sm">
              INQXN takes a small platform fee on revenue generated — so we
              succeed when you do.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {COMMISSION_RATES.map(({ type, rate, note }, idx) => (
              <div
                key={type}
                data-ocid={`pricing.commission.item.${idx + 1}`}
                className="glass-card rounded-xl p-5 border border-white/[0.08] hover:border-white/[0.14] transition-smooth"
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <h4 className="text-sm font-semibold text-foreground leading-snug">
                    {type}
                  </h4>
                  <span
                    className="text-base font-extrabold font-display shrink-0"
                    style={{ color: "#FFD43B" }}
                  >
                    {rate}
                  </span>
                </div>
                <p className="text-xs text-muted-foreground">{note}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── FAQ ── */}
        <div className="mb-16" id="pricing-faq" data-ocid="pricing.faq.section">
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-2 mb-3">
              <HelpCircle className="w-5 h-5" style={{ color: "#0099FF" }} />
              <h2 className="font-display text-2xl sm:text-3xl font-extrabold">
                Frequently Asked Questions
              </h2>
            </div>
            <p className="text-muted-foreground text-sm max-w-md mx-auto">
              Everything you need to know about INQXN pricing.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((faq, idx) => (
              <FAQItem key={faq.q} q={faq.q} a={faq.a} idx={idx} />
            ))}
          </div>
        </div>

        {/* ── Bottom CTA ── */}
        <div className="text-center" data-ocid="pricing.cta.section">
          <div
            className="relative inline-block w-full max-w-2xl rounded-3xl px-8 py-12 overflow-hidden glass-card"
            style={{
              border: "1px solid rgba(0,201,167,0.2)",
              background:
                "linear-gradient(135deg, rgba(0,201,167,0.07), rgba(0,153,255,0.05))",
            }}
          >
            {/* Decorative blob */}
            <div
              className="absolute inset-0 pointer-events-none"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(ellipse 55% 40% at 50% 110%, rgba(0,201,167,0.15), transparent)",
              }}
            />
            <div className="relative z-10">
              <Crown
                className="w-10 h-10 mx-auto mb-4"
                style={{ color: "#FFD43B" }}
              />
              <h3 className="font-display text-3xl font-extrabold mb-2">
                Not sure which plan?
              </h3>
              <p className="text-muted-foreground mb-7 max-w-sm mx-auto leading-relaxed">
                Explore the full platform free with our demo — no card required.
                Upgrade whenever you&apos;re ready.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button
                  size="lg"
                  data-ocid="pricing.demo.primary_button"
                  onClick={() => {
                    setDemoMode(true);
                    navigate({ to: "/dashboard" });
                  }}
                  className="text-white border-0 font-bold hover:opacity-90 transition-smooth hover:scale-[1.02] h-12 px-8"
                  style={{
                    background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                    boxShadow: "0 8px 30px rgba(0,201,167,0.35)",
                  }}
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Try Demo Free
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
                <Link to="/" className="inline-flex">
                  <Button
                    size="lg"
                    variant="outline"
                    data-ocid="pricing.back.button"
                    className="border-white/10 hover:bg-white/[0.06] hover:border-white/20 font-semibold h-12 bg-transparent"
                  >
                    Back to Home
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
