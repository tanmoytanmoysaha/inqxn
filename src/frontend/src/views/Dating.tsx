import { Badge as ShadBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  BadgeCheck,
  BarChart3,
  Building2,
  ChevronDown,
  ChevronRight,
  Handshake,
  Heart,
  HelpCircle,
  Lock,
  MapPin,
  MoreVertical,
  RefreshCw,
  Shield,
  Sparkles,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useMemo, useRef, useState } from "react";
import { toast } from "sonner";
import { GlassCard } from "../components/GlassCard";
import { GradientText } from "../components/GradientText";
import { useMatchProfiles } from "../hooks/useBackend";
import type { Match, Profile } from "../types";

// ─── Demo seed data ────────────────────────────────────────────────────────────

interface ProfileWithScore extends Profile {
  engagement_score: number;
  interests: string[];
}

const DEMO_PROFILES: ProfileWithScore[] = [
  {
    id: 1n,
    name: "Arjun Mehta",
    role: "Founder & CEO",
    company: "FinFlux",
    sector: "FinTech",
    location: "Bengaluru, India",
    avatar: "",
    bio: "Building India's first AI-driven credit scoring for gig workers. Ex-Paytm, IIT Bombay alumni. Looking to close seed round and find a co-founder who loves data.",
    skills: ["FinTech", "AI/ML", "Product", "Fundraising"],
    lookingFor: "Technical Co-founder",
    engagement_score: 92,
    interests: ["AI", "FinTech", "Startup", "Investing"],
  },
  {
    id: 2n,
    name: "Priya Sharma",
    role: "Angel Investor",
    company: "Sharma Capital",
    sector: "HealthTech",
    location: "Mumbai, India",
    avatar: "",
    bio: "Invested in 25+ early-stage startups across HealthTech and EdTech. Doctor turned investor. Love backing mission-driven founders in Tier 2 cities.",
    skills: ["HealthTech", "EdTech", "Angel", "Mentorship"],
    lookingFor: "Early-stage founders",
    engagement_score: 87,
    interests: ["HealthTech", "Investing", "Mentorship", "Social Impact"],
  },
  {
    id: 3n,
    name: "Karan Batra",
    role: "Full-stack Engineer",
    company: "Freelance",
    sector: "EdTech",
    location: "Delhi, India",
    avatar: "",
    bio: "5 years building scalable EdTech platforms. React + Node.js specialist. Open to equity-based roles at seed-stage startups solving real education gaps.",
    skills: ["React", "Node.js", "EdTech", "System Design"],
    lookingFor: "Equity opportunity",
    engagement_score: 74,
    interests: ["EdTech", "Open Source", "Startup", "AI"],
  },
  {
    id: 4n,
    name: "Sneha Reddy",
    role: "Growth Lead",
    company: "MedNext",
    sector: "HealthTech",
    location: "Hyderabad, India",
    avatar: "",
    bio: "Scaled MedNext from 0 to 500K users in 18 months. Now advising early-stage healthtech startups on GTM strategy. BITS Pilani, ex-McKinsey.",
    skills: ["Growth", "GTM", "HealthTech", "Advisory"],
    lookingFor: "Advisory roles",
    engagement_score: 81,
    interests: ["HealthTech", "Growth", "Mentorship", "B2B"],
  },
  {
    id: 5n,
    name: "Rohit Joshi",
    role: "Venture Partner",
    company: "Nexus Ventures",
    sector: "FinTech",
    location: "Pune, India",
    avatar: "",
    bio: "Backing Series A fintech founders building for Bharat. Previously founder of 2 successful SaaS companies. Passionate about financial inclusion.",
    skills: ["VC", "SaaS", "FinTech", "Series A"],
    lookingFor: "Series A founders",
    engagement_score: 89,
    interests: ["FinTech", "Investing", "SaaS", "Startup"],
  },
  {
    id: 6n,
    name: "Aditi Singh",
    role: "Product Designer",
    company: "DesignStudio Co",
    sector: "EdTech",
    location: "Chennai, India",
    avatar: "",
    bio: "Crafting intuitive UX for Gen Z learners. 4 years at Byju's, now freelancing for startups that care about accessible design. Figma wizard, user research nerd.",
    skills: ["UX Design", "Figma", "EdTech", "Accessibility"],
    lookingFor: "Design partnerships",
    engagement_score: 77,
    interests: ["Design", "EdTech", "AI", "Accessibility"],
  },
  {
    id: 7n,
    name: "Vikram Nair",
    role: "Co-founder & CTO",
    company: "AgriPulse",
    sector: "AgriTech",
    location: "Ahmedabad, India",
    avatar: "",
    bio: "Building IoT + AI solutions for smallholder farmers in Gujarat. IIT Madras, 8 years in deep tech. Series A funded. Looking for BD & investor connections.",
    skills: ["IoT", "AgriTech", "Embedded", "AI"],
    lookingFor: "BD partner",
    engagement_score: 85,
    interests: ["AgriTech", "AI", "IoT", "Startup"],
  },
  {
    id: 8n,
    name: "Meera Kapoor",
    role: "Founder",
    company: "EdSpark",
    sector: "EdTech",
    location: "Jaipur, India",
    avatar: "",
    bio: "Former IAS officer turned edtech founder. Building skill-based assessments for India's 50M job seekers. Raised pre-seed from Blume Ventures.",
    skills: ["EdTech", "Policy", "Skilling", "B2G"],
    lookingFor: "Co-founder (Technical)",
    engagement_score: 78,
    interests: ["EdTech", "Social Impact", "Startup", "Policy"],
  },
];

// Current user context (mirrors DEFAULT_DEMO_USER)
const CURRENT_USER_SKILLS = [
  "Product Strategy",
  "Fundraising",
  "SaaS",
  "Fintech",
];
const CURRENT_USER_INTERESTS = ["FinTech", "Startup", "Investing", "AI"];
const CURRENT_USER_LOCATION = "Bengaluru, India";

const INDUSTRY_OPTIONS = ["All", "FinTech", "EdTech", "HealthTech", "AgriTech"];
const STAGE_OPTIONS = ["All", "Seed", "Series A", "Bootstrapped"];
const ROLE_OPTIONS = ["All", "Founder", "Investor", "Freelancer"];

// ─── AI Recommendation logic ───────────────────────────────────────────────────

function computeRecommendations(
  profiles: ProfileWithScore[],
  seed: number,
): ProfileWithScore[] {
  const scored = profiles.map((p) => {
    const sharedSkills = p.skills.filter((s) =>
      CURRENT_USER_SKILLS.some(
        (cs) =>
          cs.toLowerCase().includes(s.toLowerCase()) ||
          s.toLowerCase().includes(cs.toLowerCase()),
      ),
    ).length;
    const sharedInterests = p.interests.filter((i) =>
      CURRENT_USER_INTERESTS.includes(i),
    ).length;
    const sameCity = p.location === CURRENT_USER_LOCATION ? 1 : 0;
    const jitter = ((p.engagement_score * seed) % 7) / 7;
    const score =
      sharedSkills * 3 +
      sharedInterests * 2 +
      sameCity +
      p.engagement_score / 20 +
      jitter;
    return { profile: p, score };
  });
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, 6).map((s) => s.profile);
}

function getWhyReason(profile: ProfileWithScore): string {
  const sharedSkills = profile.skills.filter((s) =>
    CURRENT_USER_SKILLS.some(
      (cs) =>
        cs.toLowerCase().includes(s.toLowerCase()) ||
        s.toLowerCase().includes(cs.toLowerCase()),
    ),
  );
  const sharedInterests = profile.interests.filter((i) =>
    CURRENT_USER_INTERESTS.includes(i),
  );
  const sameCity = profile.location === CURRENT_USER_LOCATION;

  const reasons: string[] = [];
  if (sharedSkills.length > 0)
    reasons.push(
      `You both have expertise in ${sharedSkills.slice(0, 2).join(" & ")}`,
    );
  if (sharedInterests.length > 0)
    reasons.push(
      `Shared interest in ${sharedInterests.slice(0, 2).join(" and ")}`,
    );
  if (sameCity) reasons.push("You're both based in Bengaluru");
  if (reasons.length === 0)
    reasons.push(
      `${profile.role} at ${profile.company} aligns with your network goals`,
    );
  return `${reasons.join(". ")}.`;
}

// ─── Avatar with gradient ───────────────────────────────────────────────────

function ProfileAvatar({
  name,
  size = "lg",
}: {
  name: string;
  size?: "sm" | "md" | "lg" | "xl";
}) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const gradients = [
    "from-violet-600 via-purple-600 to-blue-600",
    "from-blue-600 via-cyan-500 to-teal-500",
    "from-pink-600 via-purple-600 to-indigo-600",
    "from-orange-500 via-pink-600 to-purple-600",
    "from-green-500 via-teal-500 to-cyan-600",
    "from-red-500 via-pink-500 to-purple-600",
    "from-indigo-600 via-blue-500 to-cyan-500",
    "from-yellow-500 via-orange-500 to-red-500",
  ];

  const grad = gradients[name.charCodeAt(0) % gradients.length];
  const sizeMap = {
    sm: "w-10 h-10 text-sm",
    md: "w-14 h-14 text-base",
    lg: "w-20 h-20 text-2xl",
    xl: "w-full h-full text-4xl",
  };

  return (
    <div
      className={`bg-gradient-to-br ${grad} ${sizeMap[size]} rounded-2xl flex items-center justify-center font-display font-bold text-white select-none shrink-0`}
    >
      {initials}
    </div>
  );
}

// ─── Filter Pill ─────────────────────────────────────────────────────────────

function FilterPill({
  label,
  value,
  options,
  onChange,
  ocid,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (v: string) => void;
  ocid: string;
}) {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button
        type="button"
        data-ocid={ocid}
        onClick={() => setOpen((o) => !o)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-full glass-card text-sm font-medium text-foreground hover:bg-white/10 transition-smooth border border-white/10 cursor-pointer"
      >
        <span className="text-muted-foreground text-xs">{label}:</span>
        <span className="text-primary font-semibold">{value}</span>
        <ChevronDown
          className={`w-3.5 h-3.5 text-muted-foreground transition-transform ${open ? "rotate-180" : ""}`}
        />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.97 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full mt-1.5 left-0 z-50 glass-card rounded-xl border border-white/10 py-1 min-w-[130px] shadow-xl"
          >
            {options.map((opt) => (
              <button
                type="button"
                key={opt}
                onClick={() => {
                  onChange(opt);
                  setOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm transition-smooth hover:bg-white/10 ${
                  opt === value
                    ? "text-primary font-semibold"
                    : "text-foreground"
                }`}
              >
                {opt}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Why Popover ──────────────────────────────────────────────────────────────

function WhyPopover({ reason, ocid }: { reason: string; ocid: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  return (
    <div className="relative" ref={ref}>
      <button
        type="button"
        data-ocid={ocid}
        onClick={() => setOpen((o) => !o)}
        aria-label="Why recommended?"
        className="w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-primary hover:bg-primary/10 transition-smooth"
      >
        <HelpCircle className="w-4 h-4" />
      </button>
      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              role="button"
              tabIndex={-1}
              aria-label="Close"
              onClick={() => setOpen(false)}
              onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 4 }}
              transition={{ duration: 0.14 }}
              data-ocid={`${ocid}.popover`}
              className="absolute right-0 top-full mt-2 z-50 w-64 glass-card rounded-xl border border-primary/20 p-3 shadow-xl"
            >
              <div className="flex items-start gap-2">
                <Sparkles className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-primary mb-1">
                    AI Match Reason
                  </p>
                  <p className="text-xs text-foreground/80 leading-relaxed">
                    {reason}
                  </p>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── Three-dot Menu ───────────────────────────────────────────────────────────

function CardMenu({
  profileName,
  ocid,
}: {
  profileName: string;
  ocid: string;
}) {
  const [open, setOpen] = useState(false);

  function handleReport() {
    setOpen(false);
    toast.warning(
      `Report submitted for ${profileName}. Our team will review within 24 hours.`,
      { duration: 4000 },
    );
    console.log(`[INQXN] Report filed for profile: ${profileName}`);
  }

  function handleBlock() {
    setOpen(false);
    toast.error(`${profileName} has been blocked. You won't see them again.`, {
      duration: 4000,
    });
    console.log(`[INQXN] Block action for profile: ${profileName}`);
  }

  return (
    <div className="relative">
      <button
        type="button"
        data-ocid={ocid}
        onClick={() => setOpen((o) => !o)}
        aria-label="More options"
        className="w-7 h-7 rounded-full flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-white/10 transition-smooth"
      >
        <MoreVertical className="w-4 h-4" />
      </button>
      <AnimatePresence>
        {open && (
          <>
            <div
              className="fixed inset-0 z-40"
              role="button"
              tabIndex={-1}
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 4 }}
              transition={{ duration: 0.14 }}
              data-ocid={`${ocid}.dropdown_menu`}
              className="absolute right-0 top-full mt-1.5 z-50 glass-card rounded-xl border border-white/10 py-1 w-40 shadow-xl"
            >
              <button
                type="button"
                onClick={handleReport}
                data-ocid={`${ocid}.report_button`}
                className="w-full text-left px-4 py-2.5 text-sm text-foreground hover:bg-white/10 transition-smooth flex items-center gap-2.5"
              >
                <Shield className="w-3.5 h-3.5 text-yellow-400" />
                Report
              </button>
              <button
                type="button"
                onClick={handleBlock}
                data-ocid={`${ocid}.block_button`}
                className="w-full text-left px-4 py-2.5 text-sm text-destructive hover:bg-destructive/10 transition-smooth flex items-center gap-2.5"
              >
                <X className="w-3.5 h-3.5" />
                Block
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}

// ─── AI Recommendation Card ───────────────────────────────────────────────────

function RecommendationCard({
  profile,
  index,
  onConnect,
}: {
  profile: ProfileWithScore;
  index: number;
  onConnect: (name: string) => void;
}) {
  const reason = getWhyReason(profile);

  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.3 }}
      data-ocid={`dating.recommendation.item.${index + 1}`}
      className="relative flex-shrink-0 w-52 rounded-2xl p-[1px] overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.7 0.23 175 / 0.7), oklch(0.62 0.22 255 / 0.5), oklch(0.78 0.2 50 / 0.4))",
      }}
    >
      <div className="glass-card rounded-[calc(1rem-1px)] p-4 h-full flex flex-col gap-3 backdrop-blur-xl">
        {/* Header row */}
        <div className="flex items-start justify-between gap-1">
          <div className="w-12 h-12 shrink-0">
            <ProfileAvatar name={profile.name} size="md" />
          </div>
          <div className="flex items-center gap-0.5">
            <WhyPopover
              reason={reason}
              ocid={`dating.recommendation.why.${index + 1}`}
            />
            <CardMenu
              profileName={profile.name}
              ocid={`dating.recommendation.menu.${index + 1}`}
            />
          </div>
        </div>

        {/* Name + role */}
        <div className="min-w-0">
          <p className="font-display font-bold text-sm text-foreground leading-tight truncate">
            {profile.name}
          </p>
          <p className="text-xs text-primary font-medium truncate mt-0.5">
            {profile.role}
          </p>
          <p className="text-xs text-muted-foreground truncate flex items-center gap-1 mt-0.5">
            <Building2 className="w-3 h-3 shrink-0" />
            {profile.company}
          </p>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-1">
          {profile.skills.slice(0, 3).map((skill) => (
            <span
              key={skill}
              className="text-[10px] px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium"
            >
              {skill}
            </span>
          ))}
        </div>

        {/* Connect button */}
        <Button
          type="button"
          size="sm"
          data-ocid={`dating.recommendation.connect.${index + 1}`}
          onClick={() => onConnect(profile.name)}
          className="w-full h-8 mt-auto bg-gradient-to-r from-primary to-accent text-white border-0 text-xs font-semibold hover:opacity-90 transition-smooth rounded-xl"
        >
          <Heart className="w-3 h-3 mr-1.5 fill-white" /> Connect
        </Button>
      </div>
    </motion.div>
  );
}

// ─── AI Recommendations Section ──────────────────────────────────────────────

function AIRecommendations({
  allProfiles,
}: {
  allProfiles: ProfileWithScore[];
}) {
  const [seed, setSeed] = useState(1);
  const [refreshing, setRefreshing] = useState(false);

  const recommendations = useMemo(
    () => computeRecommendations(allProfiles, seed),
    [allProfiles, seed],
  );

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setSeed((s) => s + Math.ceil(Math.random() * 13));
      setRefreshing(false);
    }, 500);
  }, []);

  function handleConnect(name: string) {
    toast.success(`Connection request sent to ${name}! 🎉`, { duration: 3000 });
  }

  return (
    <motion.section
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      data-ocid="dating.ai_recommendations.section"
      className="space-y-3"
    >
      {/* Section header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-primary/20 to-accent/20 border border-primary/30 flex items-center justify-center">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-bold text-lg text-foreground leading-tight">
              Founders &amp; Investors You Should Meet
            </h2>
            <p className="text-xs text-muted-foreground">
              AI-powered recommendations based on your profile &amp; interests
            </p>
          </div>
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          data-ocid="dating.recommendations.refresh.button"
          onClick={handleRefresh}
          disabled={refreshing}
          className="h-8 gap-1.5 text-xs border-primary/30 text-primary hover:bg-primary/10 transition-smooth shrink-0"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${refreshing ? "animate-spin" : ""}`}
          />
          Refresh
        </Button>
      </div>

      {/* Horizontal scroll row */}
      <div
        className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1"
        style={{ scrollbarWidth: "none" }}
        data-ocid="dating.recommendations.list"
      >
        <AnimatePresence mode="sync">
          {recommendations.map((profile, i) => (
            <RecommendationCard
              key={`${String(profile.id)}-${seed}`}
              profile={profile}
              index={i}
              onConnect={handleConnect}
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </motion.section>
  );
}

// ─── Large Swipe Card ────────────────────────────────────────────────────────

function SwipeCard({
  profile,
  onLike,
  onPass,
  isAnimating,
  direction,
}: {
  profile: Profile;
  onLike: () => void;
  onPass: () => void;
  isAnimating: boolean;
  direction: "left" | "right" | null;
}) {
  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={String(profile.id)}
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={
          isAnimating && direction
            ? {
                x: direction === "right" ? 400 : -400,
                opacity: 0,
                rotate: direction === "right" ? 12 : -12,
                scale: 0.9,
              }
            : { opacity: 1, scale: 1, y: 0, x: 0, rotate: 0 }
        }
        exit={
          direction === "right"
            ? { x: 400, opacity: 0, rotate: 12 }
            : { x: -400, opacity: 0, rotate: -12 }
        }
        transition={{ type: "spring", stiffness: 300, damping: 28 }}
        className="glass-card rounded-3xl overflow-hidden relative z-10"
        data-ocid="dating.card.canvas_target"
      >
        {/* Large avatar area */}
        <div className="relative h-56 bg-gradient-to-br from-primary/20 via-accent/20 to-primary/5 flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-4 left-4 w-32 h-32 rounded-full bg-primary/30 blur-2xl" />
            <div className="absolute bottom-4 right-4 w-24 h-24 rounded-full bg-accent/30 blur-2xl" />
          </div>
          <div className="w-28 h-28 relative z-10">
            <ProfileAvatar name={profile.name} size="xl" />
          </div>
          <div className="absolute top-4 right-4 flex items-center gap-1.5 glass-card rounded-full px-3 py-1.5 border border-primary/30">
            <BadgeCheck className="w-4 h-4 text-primary" />
            <span className="text-xs font-semibold text-primary">Verified</span>
          </div>
          <div className="absolute bottom-4 left-4">
            <span className="glass-card text-xs font-semibold text-accent border border-accent/30 rounded-full px-3 py-1">
              {profile.sector}
            </span>
          </div>
        </div>

        {/* Info section */}
        <div className="p-5 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="min-w-0">
              <h3 className="font-display text-xl font-bold text-foreground">
                {profile.name}
              </h3>
              <p className="text-sm font-medium text-primary">{profile.role}</p>
            </div>
            <div className="flex flex-col items-end gap-1 shrink-0 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Building2 className="w-3 h-3" />
                {profile.company}
              </span>
              <span className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                {profile.location}
              </span>
            </div>
          </div>

          <p className="text-sm text-foreground/75 leading-relaxed line-clamp-3">
            {profile.bio}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {profile.skills.map((skill) => (
              <span
                key={skill}
                className="text-xs px-2.5 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium"
              >
                {skill}
              </span>
            ))}
          </div>

          <div className="flex items-center gap-2 pt-1 pb-1">
            <Sparkles className="w-3.5 h-3.5 text-accent" />
            <span className="text-xs text-muted-foreground">Looking for:</span>
            <span className="text-xs font-semibold text-accent">
              {profile.lookingFor}
            </span>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 pt-1">
            <Button
              type="button"
              variant="outline"
              data-ocid="dating.pass.button"
              onClick={onPass}
              className="flex-1 h-12 border-red-400/30 text-red-400 hover:bg-red-400/10 hover:text-red-400 hover:border-red-400/50 transition-smooth font-semibold rounded-xl"
            >
              <X className="w-5 h-5 mr-1.5" /> Pass
            </Button>
            <Button
              type="button"
              data-ocid="dating.like.button"
              onClick={onLike}
              className="flex-1 h-12 bg-gradient-to-r from-primary to-accent text-white border-0 hover:opacity-90 transition-smooth font-bold rounded-xl shadow-lg"
              style={{ boxShadow: "0 0 20px rgba(101, 60, 220, 0.4)" }}
            >
              <Heart className="w-5 h-5 mr-1.5 fill-white" /> Connect
            </Button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

// ─── Matched card (small) ─────────────────────────────────────────────────────

function MatchedCard({ match, index }: { match: Match; index: number }) {
  const elapsed = Date.now() - Number(match.matchedAt) / 1_000_000;
  const mins = Math.floor(elapsed / 60000);
  const timeLabel =
    mins < 1
      ? "just now"
      : mins < 60
        ? `${mins}m ago`
        : `${Math.floor(mins / 60)}h ago`;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
      data-ocid={`dating.match.item.${index + 1}`}
    >
      <GlassCard className="p-4 hover:bg-white/[0.08] transition-smooth group cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 shrink-0">
            <ProfileAvatar name={match.name} size="sm" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold text-foreground truncate">
              {match.name}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {match.role}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {match.company}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between mt-3">
          <div className="flex gap-1.5 flex-wrap">
            <span className="text-xs px-2 py-0.5 rounded-full bg-green-500/15 text-green-400 border border-green-500/25 font-medium">
              Matched
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium">
              {match.sector}
            </span>
          </div>
          <span className="text-xs text-muted-foreground">{timeLabel}</span>
        </div>
        <Button
          type="button"
          size="sm"
          variant="outline"
          data-ocid={`dating.connect.button.${index + 1}`}
          className="w-full mt-3 h-8 text-xs border-primary/30 text-primary hover:bg-primary/10 transition-smooth rounded-lg"
        >
          Connect
        </Button>
      </GlassCard>
    </motion.div>
  );
}

// ─── Dating Modules Section ──────────────────────────────────────────────────

function DatingModules() {
  const modules = [
    {
      to: "/data" as const,
      label: "Data Intelligence",
      desc: "Curated platform stats, startup benchmarks & market signals to make smarter decisions.",
      icon: BarChart3,
      gradient: "from-primary/20 via-primary/10 to-accent/5",
      iconColor: "text-primary",
      borderColor: "border-primary/20",
      accentColor: "oklch(0.62 0.22 175)",
    },
    {
      to: "/deals" as const,
      label: "Deals Room",
      desc: "Serious founders meet verified investors. Browse live funding deals, term sheets & deal rooms.",
      icon: Handshake,
      gradient: "from-accent/20 via-accent/10 to-primary/5",
      iconColor: "text-accent",
      borderColor: "border-accent/20",
      accentColor: "oklch(0.7 0.22 50)",
    },
  ];

  return (
    <motion.section
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.4 }}
      data-ocid="dating.modules.section"
      className="space-y-3"
    >
      <div className="flex items-center gap-2.5">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{
            background: "oklch(0.7 0.2 50 / 0.15)",
            border: "1px solid oklch(0.7 0.2 50 / 0.25)",
          }}
        >
          <Lock className="w-4 h-4 text-accent" />
        </div>
        <div>
          <h2 className="font-display font-bold text-lg text-foreground leading-tight">
            Dating Modules
          </h2>
          <p className="text-xs text-muted-foreground">
            Premium features — unlock to preview
          </p>
        </div>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {modules.map(
          ({
            to,
            label,
            desc,
            icon: Icon,
            gradient,
            iconColor,
            borderColor,
            accentColor,
          }) => (
            <motion.div
              key={to}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              data-ocid={`dating.module.${to.replace("/", "")}.card`}
            >
              <GlassCard
                className={`p-5 relative overflow-hidden border ${borderColor} group cursor-pointer`}
              >
                {/* Background gradient */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${gradient} pointer-events-none`}
                />

                <div className="relative z-10 space-y-3">
                  {/* Icon + lock badge */}
                  <div className="flex items-start justify-between">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center"
                      style={{
                        background: `${accentColor.replace(")", " / 0.15)")?.replace("oklch(", "oklch(")}`,
                        border: `1px solid ${accentColor.replace(")", " / 0.25)")?.replace("oklch(", "oklch(")}`,
                      }}
                    >
                      <Icon className={`w-5 h-5 ${iconColor}`} />
                    </div>
                    <div
                      className="flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-semibold"
                      style={{
                        background: "oklch(0.7 0.2 50 / 0.12)",
                        color: "oklch(0.7 0.22 50)",
                        border: "1px solid oklch(0.7 0.2 50 / 0.25)",
                      }}
                    >
                      <Lock className="w-3 h-3" /> Locked
                    </div>
                  </div>

                  {/* Text */}
                  <div>
                    <h3 className="font-display font-bold text-foreground">
                      {label}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed mt-1">
                      {desc}
                    </p>
                  </div>

                  {/* CTA */}
                  <Link
                    to={to}
                    data-ocid={`dating.module.${to.replace("/", "")}.unlock_button`}
                  >
                    <Button
                      type="button"
                      size="sm"
                      className="w-full h-9 gap-1.5 font-bold rounded-xl border-0 text-foreground mt-1"
                      style={{
                        background:
                          "linear-gradient(135deg, oklch(0.78 0.2 50) 0%, oklch(0.7 0.22 60) 100%)",
                        boxShadow: "0 0 16px oklch(0.78 0.2 50 / 0.35)",
                      }}
                    >
                      <Lock className="w-3.5 h-3.5" />
                      Unlock &amp; Preview
                      <ChevronRight className="w-3.5 h-3.5 ml-auto" />
                    </Button>
                  </Link>
                </div>
              </GlassCard>
            </motion.div>
          ),
        )}
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
    </motion.section>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────

export default function Dating() {
  const { data: backendProfiles, isLoading } = useMatchProfiles();

  const allProfiles: ProfileWithScore[] =
    backendProfiles && backendProfiles.length > 0
      ? backendProfiles.map((p) => ({
          ...p,
          engagement_score: 75,
          interests: p.skills,
        }))
      : DEMO_PROFILES;

  // Filters
  const [industry, setIndustry] = useState("All");
  const [stage, setStage] = useState("All");
  const [role, setRole] = useState("All");

  // Local queue & matches state
  const [rejectedIds, setRejectedIds] = useState<Set<string>>(new Set());
  const [savedMatches, setSavedMatches] = useState<Match[]>([]);
  const [swipeDir, setSwipeDir] = useState<"left" | "right" | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const [todayMatchCount, setTodayMatchCount] = useState(0);

  const filteredQueue = useMemo(() => {
    return allProfiles.filter((p) => {
      if (rejectedIds.has(String(p.id))) return false;
      if (savedMatches.some((m) => String(m.profileId) === String(p.id)))
        return false;
      if (industry !== "All" && p.sector !== industry) return false;
      if (role !== "All") {
        const rl = p.role.toLowerCase();
        if (
          role === "Founder" &&
          !rl.includes("founder") &&
          !rl.includes("ceo") &&
          !rl.includes("cto")
        )
          return false;
        if (
          role === "Investor" &&
          !rl.includes("investor") &&
          !rl.includes("venture") &&
          !rl.includes("angel")
        )
          return false;
        if (
          role === "Freelancer" &&
          !rl.includes("freelance") &&
          !rl.includes("engineer") &&
          !rl.includes("designer")
        )
          return false;
      }
      if (stage !== "All") {
        const lf = p.lookingFor.toLowerCase();
        if (
          stage === "Seed" &&
          !lf.includes("seed") &&
          !lf.includes("co-founder") &&
          p.sector !== "FinTech"
        )
          return false;
        if (
          stage === "Series A" &&
          !lf.includes("series a") &&
          !lf.includes("series") &&
          p.role.toLowerCase() !== "venture partner"
        )
          return false;
      }
      return true;
    });
  }, [allProfiles, rejectedIds, savedMatches, industry, stage, role]);

  const topProfile = filteredQueue[0];
  const secondProfile = filteredQueue[1];
  const thirdProfile = filteredQueue[2];

  function triggerSwipe(dir: "left" | "right", profile: Profile) {
    if (isAnimating) return;
    setSwipeDir(dir);
    setIsAnimating(true);
    setTimeout(() => {
      if (dir === "right") {
        const newMatch: Match = {
          profileId: profile.id,
          name: profile.name,
          role: profile.role,
          company: profile.company,
          sector: profile.sector,
          avatar: profile.avatar,
          matchedAt: BigInt(Date.now()) * 1_000_000n,
        };
        setSavedMatches((prev) => [newMatch, ...prev]);
        setTodayMatchCount((c) => c + 1);
        toast.success(`Matched with ${profile.name}! 🎉`, { duration: 3000 });
      } else {
        setRejectedIds((prev) => new Set([...prev, String(profile.id)]));
      }
      setSwipeDir(null);
      setIsAnimating(false);
    }, 450);
  }

  return (
    <div className="px-4 sm:px-6 py-6 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="space-y-1"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="font-display text-3xl font-bold tracking-tight">
              <GradientText>Business Dating</GradientText>
            </h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Find your perfect co-founder, investor or business collaborator
            </p>
          </div>
          {todayMatchCount > 0 && (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              data-ocid="dating.today_count.badge"
              className="flex items-center gap-1.5 px-4 py-2 rounded-full bg-primary/15 border border-primary/30 text-primary font-semibold text-sm"
            >
              <Heart className="w-4 h-4 fill-primary" />
              {todayMatchCount} match{todayMatchCount !== 1 ? "es" : ""} today
            </motion.div>
          )}
        </div>

        {/* Filter bar */}
        <div
          className="flex flex-wrap gap-2 pt-3"
          data-ocid="dating.filters.panel"
        >
          <FilterPill
            label="Industry"
            value={industry}
            options={INDUSTRY_OPTIONS}
            onChange={setIndustry}
            ocid="dating.industry.select"
          />
          <FilterPill
            label="Stage"
            value={stage}
            options={STAGE_OPTIONS}
            onChange={setStage}
            ocid="dating.stage.select"
          />
          <FilterPill
            label="Role"
            value={role}
            options={ROLE_OPTIONS}
            onChange={setRole}
            ocid="dating.role.select"
          />
        </div>
      </motion.div>

      {/* ── Dating Modules (Data & Deals — locked) ── */}
      <DatingModules />

      {/* ── AI Recommendations ── */}
      {!isLoading && <AIRecommendations allProfiles={allProfiles} />}

      {/* Main layout */}
      <div className="grid lg:grid-cols-[1fr_400px] gap-8 items-start">
        {/* ── Swipe Stack ── */}
        <div>
          {isLoading ? (
            <div
              data-ocid="dating.card.loading_state"
              className="space-y-4 max-w-sm mx-auto"
            >
              <Skeleton className="h-96 rounded-3xl" />
            </div>
          ) : !topProfile ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              data-ocid="dating.card.empty_state"
              className="glass-card rounded-3xl p-12 text-center max-w-sm mx-auto"
            >
              <div className="text-5xl mb-4">🎉</div>
              <h3 className="font-display font-bold text-xl text-foreground mb-2">
                Come back later!
              </h3>
              <p className="text-sm text-muted-foreground mb-6">
                You've reviewed all profiles matching your filters. Adjust
                filters or check back soon for new matches.
              </p>
              <Button
                type="button"
                onClick={() => {
                  setRejectedIds(new Set());
                  setIndustry("All");
                  setStage("All");
                  setRole("All");
                }}
                data-ocid="dating.reset.button"
                className="bg-gradient-to-r from-primary to-accent text-white border-0 font-semibold"
              >
                Reset Filters
              </Button>
            </motion.div>
          ) : (
            <div className="relative max-w-sm mx-auto">
              {/* Card stack behind */}
              {thirdProfile && (
                <div
                  className="absolute inset-x-0 top-0 glass-card rounded-3xl"
                  style={{
                    transform: "translateY(16px) scale(0.92)",
                    opacity: 0.35,
                    zIndex: 1,
                    height: "100%",
                    pointerEvents: "none",
                  }}
                />
              )}
              {secondProfile && (
                <div
                  className="absolute inset-x-0 top-0 glass-card rounded-3xl"
                  style={{
                    transform: "translateY(8px) scale(0.96)",
                    opacity: 0.6,
                    zIndex: 2,
                    height: "100%",
                    pointerEvents: "none",
                  }}
                />
              )}

              {/* Top card */}
              <div className="relative" style={{ zIndex: 10 }}>
                <SwipeCard
                  profile={topProfile}
                  onLike={() => triggerSwipe("right", topProfile)}
                  onPass={() => triggerSwipe("left", topProfile)}
                  isAnimating={isAnimating}
                  direction={swipeDir}
                />
              </div>

              {/* Queue counter */}
              <div className="flex items-center justify-center gap-2 mt-4 text-xs text-muted-foreground">
                <ShadBadge
                  variant="secondary"
                  className="font-mono text-xs"
                  data-ocid="dating.queue.badge"
                >
                  {filteredQueue.length} in queue
                </ShadBadge>
              </div>
            </div>
          )}
        </div>

        {/* ── Saved Matches ── */}
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <h2 className="font-display font-bold text-xl text-foreground">
              Your Matches
            </h2>
            {savedMatches.length > 0 && (
              <motion.span
                key={savedMatches.length}
                initial={{ scale: 1.3 }}
                animate={{ scale: 1 }}
                className="px-2.5 py-0.5 rounded-full bg-primary/15 border border-primary/30 text-primary text-sm font-bold tabular-nums"
              >
                {savedMatches.length}
              </motion.span>
            )}
          </div>

          {savedMatches.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              data-ocid="dating.matches.empty_state"
              className="glass-card rounded-2xl p-8 text-center"
            >
              <Heart className="w-10 h-10 text-muted-foreground/40 mx-auto mb-3" />
              <p className="text-sm text-muted-foreground font-medium">
                No matches yet
              </p>
              <p className="text-xs text-muted-foreground/60 mt-1">
                Hit Connect on profiles you like!
              </p>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {savedMatches.map((match, i) => (
                <MatchedCard
                  key={String(match.profileId)}
                  match={match}
                  index={i}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
