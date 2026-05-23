import { Avatar } from "@/components/Avatar";
import { Badge } from "@/components/Badge";
import { GlassCard } from "@/components/GlassCard";
import { GradientText } from "@/components/GradientText";
import { Button } from "@/components/ui/button";
import { DEFAULT_DEMO_USER, useDemoAuth } from "@/contexts/DemoAuthContext";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowRight,
  BadgeCheck,
  Briefcase,
  Copy,
  ExternalLink,
  Flame,
  MapPin,
  Pencil,
  PlusCircle,
  Star,
  Trophy,
  Users,
  Wallet,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { toast } from "sonner";

const PORTFOLIO_PROJECTS = [
  {
    name: "Meshwork Labs",
    description:
      "B2B SaaS platform connecting Indian enterprises with verified freelancers",
    sector: "B2B SaaS",
    sectorColor: "primary" as const,
  },
  {
    name: "FinEdge Protocol",
    description:
      "Open-source payments infrastructure for emerging market fintech startups",
    sector: "Fintech",
    sectorColor: "accent" as const,
  },
  {
    name: "LearnLoop",
    description:
      "AI-powered micro-learning platform for upskilling in tier-2/3 cities",
    sector: "Edtech",
    sectorColor: "success" as const,
  },
  {
    name: "GreenMile Logistics",
    description:
      "Sustainable last-mile delivery network across 40+ Indian cities",
    sector: "Logistics",
    sectorColor: "warning" as const,
  },
];

const ACHIEVEMENTS = [
  { icon: "⭐", name: "Rising Star", desc: "Top 5% growth this quarter" },
  { icon: "🔗", name: "Top Connector", desc: "500+ meaningful connections" },
  { icon: "⚡", name: "Quick Responder", desc: "Avg reply < 2 hours" },
  { icon: "🚀", name: "Early Adopter", desc: "Member since day one" },
];

const XP_PERCENT = 68;
const STREAK_DAYS = 12;
const LEVEL = 7;

const HEADER_STATS = [
  { label: "Followers", value: "4.2K", icon: Users },
  { label: "Connections", value: "1,847", icon: Zap },
];

// QR grid pattern (deterministic)
const QR_PATTERN = [
  [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 0, 1, 1, 0],
  [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 1, 1, 0, 0],
  [1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
  [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0],
  [1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
  [0, 1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 0],
  [1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 1],
  [0, 0, 1, 1, 0, 1, 1, 0, 1, 1, 0, 1],
];

function QRCodeSVG() {
  const cell = 8;
  const size = QR_PATTERN.length * cell;
  const squares: { x: number; y: number }[] = [];
  QR_PATTERN.forEach((row, ri) => {
    row.forEach((on, ci) => {
      if (on) squares.push({ x: ci * cell, y: ri * cell });
    });
  });
  return (
    <svg
      width={size}
      height={size}
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label="Profile QR code"
    >
      <rect width={size} height={size} rx="4" fill="oklch(0.13 0.022 280)" />
      {squares.map((sq) => (
        <rect
          key={`${sq.x}-${sq.y}`}
          x={sq.x + 1}
          y={sq.y + 1}
          width={cell - 2}
          height={cell - 2}
          rx="1"
          fill="oklch(0.75 0.22 270)"
        />
      ))}
    </svg>
  );
}

export default function Profile() {
  const { demoUser, walletBalance } = useDemoAuth();
  const navigate = useNavigate();
  const user = demoUser ?? DEFAULT_DEMO_USER;
  const extraSkills = [
    "Angel Investing",
    "Team Building",
    "Growth Hacking",
    "Product Design",
  ];
  const allSkills = [...user.skills, ...extraSkills];

  const handleCopyLink = () => {
    navigator.clipboard
      .writeText(
        `https://inqxn.in/u/${user.name.toLowerCase().replace(/\s+/g, ".")}`,
      )
      .catch(() => {});
    toast.success("Profile link copied!");
  };

  const formatBalance = (n: number) => `₹${n.toLocaleString("en-IN")}`;

  return (
    <div className="min-h-screen pb-12" data-ocid="profile.page">
      {/* Cover Banner */}
      <div
        className="relative h-44 md:h-56 w-full overflow-hidden"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.35 0.22 270), oklch(0.22 0.2 285), oklch(0.3 0.28 300))",
        }}
      >
        <div
          className="absolute -top-12 -left-12 w-64 h-64 rounded-full opacity-25"
          style={{
            background:
              "radial-gradient(circle, oklch(0.75 0.22 270), transparent 70%)",
          }}
        />
        <div
          className="absolute -bottom-10 right-24 w-48 h-48 rounded-full opacity-20"
          style={{
            background:
              "radial-gradient(circle, oklch(0.8 0.24 290), transparent 70%)",
          }}
        />
        <button
          data-ocid="profile.edit_cover_button"
          className="absolute top-4 right-4 glass-card rounded-lg px-3 py-1.5 text-xs text-foreground/80 hover:text-foreground flex items-center gap-1.5 transition-smooth"
          type="button"
        >
          <Pencil size={12} /> Edit Cover
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-16">
        {/* Profile Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <GlassCard className="p-6 mb-5">
            <div className="flex flex-col sm:flex-row items-start gap-5">
              {/* Avatar ring */}
              <div
                className="relative shrink-0 rounded-full p-[3px]"
                style={{
                  background:
                    "linear-gradient(135deg, oklch(0.75 0.22 270), oklch(0.8 0.24 290))",
                }}
              >
                <Avatar
                  name={user.name}
                  size="xl"
                  isVerified={user.isVerified}
                  className="w-20 h-20 text-xl"
                />
              </div>

              {/* Info */}
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                  <GradientText
                    as="h1"
                    className="text-2xl font-display font-bold"
                  >
                    {user.name}
                  </GradientText>
                  {user.isVerified && (
                    <span className="inline-flex items-center gap-1 text-xs text-primary font-medium">
                      <BadgeCheck size={15} /> Verified
                    </span>
                  )}
                </div>
                <p className="text-sm text-foreground/80 font-medium">
                  {user.role} &middot; {user.company}
                </p>
                <div className="flex flex-wrap items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1">
                    <Briefcase size={12} /> {user.sector}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin size={12} /> {user.location}
                  </span>
                </div>

                {/* Stats row */}
                <div className="flex flex-wrap gap-6 mt-4 pt-4 border-t border-border/50">
                  {HEADER_STATS.map(({ label, value, icon: Icon }) => (
                    <div
                      key={label}
                      data-ocid={`profile.stat.${label.toLowerCase().replace(/[\s₹]/g, "_").replace(/_+/g, "_").replace(/_$/g, "")}`}
                    >
                      <div className="flex items-center gap-1 text-muted-foreground text-xs mb-0.5">
                        <Icon size={12} /> {label}
                      </div>
                      <GradientText className="text-xl font-display font-bold">
                        {value}
                      </GradientText>
                    </div>
                  ))}
                  {/* Wallet balance stat */}
                  <button
                    type="button"
                    data-ocid="profile.stat.wallet"
                    className="cursor-pointer group text-left"
                    onClick={() => navigate({ to: "/wallet" })}
                  >
                    <div className="flex items-center gap-1 text-muted-foreground text-xs mb-0.5">
                      <Wallet size={12} /> Wallet Balance
                    </div>
                    <GradientText className="text-xl font-display font-bold group-hover:opacity-80 transition-opacity">
                      {formatBalance(walletBalance)}
                    </GradientText>
                  </button>
                </div>
              </div>

              {/* Edit Profile */}
              <Button
                variant="outline"
                size="sm"
                data-ocid="profile.edit_button"
                className="shrink-0 gap-1.5 border-primary/30 text-primary hover:bg-primary/10"
              >
                <Pencil size={13} /> Edit Profile
              </Button>
            </div>
          </GlassCard>
        </motion.div>

        {/* Two-column grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Left — main content */}
          <div className="lg:col-span-2 flex flex-col gap-5">
            {/* About */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <GlassCard className="p-5" data-ocid="profile.bio.card">
                <h2 className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                  About
                </h2>
                <p className="text-sm leading-relaxed text-foreground/85 mb-4">
                  {user.bio}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  data-ocid="profile.bio.edit_button"
                  className="gap-1.5 border-border text-muted-foreground hover:border-primary/40 hover:text-primary"
                >
                  <Pencil size={12} /> Edit Profile
                </Button>
              </GlassCard>
            </motion.div>

            {/* Skills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              <GlassCard className="p-5" data-ocid="profile.skills.card">
                <h2 className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest mb-3">
                  Skills
                </h2>
                <div className="flex flex-wrap gap-2">
                  {allSkills.map((skill, i) => (
                    <span
                      key={skill}
                      data-ocid={`profile.skill.${i + 1}`}
                      className="px-3 py-1 rounded-full text-xs font-medium text-foreground/85"
                      style={{
                        background:
                          "linear-gradient(oklch(0.15 0.025 280), oklch(0.15 0.025 280)) padding-box, linear-gradient(135deg, oklch(0.75 0.22 270 / 0.5), oklch(0.8 0.24 290 / 0.5)) border-box",
                        border: "1px solid transparent",
                      }}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>

            {/* Portfolio */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <GlassCard className="p-5" data-ocid="profile.portfolio.card">
                <h2 className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest mb-4">
                  Portfolio
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PORTFOLIO_PROJECTS.map((project, i) => (
                    <div
                      key={project.name}
                      data-ocid={`profile.portfolio.item.${i + 1}`}
                      className="glass-card rounded-lg p-4 hover:bg-white/[0.09] transition-smooth group cursor-pointer"
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-sm font-semibold font-display text-foreground group-hover:text-primary transition-colors line-clamp-1">
                          {project.name}
                        </h3>
                        <ExternalLink
                          size={13}
                          className="shrink-0 text-muted-foreground group-hover:text-primary transition-colors mt-0.5"
                        />
                      </div>
                      <p className="text-xs text-muted-foreground leading-relaxed mb-3 line-clamp-2">
                        {project.description}
                      </p>
                      <Badge variant={project.sectorColor}>
                        {project.sector}
                      </Badge>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>

          {/* Right — sidebar cards */}
          <div className="flex flex-col gap-5">
            {/* Wallet */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <GlassCard glow className="p-5" data-ocid="profile.wallet.card">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/25 flex items-center justify-center text-primary shrink-0">
                    <Wallet size={15} />
                  </div>
                  <h2 className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest">
                    Wallet &amp; Earnings
                  </h2>
                </div>
                <div className="mb-4">
                  <p className="text-[11px] text-muted-foreground mb-0.5">
                    Available Balance
                  </p>
                  <GradientText className="text-3xl font-display font-bold">
                    {formatBalance(walletBalance)}
                  </GradientText>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-4">
                  <button
                    type="button"
                    data-ocid="profile.wallet.add_funds_button"
                    onClick={() => navigate({ to: "/wallet" })}
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold text-white transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]"
                    style={{
                      background:
                        "linear-gradient(135deg, #00C9A7 0%, #10b981 100%)",
                      boxShadow: "0 3px 14px rgba(0,201,167,0.35)",
                    }}
                  >
                    <PlusCircle size={13} /> Add Funds
                  </button>
                  <button
                    type="button"
                    data-ocid="profile.wallet.withdraw_button"
                    onClick={() => navigate({ to: "/wallet" })}
                    className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] border border-primary/30 text-primary hover:bg-primary/10"
                  >
                    <Wallet size={13} /> Withdraw
                  </button>
                </div>
                <button
                  type="button"
                  data-ocid="profile.wallet.view_button"
                  onClick={() => navigate({ to: "/wallet" })}
                  className="w-full flex items-center justify-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors py-1"
                >
                  View Full Wallet <ArrowRight size={12} />
                </button>
              </GlassCard>
            </motion.div>

            {/* QR Share */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.27 }}
            >
              <GlassCard className="p-5" data-ocid="profile.qr.card">
                <h2 className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest mb-4">
                  Share Profile
                </h2>
                <div className="flex justify-center mb-3">
                  <div
                    className="p-3 rounded-xl"
                    style={{
                      background:
                        "linear-gradient(135deg, oklch(0.75 0.22 270 / 0.12), oklch(0.8 0.24 290 / 0.12))",
                      border: "1px solid oklch(0.75 0.22 270 / 0.3)",
                    }}
                  >
                    <QRCodeSVG />
                  </div>
                </div>
                <p className="text-center text-xs text-muted-foreground mb-3">
                  @{user.name.toLowerCase().replace(/\s+/g, ".")}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full gap-2 border-primary/30 text-primary hover:bg-primary/10"
                  onClick={handleCopyLink}
                  data-ocid="profile.qr.copy_link_button"
                >
                  <Copy size={13} /> Copy Link
                </Button>
              </GlassCard>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.34 }}
            >
              <GlassCard className="p-5" data-ocid="profile.achievements.card">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-lg bg-amber-500/15 border border-amber-500/25 flex items-center justify-center text-amber-400 shrink-0">
                    <Trophy size={15} />
                  </div>
                  <h2 className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-widest">
                    Achievements
                  </h2>
                </div>

                {/* Level + XP bar */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-1.5">
                      <Star size={13} className="text-amber-400" />
                      <span className="text-sm font-display font-semibold">
                        Level {LEVEL}
                      </span>
                    </div>
                    <span className="text-[11px] text-muted-foreground">
                      {XP_PERCENT}% to Lv {LEVEL + 1}
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-muted overflow-hidden">
                    <div
                      className="h-full rounded-full transition-smooth"
                      style={{
                        width: `${XP_PERCENT}%`,
                        background:
                          "linear-gradient(90deg, oklch(0.75 0.22 270), oklch(0.8 0.24 290))",
                      }}
                    />
                  </div>
                </div>

                {/* Streak */}
                <div className="flex items-center gap-2 mb-4 glass-card rounded-lg px-3 py-2">
                  <Flame size={16} className="text-orange-400" />
                  <span className="text-sm font-semibold">
                    {STREAK_DAYS}-day streak
                  </span>
                  <span className="ml-auto text-xs text-muted-foreground">
                    🔥
                  </span>
                </div>

                {/* Badge grid */}
                <div className="grid grid-cols-2 gap-2">
                  {ACHIEVEMENTS.map((ach, i) => (
                    <div
                      key={ach.name}
                      data-ocid={`profile.achievement.${i + 1}`}
                      className={cn(
                        "glass-card rounded-lg p-3 text-center hover:bg-white/[0.09] transition-smooth",
                      )}
                    >
                      <div className="text-xl mb-1">{ach.icon}</div>
                      <p className="text-xs font-semibold text-foreground leading-tight">
                        {ach.name}
                      </p>
                      <p className="text-[10px] text-muted-foreground mt-0.5 leading-tight">
                        {ach.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
