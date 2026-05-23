import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { ExternalLink, Eye, Heart, Newspaper, Share2 } from "lucide-react";
import { useEffect, useState } from "react";

type Category =
  | "All"
  | "Funding"
  | "Partnership"
  | "Launch"
  | "Market"
  | "Opinion";

interface HeadlineCard {
  id: string;
  publication: string;
  pubColor: string;
  headline: string;
  summary: string;
  timestamp: string;
  category: Exclude<Category, "All">;
}

interface CommunityPost {
  id: string;
  authorInitials: string;
  authorColor: string;
  authorName: string;
  authorRole: string;
  timestamp: string;
  title: string;
  body: string;
  category: Exclude<Category, "All">;
  views: number;
  likes: number;
}

const HEADLINES: HeadlineCard[] = [
  {
    id: "h1",
    publication: "YourStory",
    pubColor: "#e85d04",
    headline:
      "Zepto raises $350M at $5B valuation, eyes nationwide dark store expansion",
    summary:
      "Quick commerce giant closes fresh round led by StepStone Group amid profitability push.",
    timestamp: "2 hours ago",
    category: "Funding",
  },
  {
    id: "h2",
    publication: "TechCrunch",
    pubColor: "#2563eb",
    headline:
      "India's AI startup ecosystem sees record $2.1B investment in Q1 2026",
    summary:
      "GenAI applications in FinTech and HealthTech led the surge, with 80+ new deals closed.",
    timestamp: "4 hours ago",
    category: "Market",
  },
  {
    id: "h3",
    publication: "Inc42",
    pubColor: "#7c3aed",
    headline:
      "SEBI proposes new regulatory framework for startup equity exchanges",
    summary:
      "Draft guidelines aim to protect retail investors while enabling liquidity for early-stage founders.",
    timestamp: "6 hours ago",
    category: "Market",
  },
  {
    id: "h4",
    publication: "Mint",
    pubColor: "#059669",
    headline:
      "PhonePe acquires B2B payments startup TranX in ₹420 Cr all-cash deal",
    summary:
      "The acquisition strengthens PhonePe's merchant network and cross-border payment capabilities.",
    timestamp: "8 hours ago",
    category: "Funding",
  },
  {
    id: "h5",
    publication: "ET",
    pubColor: "#d97706",
    headline:
      "Reliance Jio and Microsoft expand Azure partnership for SME cloud onboarding",
    summary:
      "Joint program targets 10 lakh small businesses across Tier 2 and Tier 3 cities by 2027.",
    timestamp: "10 hours ago",
    category: "Partnership",
  },
  {
    id: "h6",
    publication: "YourStory",
    pubColor: "#e85d04",
    headline:
      "ONDC crosses 10 million monthly transactions; seller onboarding accelerates",
    summary:
      "Open network now hosts 4,000+ sellers with logistics integration via Dunzo and Loadshare.",
    timestamp: "12 hours ago",
    category: "Launch",
  },
  {
    id: "h7",
    publication: "Inc42",
    pubColor: "#7c3aed",
    headline:
      "Meesho turns profitable for third consecutive quarter with ₹1,800 Cr GMV",
    summary:
      "Social commerce platform credits strong demand from non-metro users and reduced logistics costs.",
    timestamp: "14 hours ago",
    category: "Market",
  },
  {
    id: "h8",
    publication: "TechCrunch",
    pubColor: "#2563eb",
    headline:
      "Krutrim's regional AI model outperforms GPT-4 on Indic language benchmarks",
    summary:
      "Ola's AI subsidiary releases open weights for Hindi, Tamil, and Marathi large language models.",
    timestamp: "16 hours ago",
    category: "Launch",
  },
];

const SEED_POSTS: CommunityPost[] = [
  {
    id: "cp1",
    authorInitials: "RS",
    authorColor: "#00C9A7",
    authorName: "Rahul Sharma",
    authorRole: "Founder @ NeuralPay",
    timestamp: "1 hour ago",
    title: "Why Indian B2B SaaS is finally eating the global market",
    body: "After 3 years building in the trenches, I can confidently say India's SaaS founders have cracked distribution. The combination of low-cost engineering + deep domain expertise is a moat no Silicon Valley firm can replicate quickly.",
    category: "Opinion",
    views: 1842,
    likes: 134,
  },
  {
    id: "cp2",
    authorInitials: "PK",
    authorColor: "#3B82F6",
    authorName: "Priya Kapoor",
    authorRole: "Partner @ Peak XV",
    timestamp: "3 hours ago",
    title: "Announcing our ₹50 Cr seed fund for deep-tech founders",
    body: "Excited to share that Peak XV is launching a dedicated deep-tech seed programme. We'll write ₹1-3 Cr cheques for teams building in robotics, quantum computing, and space tech. DMs open for intros.",
    category: "Funding",
    views: 4210,
    likes: 387,
  },
  {
    id: "cp3",
    authorInitials: "AV",
    authorColor: "#8B5CF6",
    authorName: "Arjun Verma",
    authorRole: "CEO @ GreenGrid",
    timestamp: "5 hours ago",
    title:
      "GreenGrid x NTPC sign MOU for 200MW solar deployment across 3 states",
    body: "Thrilled to announce our strategic partnership with NTPC. This MOU covers utility-scale solar installation across Rajasthan, Gujarat, and Maharashtra. Onboarding engineers and project managers — check our jobs page.",
    category: "Partnership",
    views: 2670,
    likes: 201,
  },
  {
    id: "cp4",
    authorInitials: "SM",
    authorColor: "#F59E0B",
    authorName: "Sneha Mehta",
    authorRole: "CPO @ HealthStack",
    timestamp: "7 hours ago",
    title:
      "We just launched India's first AI-powered diagnostic copilot for rural clinics",
    body: "HealthStack v2 is now live in 450+ primary health centres across Bihar and UP. Our model achieves 94% accuracy on TB and diabetic retinopathy screening from basic smartphone photos. Docs and nurses love it.",
    category: "Launch",
    views: 5103,
    likes: 462,
  },
  {
    id: "cp5",
    authorInitials: "DK",
    authorColor: "#EC4899",
    authorName: "Dev Kumar",
    authorRole: "Analyst @ Blume Ventures",
    timestamp: "9 hours ago",
    title: "3 macro trends shaping India's consumer internet in 2026",
    body: "1) Vernacular-first UX is now table stakes. 2) Tier 3 disposable income is growing faster than metro India. 3) WhatsApp Commerce is quietly eating e-commerce. If your product ignores any of these, you're leaving 400M users on the table.",
    category: "Market",
    views: 3890,
    likes: 312,
  },
  {
    id: "cp6",
    authorInitials: "NT",
    authorColor: "#10B981",
    authorName: "Nidhi Tiwari",
    authorRole: "Founder @ EduBridge",
    timestamp: "11 hours ago",
    title: "We reached 1 million learners — here's what we learned",
    body: "Hitting 1M students on EduBridge took 22 months and a complete product pivot. The insight that changed everything: students in Tier 2 cities don't want bite-sized content — they want mentors, accountability, and peer cohorts.",
    category: "Launch",
    views: 6740,
    likes: 589,
  },
];

const CATEGORY_COLORS: Record<Exclude<Category, "All">, string> = {
  Funding: "bg-emerald-500/15 text-emerald-400 border-emerald-500/25",
  Partnership: "bg-blue-500/15 text-blue-400 border-blue-500/25",
  Launch: "bg-purple-500/15 text-purple-400 border-purple-500/25",
  Market: "bg-amber-500/15 text-amber-400 border-amber-500/25",
  Opinion: "bg-rose-500/15 text-rose-400 border-rose-500/25",
};

const FILTER_TABS: Category[] = [
  "All",
  "Funding",
  "Partnership",
  "Launch",
  "Market",
  "Opinion",
];

export default function NewsPage() {
  const [activeFilter, setActiveFilter] = useState<Category>("All");
  const [posts, setPosts] = useState<CommunityPost[]>(SEED_POSTS);
  const [likedIds, setLikedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    const handler = (e: Event) => {
      const ev = e as CustomEvent<{
        headline: string;
        category: string;
        content: string;
        source?: string;
      }>;
      const d = ev.detail;
      const newPost: CommunityPost = {
        id: `cp_${Date.now()}`,
        authorInitials: "YO",
        authorColor: "#00C9A7",
        authorName: "You",
        authorRole: d.source ? `via ${d.source}` : "Community Member",
        timestamp: "Just now",
        title: d.headline,
        body: d.content,
        category: (d.category as Exclude<Category, "All">) || "Opinion",
        views: 0,
        likes: 0,
      };
      setPosts((prev) => [newPost, ...prev]);
    };
    window.addEventListener("news-post-created", handler);
    return () => window.removeEventListener("news-post-created", handler);
  }, []);

  const toggleLike = (id: string) => {
    const alreadyLiked = likedIds.has(id);
    setLikedIds((prev) => {
      const next = new Set(prev);
      if (alreadyLiked) next.delete(id);
      else next.add(id);
      return next;
    });
    setPosts((prev) =>
      prev.map((p) =>
        p.id === id
          ? { ...p, likes: alreadyLiked ? p.likes - 1 : p.likes + 1 }
          : p,
      ),
    );
  };

  const filtered =
    activeFilter === "All"
      ? posts
      : posts.filter((p) => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-background">
      {/* Page Header */}
      <div
        className="px-6 py-8 border-b border-border/40"
        style={{
          background:
            "linear-gradient(135deg, rgba(0,201,167,0.06) 0%, rgba(99,102,241,0.06) 100%)",
        }}
        data-ocid="news.page"
      >
        <div className="max-w-5xl mx-auto flex items-center gap-4">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, #00C9A7, #6366F1)" }}
          >
            <Newspaper className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-foreground">News</h1>
            <p className="text-sm text-muted-foreground mt-0.5">
              Business headlines & community insights from India's startup
              ecosystem
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-10">
        {/* ── TOP HEADLINES ── */}
        <section data-ocid="news.headlines.section">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-lg font-bold text-foreground">
                Top Headlines
              </h2>
              <p className="text-xs text-muted-foreground mt-0.5">
                Curated from India's leading business publications
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {HEADLINES.map((card, idx) => (
              <HeadlineCardItem key={card.id} card={card} index={idx} />
            ))}
          </div>

          <div className="mt-4 text-right">
            <button
              type="button"
              data-ocid="news.headlines.view_all_link"
              className="inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
              style={{ color: "#00C9A7" }}
            >
              View All Headlines
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          </div>
        </section>

        {/* ── COMMUNITY POSTS ── */}
        <section data-ocid="news.community.section">
          <div className="mb-5">
            <h2 className="text-lg font-bold text-foreground mb-1">
              Community Posts
            </h2>
            <p className="text-xs text-muted-foreground">
              Stories and perspectives from Indian founders & investors
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            className="flex gap-1 p-1 rounded-xl mb-6 overflow-x-auto scrollbar-none"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
            data-ocid="news.filter.tab"
          >
            {FILTER_TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveFilter(tab)}
                data-ocid={`news.filter.${tab.toLowerCase()}`}
                className={cn(
                  "px-4 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all duration-200 shrink-0",
                  activeFilter === tab
                    ? "text-white shadow-sm"
                    : "text-muted-foreground hover:text-foreground",
                )}
                style={
                  activeFilter === tab
                    ? {
                        background: "linear-gradient(135deg, #00C9A7, #6366F1)",
                      }
                    : {}
                }
              >
                {tab}
              </button>
            ))}
          </div>

          {/* Posts */}
          {filtered.length === 0 ? (
            <div
              className="flex flex-col items-center justify-center py-16 rounded-2xl border border-dashed border-border/40 text-center"
              data-ocid="news.community.empty_state"
            >
              <Newspaper className="w-10 h-10 text-muted-foreground/40 mb-3" />
              <p className="text-sm font-medium text-muted-foreground">
                No posts in this category yet
              </p>
              <p className="text-xs text-muted-foreground/60 mt-1">
                Be the first to share an insight!
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {filtered.map((post, idx) => (
                <CommunityPostCard
                  key={post.id}
                  post={post}
                  index={idx}
                  liked={likedIds.has(post.id)}
                  onLike={() => toggleLike(post.id)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function HeadlineCardItem({
  card,
  index,
}: { card: HeadlineCard; index: number }) {
  return (
    <div
      data-ocid={`news.headline.item.${index + 1}`}
      className="group relative rounded-xl border border-border/40 overflow-hidden transition-all duration-200 hover:border-border/70 hover:shadow-lg cursor-pointer"
      style={{
        background: "rgba(255,255,255,0.03)",
        backdropFilter: "blur(8px)",
        borderLeft: "3px solid",
        borderLeftColor: card.pubColor,
      }}
    >
      <div className="p-4">
        <div className="flex items-center justify-between mb-2">
          <span
            className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full"
            style={{
              background: `${card.pubColor}18`,
              color: card.pubColor,
              border: `1px solid ${card.pubColor}30`,
            }}
          >
            {card.publication}
          </span>
          <span
            className={cn(
              "text-[10px] font-semibold px-2 py-0.5 rounded-full border",
              CATEGORY_COLORS[card.category],
            )}
          >
            {card.category}
          </span>
        </div>

        <h3 className="text-sm font-bold text-foreground leading-snug mb-1.5 group-hover:text-[#00C9A7] transition-colors line-clamp-2">
          {card.headline}
        </h3>
        <p className="text-xs text-muted-foreground line-clamp-1 leading-relaxed">
          {card.summary}
        </p>

        <div className="flex items-center justify-between mt-3">
          <span className="text-[11px] text-muted-foreground/60">
            {card.timestamp}
          </span>
          <ExternalLink className="w-3 h-3 text-muted-foreground/40 group-hover:text-muted-foreground transition-colors" />
        </div>
      </div>
    </div>
  );
}

function CommunityPostCard({
  post,
  index,
  liked,
  onLike,
}: {
  post: CommunityPost;
  index: number;
  liked: boolean;
  onLike: () => void;
}) {
  return (
    <div
      data-ocid={`news.community.item.${index + 1}`}
      className="rounded-2xl border border-border/40 p-5 transition-all duration-200 hover:border-border/70 hover:shadow-md"
      style={{
        background: "rgba(255,255,255,0.025)",
        backdropFilter: "blur(10px)",
      }}
    >
      {/* Author row */}
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full flex items-center justify-center text-white text-xs font-bold shrink-0"
            style={{ background: post.authorColor }}
          >
            {post.authorInitials}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-foreground leading-tight truncate">
              {post.authorName}
            </p>
            <p className="text-xs text-muted-foreground truncate">
              {post.authorRole}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <span
            className={cn(
              "text-[10px] font-semibold px-2 py-0.5 rounded-full border",
              CATEGORY_COLORS[post.category],
            )}
          >
            {post.category}
          </span>
          <span className="text-[11px] text-muted-foreground/50">
            {post.timestamp}
          </span>
        </div>
      </div>

      {/* Content */}
      <h3 className="text-sm font-bold text-foreground mb-1.5 leading-snug">
        {post.title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
        {post.body}
      </p>

      {/* Engagement row */}
      <div className="flex items-center gap-4 mt-4 pt-3 border-t border-border/25">
        <span className="flex items-center gap-1.5 text-xs text-muted-foreground/60">
          <Eye className="w-3.5 h-3.5" />
          {post.views.toLocaleString("en-IN")}
        </span>

        <button
          type="button"
          onClick={onLike}
          data-ocid={`news.community.like_button.${index + 1}`}
          className={cn(
            "flex items-center gap-1.5 text-xs font-medium transition-all duration-200",
            liked
              ? "text-rose-400"
              : "text-muted-foreground/60 hover:text-rose-400",
          )}
          aria-label={liked ? "Unlike post" : "Like post"}
        >
          <Heart
            className={cn(
              "w-3.5 h-3.5 transition-all",
              liked && "fill-rose-400",
            )}
          />
          {post.likes.toLocaleString("en-IN")}
        </button>

        <button
          type="button"
          data-ocid={`news.community.share_button.${index + 1}`}
          className="flex items-center gap-1.5 text-xs text-muted-foreground/60 hover:text-foreground transition-colors ml-auto"
          aria-label="Share post"
        >
          <Share2 className="w-3.5 h-3.5" />
          Share
        </button>
      </div>
    </div>
  );
}
