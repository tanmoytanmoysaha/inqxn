import { Badge } from "@/components/Badge";
import { GlassCard } from "@/components/GlassCard";
import { GradientText } from "@/components/GradientText";
import {
  Calendar,
  CheckCircle,
  Clock,
  Filter,
  Plus,
  Star,
  Users,
} from "lucide-react";
import { useState } from "react";

interface Advisor {
  id: string;
  name: string;
  initials: string;
  title: string;
  company: string;
  domains: string[];
  hourlyRate: number;
  rating: number;
  sessions: number;
  availability: "Available" | "Busy";
  bio: string;
  gradientFrom: string;
  gradientTo: string;
  responseTime: string;
}

const ADVISORS: Advisor[] = [
  {
    id: "1",
    name: "Kunal Shah",
    initials: "KS",
    title: "Founder & CEO",
    company: "CRED",
    domains: ["FinTech", "Consumer", "Fundraising"],
    hourlyRate: 8000,
    rating: 4.9,
    sessions: 142,
    availability: "Available",
    bio: "Built CRED to 10M+ users. Expert in consumer FinTech, growth loops, and premium brand building.",
    gradientFrom: "#00C9A7",
    gradientTo: "#0099FF",
    responseTime: "Responds in 2h",
  },
  {
    id: "2",
    name: "Ritesh Agarwal",
    initials: "RA",
    title: "Founder & CEO",
    company: "OYO Rooms",
    domains: ["SaaS", "Hospitality", "Scale"],
    hourlyRate: 12000,
    rating: 4.8,
    sessions: 89,
    availability: "Busy",
    bio: "Scaled OYO to 80+ countries as a first-generation entrepreneur. Expert in scaling operations globally.",
    gradientFrom: "#7C3AED",
    gradientTo: "#0099FF",
    responseTime: "Responds in 24h",
  },
  {
    id: "3",
    name: "Ghazal Alagh",
    initials: "GA",
    title: "Co-Founder",
    company: "Mamaearth",
    domains: ["D2C", "Marketing", "Product"],
    hourlyRate: 6500,
    rating: 4.9,
    sessions: 178,
    availability: "Available",
    bio: "Co-built India's fastest D2C unicorn. Passionate about purpose-led brand building and digital marketing.",
    gradientFrom: "#FF6B6B",
    gradientTo: "#FFD43B",
    responseTime: "Responds in 4h",
  },
  {
    id: "4",
    name: "Suhail Sameer",
    initials: "SS",
    title: "CEO",
    company: "BharatPe",
    domains: ["FinTech", "B2B", "Fundraising"],
    hourlyRate: 7500,
    rating: 4.7,
    sessions: 64,
    availability: "Available",
    bio: "Led BharatPe's explosive growth across Bharat. Deep expertise in zero-to-one B2B fintech strategy.",
    gradientFrom: "#0099FF",
    gradientTo: "#00C9A7",
    responseTime: "Responds in 6h",
  },
  {
    id: "5",
    name: "Vineeta Singh",
    initials: "VS",
    title: "CEO & Co-Founder",
    company: "SUGAR Cosmetics",
    domains: ["D2C", "Product", "Leadership"],
    hourlyRate: 5500,
    rating: 4.8,
    sessions: 203,
    availability: "Available",
    bio: "Turned down Rs 1Cr Goldman offer to build SUGAR. Expert in product-led growth and resilient leadership.",
    gradientFrom: "#FF6B6B",
    gradientTo: "#7C3AED",
    responseTime: "Responds in 3h",
  },
  {
    id: "6",
    name: "Deepinder Goyal",
    initials: "DG",
    title: "Founder & CEO",
    company: "Zomato",
    domains: ["Marketplace", "Growth", "SaaS"],
    hourlyRate: 15000,
    rating: 4.9,
    sessions: 47,
    availability: "Busy",
    bio: "Built Zomato from a menu digitization startup to a public market leader. Master of marketplace economics.",
    gradientFrom: "#FF6B6B",
    gradientTo: "#FFD43B",
    responseTime: "Responds in 48h",
  },
];

type DomainFilter =
  | "All"
  | "FinTech"
  | "D2C"
  | "SaaS"
  | "Marketing"
  | "Product";
const DOMAIN_FILTERS: DomainFilter[] = [
  "All",
  "FinTech",
  "D2C",
  "SaaS",
  "Marketing",
  "Product",
];

function StarRating({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-1">
      <Star className="w-3.5 h-3.5 fill-[#FFD43B] text-[#FFD43B]" />
      <span className="text-sm font-semibold" style={{ color: "#FFD43B" }}>
        {rating}
      </span>
    </span>
  );
}

function AdvisorCard({ advisor, index }: { advisor: Advisor; index: number }) {
  const [booked, setBooked] = useState(false);

  return (
    <div
      className="opacity-0 animate-[fadeInUp_0.5s_ease_forwards]"
      style={{ animationDelay: `${index * 0.08}s` }}
    >
      <GlassCard
        hover
        className="p-5 h-full flex flex-col gap-4"
        data-ocid={`advisory.item.${index + 1}`}
      >
        {/* Header */}
        <div className="flex items-start gap-3">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold text-white shrink-0"
            style={{
              background: `linear-gradient(135deg, ${advisor.gradientFrom}, ${advisor.gradientTo})`,
            }}
          >
            {advisor.initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3 className="font-display font-semibold text-foreground">
                {advisor.name}
              </h3>
              <span
                className={`text-xs px-2 py-0.5 rounded-full font-medium border ${
                  advisor.availability === "Available"
                    ? "bg-emerald-500/15 text-emerald-400 border-emerald-500/25"
                    : "bg-amber-500/15 text-amber-400 border-amber-500/25"
                }`}
              >
                {advisor.availability === "Available"
                  ? "● Available"
                  : "● Busy"}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">
              {advisor.title} @ {advisor.company}
            </p>
            <div className="flex items-center gap-3 mt-1">
              <StarRating rating={advisor.rating} />
              <span className="text-xs text-muted-foreground flex items-center gap-1">
                <Users className="w-3 h-3" />
                {advisor.sessions} sessions
              </span>
            </div>
          </div>
        </div>

        {/* Bio */}
        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2">
          {advisor.bio}
        </p>

        {/* Domains */}
        <div className="flex flex-wrap gap-1.5">
          {advisor.domains.map((d) => (
            <Badge key={d} variant="primary" className="text-xs">
              {d}
            </Badge>
          ))}
        </div>

        {/* Meta */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {advisor.responseTime}
          </span>
          <span className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            30 / 60 min slots
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-border mt-auto">
          <div>
            <span className="text-xs text-muted-foreground">Starting at</span>
            <div
              className="font-bold text-base font-display"
              style={{ color: "#FFD43B" }}
            >
              ₹{Math.round(advisor.hourlyRate / 2).toLocaleString("en-IN")}
              <span className="text-xs font-normal text-muted-foreground">
                /30min
              </span>
            </div>
          </div>
          <button
            type="button"
            data-ocid={`advisory.book_button.${index + 1}`}
            onClick={() => setBooked(true)}
            disabled={booked || advisor.availability === "Busy"}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-smooth ${
              booked
                ? "bg-emerald-500/20 text-emerald-400 cursor-default"
                : advisor.availability === "Busy"
                  ? "bg-muted text-muted-foreground cursor-not-allowed opacity-60"
                  : "text-white hover:opacity-90 hover:scale-105 active:scale-95"
            }`}
            style={
              !booked && advisor.availability !== "Busy"
                ? { background: "linear-gradient(135deg, #00C9A7, #0099FF)" }
                : undefined
            }
          >
            {booked ? (
              <>
                <CheckCircle className="w-3.5 h-3.5" />
                Session Booked!
              </>
            ) : advisor.availability === "Busy" ? (
              "Unavailable"
            ) : (
              "Book 30min Session"
            )}
          </button>
        </div>
      </GlassCard>
    </div>
  );
}

export default function Advisory() {
  const [activeFilter, setActiveFilter] = useState<DomainFilter>("All");
  const [priceFilter, setPriceFilter] = useState<
    "all" | "under5k" | "5k-10k" | "above10k"
  >("all");
  const [availabilityFilter, setAvailabilityFilter] = useState<
    "all" | "available"
  >("all");

  let filtered = ADVISORS;
  if (activeFilter !== "All") {
    filtered = filtered.filter((a) => a.domains.includes(activeFilter));
  }
  if (priceFilter === "under5k") {
    filtered = filtered.filter((a) => a.hourlyRate < 5000);
  } else if (priceFilter === "5k-10k") {
    filtered = filtered.filter(
      (a) => a.hourlyRate >= 5000 && a.hourlyRate <= 10000,
    );
  } else if (priceFilter === "above10k") {
    filtered = filtered.filter((a) => a.hourlyRate > 10000);
  }
  if (availabilityFilter === "available") {
    filtered = filtered.filter((a) => a.availability === "Available");
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative hero-gradient pt-12 pb-8 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-medium mb-4">
            <Users className="w-3.5 h-3.5" />
            1:1 Advisory Sessions
          </div>
          <h1 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-3">
            <GradientText>Get 1:1 Time</GradientText>{" "}
            <span className="text-foreground">with Top Founders</span>
          </h1>
          <p className="text-muted-foreground max-w-xl mx-auto text-sm leading-relaxed">
            Book focused sessions with India's most respected founders,
            investors, and operators. Get real answers, not generic advice.
          </p>

          {/* Stats */}
          <div className="flex items-center justify-center gap-6 mt-6 text-xs text-muted-foreground">
            {[
              { label: "Experts", value: "60+" },
              { label: "Sessions Done", value: "2.4K+" },
              { label: "Avg Rating", value: "4.8★" },
            ].map((s) => (
              <div key={s.label} className="text-center">
                <div className="text-lg font-bold text-foreground font-display">
                  {s.value}
                </div>
                <div>{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="sticky top-0 z-10 bg-background/80 backdrop-blur-md border-b border-border px-4 py-3">
        <div className="max-w-5xl mx-auto flex flex-wrap gap-3 items-center">
          {/* Domain filter */}
          <div className="flex gap-2 overflow-x-auto scrollbar-hide flex-1">
            {DOMAIN_FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                data-ocid={`advisory.filter.${f.toLowerCase()}`}
                onClick={() => setActiveFilter(f)}
                className={`shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-smooth border ${
                  activeFilter === f
                    ? "border-transparent text-white"
                    : "bg-transparent border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                }`}
                style={
                  activeFilter === f
                    ? {
                        background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                      }
                    : undefined
                }
              >
                {f}
              </button>
            ))}
          </div>

          {/* Right filters */}
          <div className="flex items-center gap-2">
            <Filter className="w-3.5 h-3.5 text-muted-foreground" />
            <select
              data-ocid="advisory.price_filter"
              value={priceFilter}
              onChange={(e) =>
                setPriceFilter(e.target.value as typeof priceFilter)
              }
              className="bg-card border border-border rounded-lg px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="all">All Prices</option>
              <option value="under5k">Under ₹5K/hr</option>
              <option value="5k-10k">₹5K–₹10K/hr</option>
              <option value="above10k">Above ₹10K/hr</option>
            </select>
            <select
              data-ocid="advisory.availability_filter"
              value={availabilityFilter}
              onChange={(e) =>
                setAvailabilityFilter(
                  e.target.value as typeof availabilityFilter,
                )
              }
              className="bg-card border border-border rounded-lg px-2 py-1 text-xs text-foreground focus:outline-none focus:ring-1 focus:ring-primary"
            >
              <option value="all">All Advisors</option>
              <option value="available">Available Now</option>
            </select>
            {/* Become Advisor button */}
            <button
              type="button"
              data-ocid="advisory.become_advisor_button"
              className="shrink-0 h-8 px-3 font-semibold text-xs rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 flex items-center gap-1 transition-all"
            >
              <Plus className="w-3 h-3" /> Become Advisor
            </button>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-5xl mx-auto px-4 py-8">
        <p className="text-sm text-muted-foreground mb-6">
          <span className="text-foreground font-semibold">
            {filtered.length}
          </span>{" "}
          advisors found
        </p>

        {filtered.length === 0 ? (
          <div data-ocid="advisory.empty_state" className="text-center py-16">
            <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">
              No advisors match your filters.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filtered.map((advisor, i) => (
              <AdvisorCard key={advisor.id} advisor={advisor} index={i} />
            ))}
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}
