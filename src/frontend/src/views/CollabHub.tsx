import { GlassCard } from "@/components/GlassCard";
import { GradientText } from "@/components/GradientText";
import { BarChart2, Megaphone, Plus, Sparkles, Users, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

type Platform =
  | "All"
  | "YouTube"
  | "Instagram"
  | "LinkedIn"
  | "Podcast"
  | "Newsletter"
  | "Twitter/X";
type CollabStatus = "Open to Collabs" | "Currently Busy";

interface Creator {
  id: string;
  name: string;
  handle: string;
  initials: string;
  avatarIndex: number;
  platform: Exclude<Platform, "All">;
  niche: string;
  followers: string;
  followersLabel: string;
  engagementRate: string;
  avgViews: string;
  audience: string;
  collabTypes: string[];
  priceRange: string;
  status: CollabStatus;
}

interface Campaign {
  id: string;
  name: string;
  brandInitials: string;
  brandIndex: number;
  creatorName: string;
  status: "Active" | "Pending" | "Completed";
  progress: number;
}

const CREATORS: Creator[] = [
  {
    id: "1",
    name: "Priya Sharma",
    handle: "@priyasharma",
    initials: "PS",
    avatarIndex: 1,
    platform: "Instagram",
    niche: "Lifestyle",
    followers: "850K",
    followersLabel: "Followers",
    engagementRate: "5.2%",
    avgViews: "180K Views",
    audience: "India 🇮🇳",
    collabTypes: ["Sponsored Post", "Reel/Short", "Brand Review"],
    priceRange: "₹20K–₹60K",
    status: "Open to Collabs",
  },
  {
    id: "2",
    name: "Rohan Mehta",
    handle: "@rohantech",
    initials: "RM",
    avatarIndex: 0,
    platform: "YouTube",
    niche: "Tech",
    followers: "1.2M",
    followersLabel: "Subscribers",
    engagementRate: "3.8%",
    avgViews: "250K Views",
    audience: "India 🇮🇳",
    collabTypes: ["Brand Review", "Sponsored Post", "Live Session"],
    priceRange: "₹40K–₹1.2L",
    status: "Open to Collabs",
  },
  {
    id: "3",
    name: "Ankita Rao",
    handle: "@ankitarao",
    initials: "AR",
    avatarIndex: 2,
    platform: "Podcast",
    niche: "Startup",
    followers: "120K",
    followersLabel: "Listeners",
    engagementRate: "8.1%",
    avgViews: "45K Plays",
    audience: "India 🇮🇳",
    collabTypes: ["Newsletter Mention", "Sponsored Post"],
    priceRange: "₹15K–₹40K",
    status: "Currently Busy",
  },
  {
    id: "4",
    name: "Dev Nair",
    handle: "@devnair_b2b",
    initials: "DN",
    avatarIndex: 3,
    platform: "LinkedIn",
    niche: "Finance",
    followers: "280K",
    followersLabel: "Followers",
    engagementRate: "6.4%",
    avgViews: "120K Views",
    audience: "India 🇮🇳",
    collabTypes: ["Sponsored Post", "Newsletter Mention", "Live Session"],
    priceRange: "₹25K–₹75K",
    status: "Open to Collabs",
  },
  {
    id: "5",
    name: "Sneha Kapoor",
    handle: "@snehakapoor",
    initials: "SK",
    avatarIndex: 4,
    platform: "Instagram",
    niche: "Fashion",
    followers: "2.1M",
    followersLabel: "Followers",
    engagementRate: "4.9%",
    avgViews: "800K Views",
    audience: "India 🇮🇳",
    collabTypes: ["Reel/Short", "Brand Review", "Sponsored Post"],
    priceRange: "₹80K–₹3L",
    status: "Open to Collabs",
  },
  {
    id: "6",
    name: "Rahul Joshi",
    handle: "@rahulfinance",
    initials: "RJ",
    avatarIndex: 5,
    platform: "Newsletter",
    niche: "Finance",
    followers: "75K",
    followersLabel: "Subscribers",
    engagementRate: "12.3%",
    avgViews: "Open Rate",
    audience: "India 🇮🇳",
    collabTypes: ["Newsletter Mention", "Sponsored Post"],
    priceRange: "₹10K–₹30K",
    status: "Currently Busy",
  },
];

const CAMPAIGNS: Campaign[] = [
  {
    id: "1",
    name: "Summer Launchpad",
    brandInitials: "SL",
    brandIndex: 0,
    creatorName: "Priya Sharma",
    status: "Active",
    progress: 68,
  },
  {
    id: "2",
    name: "TechBoost India",
    brandInitials: "TB",
    brandIndex: 1,
    creatorName: "Rohan Mehta",
    status: "Active",
    progress: 45,
  },
  {
    id: "3",
    name: "Finance Forward",
    brandInitials: "FF",
    brandIndex: 2,
    creatorName: "Dev Nair",
    status: "Pending",
    progress: 10,
  },
  {
    id: "4",
    name: "StyleSeason'25",
    brandInitials: "SS",
    brandIndex: 3,
    creatorName: "Sneha Kapoor",
    status: "Completed",
    progress: 100,
  },
];

const PLATFORM_FILTERS: Platform[] = [
  "All",
  "YouTube",
  "Instagram",
  "LinkedIn",
  "Podcast",
  "Newsletter",
  "Twitter/X",
];

const platformColors: Record<Exclude<Platform, "All">, string> = {
  YouTube: "bg-red-500/20 text-red-400 border-red-500/30",
  Instagram: "bg-pink-500/20 text-pink-400 border-pink-500/30",
  LinkedIn: "bg-blue-500/20 text-blue-400 border-blue-500/30",
  Podcast: "bg-orange-500/20 text-orange-400 border-orange-500/30",
  Newsletter: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  "Twitter/X": "bg-teal-500/20 text-teal-400 border-teal-500/30",
};

const nicheColors: Record<string, string> = {
  Lifestyle: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  Tech: "bg-teal-500/20 text-teal-300 border-teal-500/30",
  Startup: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30",
  Finance: "bg-blue-500/20 text-blue-300 border-blue-500/30",
  Fashion: "bg-rose-500/20 text-rose-300 border-rose-500/30",
};

const campaignStatusColors: Record<Campaign["status"], string> = {
  Active: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
  Pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
  Completed: "bg-purple-500/20 text-purple-400 border-purple-500/30",
};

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
}: { initials: string; index: number; size?: "sm" | "md" | "lg" }) {
  const gradient = avatarGradients[index % avatarGradients.length];
  const sizeClass =
    size === "lg"
      ? "w-11 h-11 text-sm"
      : size === "md"
        ? "w-9 h-9 text-xs"
        : "w-7 h-7 text-[10px]";
  return (
    <div
      className={`${sizeClass} rounded-full bg-gradient-to-br ${gradient} flex items-center justify-center font-bold text-white shrink-0`}
    >
      {initials}
    </div>
  );
}

interface BriefModalProps {
  creator: Creator;
  onClose: () => void;
}

function BriefModal({ creator, onClose }: BriefModalProps) {
  const [form, setForm] = useState({
    campaign: "",
    brand: "",
    budget: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
    setTimeout(onClose, 1600);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      onKeyDown={(e) => e.key === "Escape" && onClose()}
      aria-modal="true"
      data-ocid="collab.campaign_brief.dialog"
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 16 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 16 }}
        transition={{ duration: 0.25 }}
        className="w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <GlassCard className="p-6 relative">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            data-ocid="collab.campaign_brief.close_button"
            className="absolute top-4 right-4 w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/10 transition-smooth"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-3 mb-5">
            <AvatarBubble
              initials={creator.initials}
              index={creator.avatarIndex}
              size="md"
            />
            <div>
              <p className="text-xs text-muted-foreground">
                Send Campaign Brief to
              </p>
              <p className="text-sm font-bold text-foreground">
                {creator.name}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {creator.handle}
              </p>
            </div>
          </div>

          {sent ? (
            <div className="text-center py-6">
              <div
                className="w-12 h-12 rounded-full mx-auto flex items-center justify-center mb-3"
                style={{
                  background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                }}
              >
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <p className="font-semibold text-foreground">Brief Sent!</p>
              <p className="text-xs text-muted-foreground mt-1">
                {creator.name} will review and respond within 48 hrs.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div>
                <label
                  htmlFor="brief-campaign"
                  className="text-xs font-semibold text-muted-foreground block mb-1"
                >
                  Campaign Name
                </label>
                <input
                  id="brief-campaign"
                  type="text"
                  required
                  placeholder="e.g. Summer Launch 2025"
                  value={form.campaign}
                  onChange={(e) =>
                    setForm({ ...form, campaign: e.target.value })
                  }
                  data-ocid="collab.campaign_brief.campaign_input"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
                />
              </div>
              <div>
                <label
                  htmlFor="brief-brand"
                  className="text-xs font-semibold text-muted-foreground block mb-1"
                >
                  Brand / Product
                </label>
                <input
                  id="brief-brand"
                  type="text"
                  required
                  placeholder="e.g. INQXN App"
                  value={form.brand}
                  onChange={(e) => setForm({ ...form, brand: e.target.value })}
                  data-ocid="collab.campaign_brief.brand_input"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
                />
              </div>
              <div>
                <label
                  htmlFor="brief-budget"
                  className="text-xs font-semibold text-muted-foreground block mb-1"
                >
                  Budget (₹)
                </label>
                <input
                  id="brief-budget"
                  type="text"
                  required
                  placeholder="e.g. ₹50,000"
                  value={form.budget}
                  onChange={(e) => setForm({ ...form, budget: e.target.value })}
                  data-ocid="collab.campaign_brief.budget_input"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50"
                />
              </div>
              <div>
                <label
                  htmlFor="brief-message"
                  className="text-xs font-semibold text-muted-foreground block mb-1"
                >
                  Message to Creator
                </label>
                <textarea
                  id="brief-message"
                  required
                  rows={3}
                  placeholder="Describe your campaign goals, target audience, and what you expect..."
                  value={form.message}
                  onChange={(e) =>
                    setForm({ ...form, message: e.target.value })
                  }
                  data-ocid="collab.campaign_brief.message_textarea"
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-primary/50 resize-none"
                />
              </div>
              <button
                type="submit"
                data-ocid="collab.campaign_brief.submit_button"
                className="w-full py-2.5 rounded-lg text-sm font-bold text-white hover:opacity-90 transition-smooth active:scale-95"
                style={{
                  background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                }}
              >
                Send Brief
              </button>
            </form>
          )}
        </GlassCard>
      </motion.div>
    </div>
  );
}

function CreatorCard({ creator, index }: { creator: Creator; index: number }) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div data-ocid={`collab.creator.item.${index + 1}`}>
        <GlassCard hover className="p-5 flex flex-col gap-4 h-full">
          {/* Header badges */}
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${platformColors[creator.platform]}`}
                >
                  {creator.platform}
                </span>
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                    nicheColors[creator.niche] ??
                    "bg-primary/10 text-primary border-primary/20"
                  }`}
                >
                  {creator.niche}
                </span>
              </div>
              <div className="mt-1.5">
                <span
                  className={`text-[11px] font-semibold px-2 py-0.5 rounded-full border ${
                    creator.status === "Open to Collabs"
                      ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                      : "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
                  }`}
                >
                  {creator.status}
                </span>
              </div>
            </div>
            {/* Followers count (top-right accent) */}
            <div className="shrink-0 text-right">
              <div
                className="text-base font-display font-bold"
                style={{
                  background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {creator.followers}
              </div>
              <div className="text-[10px] text-muted-foreground leading-tight">
                {creator.followersLabel}
              </div>
            </div>
          </div>

          {/* Creator profile block (like Team Lead) */}
          <div className="flex items-center gap-2.5 p-2.5 rounded-lg bg-white/[0.04] border border-white/[0.06]">
            <AvatarBubble
              initials={creator.initials}
              index={creator.avatarIndex}
              size="lg"
            />
            <div className="min-w-0">
              <p className="text-[11px] text-muted-foreground">Creator</p>
              <p className="text-xs font-bold text-foreground truncate">
                {creator.name}
              </p>
              <p className="text-[10px] text-muted-foreground truncate">
                {creator.handle}
              </p>
            </div>
          </div>

          {/* Metric chips */}
          <div className="flex flex-wrap gap-1.5">
            <span className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 font-medium">
              <BarChart2 className="w-2.5 h-2.5" />
              {creator.engagementRate} Eng.
            </span>
            <span className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 font-medium">
              <Sparkles className="w-2.5 h-2.5" />
              {creator.avgViews}
            </span>
            <span className="text-[11px] px-2 py-0.5 rounded-md bg-primary/10 text-primary border border-primary/20 font-medium">
              {creator.audience}
            </span>
          </div>

          {/* Collab types */}
          <div className="flex flex-wrap gap-1.5">
            {creator.collabTypes.map((type) => (
              <span
                key={type}
                className="text-[10px] px-2 py-0.5 rounded-full border border-border text-muted-foreground"
              >
                {type}
              </span>
            ))}
          </div>

          {/* Price + Actions */}
          <div className="flex gap-2 mt-auto pt-2 border-t border-white/10 items-center">
            <span className="flex-1 text-sm font-display font-bold text-foreground">
              {creator.priceRange}
              <span className="text-[10px] font-normal text-muted-foreground">
                {" "}
                /collab
              </span>
            </span>
            <button
              type="button"
              data-ocid={`collab.creator.view_button.${index + 1}`}
              className="py-2 px-3 rounded-lg text-xs font-semibold border border-border text-foreground hover:bg-white/5 transition-smooth"
            >
              View Profile
            </button>
            <button
              type="button"
              onClick={() => setModalOpen(true)}
              data-ocid={`collab.creator.start_collab_button.${index + 1}`}
              disabled={creator.status === "Currently Busy"}
              className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold text-white transition-smooth hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed"
              style={{
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
              }}
            >
              <Megaphone className="w-3.5 h-3.5" />
              Start Collab
            </button>
          </div>
        </GlassCard>
      </div>

      <AnimatePresence>
        {modalOpen && (
          <BriefModal creator={creator} onClose={() => setModalOpen(false)} />
        )}
      </AnimatePresence>
    </>
  );
}

export default function CollabHub() {
  const [filter, setFilter] = useState<Platform>("All");

  const filtered =
    filter === "All" ? CREATORS : CREATORS.filter((c) => c.platform === filter);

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
              background: "radial-gradient(circle, #A855F7, transparent)",
            }}
          />
        </div>
        <div className="relative max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-card text-xs font-semibold text-primary mb-4">
            <Megaphone className="w-3.5 h-3.5" />
            Influencer Marketing Platform
          </div>
          <h1 className="font-display text-4xl font-extrabold leading-tight mb-3">
            <GradientText>Creator Collab</GradientText>
            <br />
            <span className="text-foreground">Amplify Your Brand</span>
          </h1>
          <p className="text-muted-foreground text-base max-w-lg mx-auto">
            Connect with India's top creators — YouTubers, Instagram
            influencers, podcasters & newsletter writers — for high-impact
            campaigns.
          </p>

          <div className="flex items-center justify-center gap-10 mt-8 mb-6">
            {[
              { label: "Total Creators", value: "850+" },
              { label: "Active Campaigns", value: "120+" },
              { label: "Avg. Engagement", value: "4.2%" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-xl font-display font-bold text-foreground">
                  {stat.value}
                </p>
                <p className="text-xs text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            data-ocid="collab.start_campaign_button"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white glow-primary transition-smooth hover:opacity-90 active:scale-95"
            style={{ background: "linear-gradient(135deg, #00C9A7, #0099FF)" }}
          >
            <Plus className="w-4 h-4" />
            Start a Campaign
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex items-center gap-2 flex-wrap mb-6">
          <div
            className="flex items-center gap-2 flex-wrap flex-1"
            data-ocid="collab.filter.tab"
          >
            {PLATFORM_FILTERS.map((p) => (
              <button
                key={p}
                type="button"
                data-ocid={`collab.filter.${p.toLowerCase().replace("/", "_")}`}
                onClick={() => setFilter(p)}
                className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-smooth border ${
                  filter === p
                    ? "text-white border-transparent"
                    : "border-border text-muted-foreground hover:text-foreground hover:border-border/80"
                }`}
                style={
                  filter === p
                    ? {
                        background: "linear-gradient(135deg, #00C9A7, #0099FF)",
                        border: "none",
                      }
                    : {}
                }
              >
                {p}
                {p !== "All" && (
                  <span className="ml-1.5 text-[10px] opacity-70">
                    {CREATORS.filter((c) => c.platform === p).length}
                  </span>
                )}
              </button>
            ))}
          </div>
          <button
            type="button"
            data-ocid="collab.add_creator_button"
            className="shrink-0 h-8 px-3 font-semibold text-xs rounded-full border border-teal-400/40 bg-teal-400/10 text-teal-400 hover:bg-teal-400/20 flex items-center gap-1 transition-smooth"
          >
            <Plus className="w-3 h-3" /> Add Creator
          </button>
        </div>

        {/* Creator Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mb-12">
          {filtered.map((creator, i) => (
            <motion.div
              key={creator.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: i * 0.07 }}
              className="h-full"
            >
              <CreatorCard
                creator={creator}
                index={CREATORS.indexOf(creator)}
              />
            </motion.div>
          ))}
        </div>

        {/* Active Campaigns */}
        <div data-ocid="collab.campaigns_section">
          <div className="flex items-center gap-2 mb-4">
            <BarChart2 className="w-5 h-5 text-primary" />
            <h2 className="font-display font-bold text-xl text-foreground">
              Active Campaigns
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {CAMPAIGNS.map((campaign, i) => (
              <motion.div
                key={campaign.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
                data-ocid={`collab.campaign.item.${i + 1}`}
              >
                <GlassCard hover className="p-4 flex flex-col gap-3">
                  <div className="flex items-center gap-3">
                    <AvatarBubble
                      initials={campaign.brandInitials}
                      index={campaign.brandIndex}
                      size="md"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-foreground truncate">
                        {campaign.name}
                      </p>
                      <p className="text-[11px] text-muted-foreground truncate">
                        with {campaign.creatorName}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-semibold px-1.5 py-0.5 rounded-full border shrink-0 ${campaignStatusColors[campaign.status]}`}
                    >
                      {campaign.status}
                    </span>
                  </div>

                  {/* Progress bar */}
                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-[10px] text-muted-foreground">
                        Progress
                      </span>
                      <span className="text-[10px] font-semibold text-foreground">
                        {campaign.progress}%
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                      <div
                        className="h-full rounded-full transition-all duration-700"
                        style={{
                          width: `${campaign.progress}%`,
                          background:
                            "linear-gradient(90deg, #00C9A7, #0099FF)",
                        }}
                      />
                    </div>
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
