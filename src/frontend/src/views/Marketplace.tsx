import { GlassCard } from "@/components/GlassCard";
import { GradientText } from "@/components/GradientText";
import {
  Clock,
  Code2,
  MessageCircle,
  Plus,
  ShoppingBag,
  Star,
  TrendingUp,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

type Category =
  | "All"
  | "Development"
  | "Design"
  | "Marketing"
  | "Legal"
  | "Finance"
  | "Data";

interface MarketplaceListing {
  id: string;
  sellerName: string;
  sellerInitials: string;
  sellerColor: string;
  sellerTagline: string;
  title: string;
  description: string;
  category: Exclude<Category, "All">;
  skills: string[];
  deliveryTime: string;
  orders: number;
  price: string;
  priceNote?: string;
  rating: number;
  available: boolean;
}

const LISTINGS: MarketplaceListing[] = [
  {
    id: "1",
    sellerName: "Rohan Kapoor",
    sellerInitials: "RK",
    sellerColor: "from-teal-500 to-blue-500",
    sellerTagline: "Full-Stack Architect · 6 yrs exp",
    title: "Full-Stack MVP Development",
    description:
      "End-to-end startup MVP with React, Node.js, and MongoDB. I'll architect, build, and deploy your product-ready MVP.",
    category: "Development",
    skills: ["React", "Node.js", "MongoDB"],
    deliveryTime: "14 days",
    orders: 28,
    price: "₹35,000",
    rating: 4.9,
    available: true,
  },
  {
    id: "2",
    sellerName: "Meera Nair",
    sellerInitials: "MN",
    sellerColor: "from-purple-500 to-pink-500",
    sellerTagline: "Brand Designer · Figma Expert",
    title: "Brand Identity & Design System",
    description:
      "Complete brand identity: logo, color palette, typography, and Figma design system kit tailored for startups.",
    category: "Design",
    skills: ["Figma", "Branding", "UI/UX"],
    deliveryTime: "7 days",
    orders: 45,
    price: "₹18,000",
    rating: 4.8,
    available: true,
  },
  {
    id: "3",
    sellerName: "Vikram Shah",
    sellerInitials: "VS",
    sellerColor: "from-amber-500 to-orange-500",
    sellerTagline: "Growth Marketer · SEO Specialist",
    title: "SEO & Growth Strategy",
    description:
      "Monthly growth package: keyword strategy, on-page SEO, content calendar, and weekly analytics reporting.",
    category: "Marketing",
    skills: ["SEO", "Analytics", "Content"],
    deliveryTime: "Ongoing",
    orders: 32,
    price: "₹12,000",
    priceNote: "/mo",
    rating: 4.7,
    available: false,
  },
  {
    id: "4",
    sellerName: "Aditi Gupta",
    sellerInitials: "AG",
    sellerColor: "from-rose-500 to-red-500",
    sellerTagline: "Startup Lawyer · DPDP & IP Expert",
    title: "Legal Tech Compliance Audit",
    description:
      "Startup legal health check: incorporation docs, DPDP compliance, IP audit, and term sheet review for founders.",
    category: "Legal",
    skills: ["DPDP", "IP Audit", "Term Sheet"],
    deliveryTime: "5 days",
    orders: 60,
    price: "₹8,000",
    rating: 4.9,
    available: true,
  },
  {
    id: "5",
    sellerName: "Suresh Kumar",
    sellerInitials: "SK",
    sellerColor: "from-blue-500 to-indigo-500",
    sellerTagline: "CFO Advisor · Investor-Grade Models",
    title: "Financial Modeling & Projections",
    description:
      "Investor-grade 3-year financial model with unit economics, runway analysis, and fundraising scenario planning.",
    category: "Finance",
    skills: ["Excel", "DCF", "Unit Economics"],
    deliveryTime: "3 days",
    orders: 22,
    price: "₹15,000",
    rating: 4.8,
    available: true,
  },
  {
    id: "6",
    sellerName: "Priya Iyer",
    sellerInitials: "PI",
    sellerColor: "from-green-500 to-teal-500",
    sellerTagline: "Data Engineer · BI & Analytics",
    title: "Data Analytics Dashboard",
    description:
      "Custom Metabase or Power BI dashboard: KPI tracking, cohort analysis, and automated weekly data digest.",
    category: "Data",
    skills: ["Metabase", "SQL", "Power BI"],
    deliveryTime: "10 days",
    orders: 18,
    price: "₹25,000",
    rating: 4.6,
    available: true,
  },
  {
    id: "7",
    sellerName: "Arjun Dev",
    sellerInitials: "AD",
    sellerColor: "from-purple-500 to-blue-500",
    sellerTagline: "Mobile Dev · Flutter & Firebase",
    title: "Flutter Cross-Platform App",
    description:
      "Production-ready Flutter app for iOS & Android with Firebase integration, auth, and Play Store deployment.",
    category: "Development",
    skills: ["Flutter", "Firebase", "Dart"],
    deliveryTime: "21 days",
    orders: 15,
    price: "₹50,000",
    rating: 4.9,
    available: true,
  },
  {
    id: "8",
    sellerName: "Nisha Patel",
    sellerInitials: "NP",
    sellerColor: "from-pink-500 to-rose-400",
    sellerTagline: "Pitch Strategist · VC Storytelling",
    title: "Investor-Ready Pitch Deck",
    description:
      "Compelling 12–15 slide pitch deck with market research, storytelling, and investor-tested narrative structure.",
    category: "Design",
    skills: ["PowerPoint", "Figma", "Research"],
    deliveryTime: "5 days",
    orders: 38,
    price: "₹22,000",
    rating: 4.8,
    available: false,
  },
];

const CATEGORIES: Category[] = [
  "All",
  "Development",
  "Design",
  "Marketing",
  "Legal",
  "Finance",
  "Data",
];

const CATEGORY_COLORS: Record<Exclude<Category, "All">, string> = {
  Development: "bg-teal-500/20 text-teal-300 border-teal-500/30",
  Design: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Marketing: "bg-yellow-500/20 text-yellow-300 border-yellow-500/30",
  Legal: "bg-red-500/20 text-red-300 border-red-500/30",
  Finance: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Data: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
};

const TOP_SELLERS = [
  {
    name: "Rohan Kapoor",
    initials: "RK",
    color: "from-teal-500 to-blue-500",
    specialty: "Full-Stack Dev",
    services: 12,
  },
  {
    name: "Meera Nair",
    initials: "MN",
    color: "from-purple-500 to-pink-500",
    specialty: "Brand Design",
    services: 8,
  },
  {
    name: "Aditi Gupta",
    initials: "AG",
    color: "from-rose-500 to-red-500",
    specialty: "Legal & Compliance",
    services: 6,
  },
  {
    name: "Suresh Kumar",
    initials: "SK",
    color: "from-blue-500 to-indigo-500",
    specialty: "Finance & CFO",
    services: 9,
  },
  {
    name: "Priya Iyer",
    initials: "PI",
    color: "from-green-500 to-teal-500",
    specialty: "Data & Analytics",
    services: 7,
  },
  {
    name: "Arjun Dev",
    initials: "AD",
    color: "from-purple-500 to-blue-500",
    specialty: "Mobile Apps",
    services: 5,
  },
];

const avatarGradients = [
  "from-teal-500 to-blue-500",
  "from-purple-500 to-pink-500",
  "from-amber-500 to-orange-500",
  "from-blue-500 to-indigo-500",
  "from-green-500 to-teal-500",
  "from-rose-500 to-red-500",
];

function AvatarBubble({
  initials,
  index,
  size = "sm",
}: { initials: string; index: number; size?: "sm" | "lg" }) {
  const gradient = avatarGradients[index % avatarGradients.length];
  const sizeClass = size === "lg" ? "w-10 h-10 text-sm" : "w-7 h-7 text-[10px]";
  return (
    <div
      className={`${sizeClass} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center font-bold text-white shrink-0`}
    >
      {initials}
    </div>
  );
}

function ListingCard({
  listing,
  index,
}: { listing: MarketplaceListing; index: number }) {
  const [contacted, setContacted] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="h-full"
      data-ocid={`marketplace.item.${index + 1}`}
    >
      <GlassCard hover className="p-5 flex flex-col gap-4 h-full">
        {/* Header: title + badges + order count */}
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="font-display font-bold text-foreground text-base leading-snug truncate">
              {listing.title}
            </h3>
            <div className="flex items-center gap-2 mt-1.5 flex-wrap">
              <span
                className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${CATEGORY_COLORS[listing.category]}`}
              >
                {listing.category}
              </span>
              <span
                className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                  listing.available
                    ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                    : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                }`}
              >
                {listing.available ? "Available" : "Busy"}
              </span>
            </div>
          </div>
          <div className="shrink-0 text-center">
            <div
              className="text-lg font-display font-bold"
              style={{
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {listing.orders}
            </div>
            <div className="text-[10px] text-muted-foreground leading-tight">
              orders
              <br />
              done
            </div>
          </div>
        </div>

        {/* Seller block (styled like Team Lead) */}
        <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
          <AvatarBubble
            initials={listing.sellerInitials}
            index={Number.parseInt(listing.id) - 1}
            size="lg"
          />
          <div className="min-w-0">
            <p className="text-[11px] text-muted-foreground">Seller</p>
            <p className="text-xs font-semibold text-foreground truncate">
              {listing.sellerName}
            </p>
            <p className="text-[10px] text-muted-foreground truncate">
              {listing.sellerTagline}
            </p>
          </div>
          <div className="ml-auto shrink-0 flex items-center gap-1">
            <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-semibold text-yellow-400">
              {listing.rating}
            </span>
          </div>
        </div>

        {/* Description */}
        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-2">
          {listing.description}
        </p>

        {/* Skill tags (like tech stack tags) */}
        <div className="flex flex-wrap gap-1.5">
          {listing.skills.map((skill) => (
            <span
              key={skill}
              className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 font-medium"
            >
              <Code2 className="w-2.5 h-2.5" />
              {skill}
            </span>
          ))}
        </div>

        {/* Meta row */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" />
            {listing.deliveryTime}
          </span>
          <span className="flex items-center gap-1">
            <ShoppingBag className="w-3.5 h-3.5" />
            {listing.orders} orders
          </span>
        </div>

        {/* Price + Actions */}
        <div className="flex gap-2 mt-auto pt-2 border-t border-white/10 items-center">
          <div className="flex-1">
            <span className="text-lg font-display font-bold text-foreground">
              {listing.price}
            </span>
            {listing.priceNote && (
              <span className="text-sm text-muted-foreground">
                {listing.priceNote}
              </span>
            )}
          </div>
          <button
            type="button"
            data-ocid={`marketplace.view_button.${index + 1}`}
            className="py-2 px-3 rounded-lg text-xs font-semibold border border-border text-foreground hover:bg-white/5 transition-smooth"
          >
            View Details
          </button>
          <button
            type="button"
            onClick={() => setContacted(true)}
            data-ocid={`marketplace.contact_button.${index + 1}`}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white transition-smooth hover:opacity-90"
            style={{
              background: contacted
                ? "rgba(255,255,255,0.1)"
                : "linear-gradient(135deg, #00C9A7, #0099FF)",
              boxShadow: contacted ? "none" : "0 0 16px rgba(0,201,167,0.3)",
            }}
          >
            <MessageCircle className="w-3.5 h-3.5" />
            {contacted ? "Sent!" : "Contact"}
          </button>
        </div>
      </GlassCard>
    </motion.div>
  );
}

export default function Marketplace() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filtered =
    activeCategory === "All"
      ? LISTINGS
      : LISTINGS.filter((l) => l.category === activeCategory);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero */}
      <div className="relative hero-gradient py-12 px-4 text-center overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div
            className="absolute top-8 left-1/4 w-64 h-64 rounded-full opacity-10 blur-3xl"
            style={{
              background: "radial-gradient(circle, #00C9A7, transparent)",
            }}
          />
          <div
            className="absolute bottom-0 right-1/4 w-48 h-48 rounded-full opacity-10 blur-3xl"
            style={{
              background: "radial-gradient(circle, #0099FF, transparent)",
            }}
          />
        </div>
        <div className="relative max-w-2xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-semibold text-primary mb-4">
              <TrendingUp className="w-3.5 h-3.5" />
              Startup Services Marketplace
            </div>
            <h1 className="font-display text-4xl font-extrabold leading-tight mb-3">
              <GradientText>Marketplace</GradientText>
              <br />
              <span className="text-foreground">Hire Verified Experts</span>
            </h1>
            <p className="text-muted-foreground text-base max-w-lg mx-auto">
              Connect with India's best startup experts — from MVP development
              to legal compliance. Pay per project or monthly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="flex items-center justify-center gap-10 mt-8 mb-6"
          >
            {[
              { label: "Active Sellers", value: "1,240+" },
              { label: "Categories", value: "6" },
              { label: "Avg. Rating", value: "4.8 ★" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-xl font-display font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          <button
            type="button"
            data-ocid="marketplace.post_service_button"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white glow-primary transition-smooth hover:opacity-90 active:scale-95"
            style={{ background: "linear-gradient(135deg, #00C9A7, #0099FF)" }}
          >
            <Plus className="w-4 h-4" />
            Post a Service
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center gap-2 flex-wrap mb-6">
          <div
            className="flex items-center gap-2 flex-wrap flex-1"
            data-ocid="marketplace.filter.tab"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                data-ocid={`marketplace.category.${cat.toLowerCase()}`}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-smooth border ${
                  activeCategory === cat
                    ? "text-white border-transparent"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-border/80"
                }`}
                style={
                  activeCategory === cat
                    ? {
                        background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                        border: "none",
                      }
                    : {}
                }
              >
                {cat}
                {cat !== "All" && (
                  <span className="ml-1.5 text-[10px] opacity-70">
                    {LISTINGS.filter((l) => l.category === cat).length}
                  </span>
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            data-ocid="marketplace.list_service_button"
            className="shrink-0 h-8 px-3 font-semibold text-xs rounded-full border border-teal-400/40 bg-teal-400/10 text-teal-400 hover:bg-teal-400/20 flex items-center gap-1 transition-smooth"
          >
            <Plus className="w-3 h-3" /> List a Service
          </button>
        </div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <div
            className="text-center py-20 text-muted-foreground"
            data-ocid="marketplace.empty_state"
          >
            No listings in this category yet.
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-12"
            data-ocid="marketplace.list"
          >
            {filtered.map((listing, i) => (
              <ListingCard key={listing.id} listing={listing} index={i} />
            ))}
          </div>
        )}

        {/* Top Sellers */}
        <div data-ocid="marketplace.top_sellers_section">
          <div className="flex items-center gap-2 mb-4">
            <Star className="w-5 h-5 text-primary" />
            <h2 className="font-display font-bold text-xl text-foreground">
              Top Sellers
            </h2>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {TOP_SELLERS.map((seller, i) => (
              <motion.div
                key={seller.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.06 }}
              >
                <GlassCard hover className="p-4 text-center">
                  <div
                    className={`w-12 h-12 rounded-full mx-auto mb-2 flex items-center justify-center text-sm font-bold text-white bg-gradient-to-br ${seller.color}`}
                  >
                    {seller.initials}
                  </div>
                  <p className="text-xs font-semibold text-foreground truncate">
                    {seller.name}
                  </p>
                  <p className="text-[11px] text-muted-foreground truncate">
                    {seller.specialty}
                  </p>
                  <div className="mt-2">
                    <span className="text-[10px] px-1.5 py-0.5 rounded bg-primary/10 text-primary border border-primary/20">
                      {seller.services} services
                    </span>
                  </div>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
