import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link, useNavigate, useParams } from "@tanstack/react-router";
import {
  ArrowLeft,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle,
  ExternalLink,
  Globe,
  Hand,
  Heart,
  HelpCircle,
  Lightbulb,
  MapPin,
  Settings,
  Share2,
  Star,
  ThumbsDown,
  ThumbsUp,
  Users,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useBusinessPage, useFollowBusinessPage } from "../hooks/useBackend";
import type { BusinessPage, PostReactions, ReactionType } from "../types";

// ── Demo company posts ─────────────────────────────────────────────────────────
const DEMO_COMPANY_POSTS: Record<
  string,
  {
    id: string;
    text: string;
    timestamp: number;
    authorName: string;
    authorRole: string;
    reactions: PostReactions;
  }[]
> = {
  bp1: [
    {
      id: "cp1",
      text: "🚀 We just crossed 10,000 active SME customers! From our first pilot in Bengaluru to serving businesses across 18 states — this is just the beginning. Thank you to our team and to every customer who trusted us.",
      timestamp: Date.now() - 2 * 60 * 60 * 1000,
      authorName: "QuantumLeap AI",
      authorRole: "Official Update",
      reactions: {
        love: 312,
        celebrate: 245,
        thoughtful: 34,
        clap: 189,
        support: 12,
        voteUp: 567,
        voteDown: 3,
        avgRating: 4.8,
        ratingCount: 78,
        shareCount: 134,
        userReaction: null,
      },
    },
    {
      id: "cp2",
      text: "We're hiring Senior ML Engineers and Product Managers! Join us in building AI tools that transform India's 63 million SMEs. Competitive comp + equity + fully remote options. DM us or apply via our website.",
      timestamp: Date.now() - 2 * 24 * 60 * 60 * 1000,
      authorName: "QuantumLeap AI",
      authorRole: "Hiring Announcement",
      reactions: {
        love: 89,
        celebrate: 56,
        thoughtful: 12,
        clap: 78,
        support: 45,
        voteUp: 234,
        voteDown: 1,
        avgRating: 4.5,
        ratingCount: 23,
        shareCount: 67,
        userReaction: null,
      },
    },
    {
      id: "cp3",
      text: "The SME AI adoption gap is real: only 4% of Indian SMEs use any AI tool today. We're on a mission to change that. Here's our 2026 roadmap for making AI accessible, affordable, and actually useful for Indian businesses.",
      timestamp: Date.now() - 5 * 24 * 60 * 60 * 1000,
      authorName: "QuantumLeap AI",
      authorRole: "Insights",
      reactions: {
        love: 145,
        celebrate: 67,
        thoughtful: 198,
        clap: 89,
        support: 23,
        voteUp: 445,
        voteDown: 8,
        avgRating: 4.7,
        ratingCount: 56,
        shareCount: 89,
        userReaction: null,
      },
    },
  ],
};

// ── Demo team members ──────────────────────────────────────────────────────────
const DEMO_TEAM: Record<
  string,
  { name: string; role: string; initials: string; color: string; bio: string }[]
> = {
  bp1: [
    {
      name: "Arjun Sharma",
      role: "CEO & Co-Founder",
      initials: "AS",
      color: "linear-gradient(135deg, #6366F1, #8B5CF6)",
      bio: "Ex-Google, IIT Bombay. 8 years building ML products at scale.",
    },
    {
      name: "Priya Nair",
      role: "CTO & Co-Founder",
      initials: "PN",
      color: "linear-gradient(135deg, #00C9A7, #3B82F6)",
      bio: "Ex-Microsoft Research. PhD in Machine Learning from IISC.",
    },
    {
      name: "Rahul Gupta",
      role: "VP Product",
      initials: "RG",
      color: "linear-gradient(135deg, #F59E0B, #EF4444)",
      bio: "Ex-Freshworks. Shipped products used by 1M+ users.",
    },
    {
      name: "Sneha Iyer",
      role: "VP Engineering",
      initials: "SI",
      color: "linear-gradient(135deg, #10B981, #059669)",
      bio: "Ex-Zomato Engineering. Led infra scaling from 1M to 50M users.",
    },
  ],
  bp2: [
    {
      name: "Ravi Kumar",
      role: "CEO & Founder",
      initials: "RK",
      color: "linear-gradient(135deg, #00C9A7, #3B82F6)",
      bio: "Ex-Razorpay. Built payment infra processing ₹10K Cr+.",
    },
    {
      name: "Meera Pillai",
      role: "CFO",
      initials: "MP",
      color: "linear-gradient(135deg, #6366F1, #8B5CF6)",
      bio: "Ex-HDFC Bank. 15 years in digital payments and fintech.",
    },
    {
      name: "Aditya Shah",
      role: "VP Engineering",
      initials: "AS",
      color: "linear-gradient(135deg, #F59E0B, #EF4444)",
      bio: "Led engineering teams at Paytm and PhonePe.",
    },
  ],
};

// ── Reaction config ────────────────────────────────────────────────────────────
const REACTION_CONFIG: {
  key: ReactionType;
  icon: React.ElementType;
  label: string;
  color: string;
}[] = [
  { key: "love", icon: Heart, label: "Love", color: "#EF4444" },
  { key: "celebrate", icon: Zap, label: "Celebrate", color: "#F59E0B" },
  { key: "thoughtful", icon: Lightbulb, label: "Thoughtful", color: "#00C9A7" },
  { key: "clap", icon: Hand, label: "Clap", color: "#84CC16" },
  { key: "support", icon: HelpCircle, label: "Support", color: "#10B981" },
  { key: "voteUp", icon: ThumbsUp, label: "Upvote", color: "#3B82F6" },
  { key: "voteDown", icon: ThumbsDown, label: "Downvote", color: "#6366F1" },
  { key: "rating", icon: Star, label: "Rate", color: "#F59E0B" },
  { key: "share", icon: Share2, label: "Share", color: "#00C9A7" },
];

function formatTime(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function ReactionBar({
  reactions: initialReactions,
  postId,
}: {
  reactions: PostReactions;
  postId: string;
}) {
  const [reactions, setReactions] = useState(initialReactions);

  const handleReaction = (key: ReactionType) => {
    if (key === "rating" || key === "share") {
      toast.info(key === "share" ? "Link copied!" : "Rating coming soon");
      return;
    }
    const prev = reactions.userReaction;
    const isToggle = prev === key;
    setReactions((r) => {
      const updated = { ...r, userReaction: isToggle ? null : key };
      const fieldMap: Partial<Record<ReactionType, keyof PostReactions>> = {
        love: "love",
        celebrate: "celebrate",
        thoughtful: "thoughtful",
        clap: "clap",
        support: "support",
        voteUp: "voteUp",
        voteDown: "voteDown",
      };
      const prevField = prev ? fieldMap[prev] : null;
      const newField = isToggle ? null : fieldMap[key];
      if (prevField)
        updated[prevField] = Math.max(0, (r[prevField] as number) - 1) as never;
      if (newField) updated[newField] = ((r[newField] as number) + 1) as never;
      return updated;
    });
  };

  const totalReactions =
    reactions.love +
    reactions.celebrate +
    reactions.thoughtful +
    reactions.clap +
    reactions.support +
    reactions.voteUp;

  return (
    <div data-ocid={`business_detail.post_reactions.${postId}`}>
      <div className="flex flex-wrap gap-1.5 mb-2">
        {REACTION_CONFIG.map(({ key, icon: Icon, label, color }) => {
          const isActive = reactions.userReaction === key;
          const count =
            key === "rating"
              ? reactions.ratingCount
              : key === "share"
                ? reactions.shareCount
                : (reactions[key as keyof PostReactions] as number) || 0;
          return (
            <button
              key={key}
              type="button"
              onClick={() => handleReaction(key)}
              data-ocid={`business_detail.reaction_${key}.${postId}`}
              title={label}
              className={`flex items-center gap-1 px-2 py-1 rounded-lg text-xs transition-all duration-150 ${
                isActive
                  ? "border"
                  : "bg-muted/40 hover:bg-muted/70 text-muted-foreground hover:text-foreground border border-transparent"
              }`}
              style={
                isActive
                  ? {
                      background: `${color}18`,
                      borderColor: `${color}44`,
                      color,
                    }
                  : {}
              }
            >
              <Icon className="w-3.5 h-3.5" style={isActive ? { color } : {}} />
              {count > 0 && <span>{count}</span>}
            </button>
          );
        })}
      </div>
      {totalReactions > 0 && (
        <p className="text-xs text-muted-foreground">
          {totalReactions.toLocaleString("en-IN")} reactions
        </p>
      )}
    </div>
  );
}

function PostCard({
  post,
  page,
}: {
  post: (typeof DEMO_COMPANY_POSTS)[string][0];
  page: BusinessPage;
}) {
  return (
    <div
      className="rounded-2xl border border-border/40 p-5 space-y-4"
      style={{ background: "rgba(255,255,255,0.02)" }}
    >
      <div className="flex items-center gap-3">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold text-sm shrink-0"
          style={{ background: page.logoColor }}
        >
          {page.logoInitial}
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-1.5">
            <p className="text-sm font-semibold text-foreground">
              {post.authorName}
            </p>
            {page.verified && (
              <CheckCircle className="w-3.5 h-3.5 text-primary shrink-0" />
            )}
          </div>
          <p className="text-xs text-muted-foreground">
            {post.authorRole} · {formatTime(post.timestamp)}
          </p>
        </div>
      </div>
      <p className="text-sm text-foreground leading-relaxed">{post.text}</p>
      <ReactionBar reactions={post.reactions} postId={post.id} />
    </div>
  );
}

function TeamCard({
  member,
}: {
  member: {
    name: string;
    role: string;
    initials: string;
    color: string;
    bio: string;
  };
}) {
  return (
    <div
      className="rounded-2xl border border-border/40 p-4 flex items-start gap-4 transition-colors hover:border-border/60"
      style={{ background: "rgba(255,255,255,0.02)" }}
    >
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg shrink-0"
        style={{ background: member.color }}
      >
        {member.initials}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-foreground">{member.name}</p>
        <p className="text-xs text-primary font-medium mb-1">{member.role}</p>
        <p className="text-xs text-muted-foreground line-clamp-2">
          {member.bio}
        </p>
      </div>
    </div>
  );
}

const INFO_ITEMS = (page: {
  location: string;
  foundedYear: number;
  teamSize: string;
  funding: string;
  sector: string;
}) => [
  { icon: MapPin, label: "Location", value: page.location },
  { icon: Calendar, label: "Founded", value: String(page.foundedYear) },
  { icon: Users, label: "Team Size", value: page.teamSize },
  { icon: Briefcase, label: "Funding", value: page.funding },
  { icon: Building2, label: "Sector", value: page.sector },
];

type TabKey = "about" | "posts" | "team";

export default function BusinessPageDetailPage() {
  const { id } = useParams({ from: "/business/$id" });
  const { data: page, isLoading } = useBusinessPage(id);
  const followMutation = useFollowBusinessPage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabKey>("about");

  const handleFollow = () => {
    if (!page) return;
    followMutation.mutate(
      { pageId: page.id, follow: !page.isFollowing },
      {
        onSuccess: () => {
          toast.success(
            page.isFollowing ? "Unfollowed" : `Following ${page.name}`,
          );
        },
      },
    );
  };

  if (isLoading) {
    return (
      <div className="flex-1 p-6 space-y-4 animate-pulse max-w-4xl mx-auto w-full">
        <div className="h-40 rounded-2xl bg-card" />
        <div className="h-6 w-48 rounded bg-card" />
        <div className="h-24 rounded-2xl bg-card" />
      </div>
    );
  }

  if (!page) {
    return (
      <div
        className="flex-1 flex items-center justify-center"
        data-ocid="business_detail.not_found"
      >
        <div className="text-center">
          <Building2 className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
          <h2 className="text-lg font-semibold text-foreground mb-2">
            Page not found
          </h2>
          <p className="text-muted-foreground text-sm mb-4">
            This business page doesn't exist or has been removed.
          </p>
          <Button
            variant="outline"
            onClick={() => navigate({ to: "/business-pages" })}
          >
            Browse Business Pages
          </Button>
        </div>
      </div>
    );
  }

  const posts = DEMO_COMPANY_POSTS[page.id] ?? DEMO_COMPANY_POSTS.bp1;
  const team = DEMO_TEAM[page.id] ?? DEMO_TEAM.bp1;

  return (
    <div
      className="flex-1 p-4 sm:p-6 max-w-4xl mx-auto w-full space-y-6"
      data-ocid="business_detail.page"
    >
      {/* Back */}
      <button
        type="button"
        onClick={() => navigate({ to: "/business-pages" })}
        className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
        data-ocid="business_detail.back_button"
      >
        <ArrowLeft className="w-4 h-4" />
        Business Pages
      </button>

      {/* Hero */}
      <div
        className="rounded-2xl overflow-hidden border border-border/40"
        data-ocid="business_detail.hero"
      >
        {/* Cover */}
        <div
          className="h-44 relative"
          style={{ background: page.coverGradient }}
        >
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage:
                "radial-gradient(circle at 70% 50%, rgba(255,255,255,0.3) 0%, transparent 60%)",
            }}
          />
          {page.isOwner && (
            <Link
              to="/business/$id/dashboard"
              params={{ id: page.id }}
              className="absolute top-3 right-3 flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/30 text-white/80 text-xs font-medium hover:bg-black/50 transition-colors backdrop-blur-sm"
              data-ocid="business_detail.dashboard_link"
            >
              <Settings className="w-3.5 h-3.5" />
              Dashboard
            </Link>
          )}
        </div>

        {/* Profile row */}
        <div className="px-5 pb-5 bg-card">
          <div className="flex items-end justify-between -mt-7 mb-4 gap-4">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-white font-bold text-2xl border-4 border-card shadow-xl"
              style={{ background: page.logoColor }}
            >
              {page.logoInitial}
            </div>
            <div className="flex items-center gap-2 pb-1">
              {page.website && (
                <a
                  href={page.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-border/50 text-muted-foreground hover:text-foreground transition-colors"
                  data-ocid="business_detail.website_link"
                >
                  <Globe className="w-4 h-4" />
                </a>
              )}
              <Button
                onClick={handleFollow}
                disabled={followMutation.isPending}
                data-ocid="business_detail.follow_button"
                className={
                  page.isFollowing
                    ? "border-primary text-primary"
                    : "text-white"
                }
                variant={page.isFollowing ? "outline" : "default"}
                style={
                  !page.isFollowing
                    ? {
                        background: "linear-gradient(135deg, #00C9A7, #3B82F6)",
                      }
                    : {}
                }
              >
                {page.isFollowing ? (
                  "✓ Following"
                ) : (
                  <span className="flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5" />
                    Follow
                  </span>
                )}
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl font-bold text-foreground">{page.name}</h1>
            {page.verified && <CheckCircle className="w-5 h-5 text-primary" />}
            <Badge variant="secondary">{page.stage}</Badge>
          </div>

          <p className="text-muted-foreground text-sm mb-4">{page.tagline}</p>

          <div className="flex items-center gap-6 text-sm">
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Users className="w-3.5 h-3.5" />
              <strong className="text-foreground font-semibold">
                {page.followerCount.toLocaleString("en-IN")}
              </strong>
              &nbsp;followers
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <MapPin className="w-3.5 h-3.5" />
              {page.location}
            </span>
            <span className="flex items-center gap-1.5 text-muted-foreground">
              <Calendar className="w-3.5 h-3.5" />
              Est. {page.foundedYear}
            </span>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div
        className="flex gap-1 rounded-xl border border-border/50 p-1 bg-card"
        data-ocid="business_detail.tabs"
      >
        {(["about", "posts", "team"] as TabKey[]).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            data-ocid={`business_detail.tab.${tab}`}
            className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium capitalize transition-all ${
              activeTab === tab
                ? "text-white shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
            style={
              activeTab === tab
                ? { background: "linear-gradient(135deg, #00C9A7, #3B82F6)" }
                : {}
            }
          >
            {tab === "posts"
              ? `Posts (${posts.length})`
              : tab === "team"
                ? `Team (${team.length})`
                : "About"}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === "about" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <div
              className="rounded-2xl border border-border/40 p-5"
              style={{ background: "rgba(255,255,255,0.02)" }}
              data-ocid="business_detail.about_section"
            >
              <h2 className="text-sm font-bold text-foreground mb-3">About</h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {page.about}
              </p>
            </div>
            <div
              className="rounded-2xl border border-border/40 p-5"
              style={{ background: "rgba(255,255,255,0.02)" }}
              data-ocid="business_detail.mission_section"
            >
              <h2 className="text-sm font-bold text-foreground mb-3">
                Mission
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed italic">
                "{page.mission}"
              </p>
            </div>
          </div>

          <div className="space-y-4">
            <div
              className="rounded-2xl border border-border/40 p-4 space-y-3"
              style={{ background: "rgba(255,255,255,0.02)" }}
              data-ocid="business_detail.info_panel"
            >
              <h2 className="text-sm font-bold text-foreground">
                Company Info
              </h2>
              {INFO_ITEMS(page).map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-3 text-sm">
                  <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                    <Icon className="w-3.5 h-3.5 text-primary" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[10px] text-muted-foreground uppercase tracking-wider">
                      {label}
                    </p>
                    <p className="text-sm font-medium text-foreground truncate">
                      {value}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div
              className="rounded-2xl border border-primary/20 p-4 space-y-2"
              style={{
                background:
                  "linear-gradient(135deg, rgba(0,201,167,0.06), rgba(59,130,246,0.04))",
              }}
              data-ocid="business_detail.actions_panel"
            >
              <Button
                className="w-full text-white font-semibold gap-2"
                style={{
                  background: "linear-gradient(135deg, #00C9A7, #3B82F6)",
                }}
                data-ocid="business_detail.contact_button"
                onClick={() => toast.success("Contact request sent!")}
              >
                <ExternalLink className="w-4 h-4" />
                Contact Team
              </Button>
              {page.isOwner && (
                <Link to="/business/$id/dashboard" params={{ id: page.id }}>
                  <Button
                    variant="outline"
                    className="w-full gap-2 border-primary/30 text-primary"
                    data-ocid="business_detail.manage_button"
                  >
                    <Settings className="w-4 h-4" />
                    Manage Page
                  </Button>
                </Link>
              )}
            </div>
          </div>
        </div>
      )}

      {activeTab === "posts" && (
        <div className="space-y-4" data-ocid="business_detail.posts_section">
          {posts.length === 0 ? (
            <div
              className="rounded-2xl border border-border/40 p-12 text-center"
              data-ocid="business_detail.posts_empty_state"
              style={{ background: "rgba(255,255,255,0.02)" }}
            >
              <p className="text-muted-foreground text-sm">No posts yet.</p>
            </div>
          ) : (
            posts.map((post, idx) => (
              <div
                key={post.id}
                data-ocid={`business_detail.post.item.${idx + 1}`}
              >
                <PostCard post={post} page={page} />
              </div>
            ))
          )}
        </div>
      )}

      {activeTab === "team" && (
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-4"
          data-ocid="business_detail.team_section"
        >
          {team.map((member, idx) => (
            <div
              key={member.name}
              data-ocid={`business_detail.team.item.${idx + 1}`}
            >
              <TeamCard member={member} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
