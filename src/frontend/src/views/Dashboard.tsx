import { Skeleton } from "@/components/ui/skeleton";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  Clock,
  Copy,
  Eye,
  Heart,
  Linkedin,
  MessageSquare,
  Plus,
  Radio,
  Share2,
  Twitter,
  Users,
  X,
} from "lucide-react";
import { type CSSProperties, useEffect, useRef, useState } from "react";
import { Avatar } from "../components/Avatar";
import { Badge } from "../components/Badge";
import { GlassCard } from "../components/GlassCard";
import { GradientText } from "../components/GradientText";
import { PollCard } from "../components/PollCard";
import { StatCard } from "../components/StatCard";
import { useDemoAuth } from "../contexts/DemoAuthContext";
import {
  useLiveSessions,
  usePolls,
  usePostReactions,
  usePosts,
  useReactToPost,
} from "../hooks/useBackend";
import type { LiveSession, PostReactions, ReactionType } from "../types";

// ── Reaction config ────────────────────────────────────────────────────────────

interface ReactionConfig {
  type: ReactionType;
  emoji: string;
  label: string;
  colorVar: string;
}

const REACTIONS: ReactionConfig[] = [
  { type: "love", emoji: "❤️", label: "Love", colorVar: "--reaction-love" },
  {
    type: "celebrate",
    emoji: "👏",
    label: "Celebrate",
    colorVar: "--reaction-celebrate",
  },
  {
    type: "thoughtful",
    emoji: "💡",
    label: "Thoughtful",
    colorVar: "--reaction-thoughtful",
  },
  { type: "clap", emoji: "👋", label: "Clap", colorVar: "--reaction-clap" },
  {
    type: "support",
    emoji: "🤝",
    label: "Support",
    colorVar: "--reaction-support",
  },
  {
    type: "voteUp",
    emoji: "⬆️",
    label: "Vote Up",
    colorVar: "--reaction-vote-up",
  },
  {
    type: "voteDown",
    emoji: "⬇️",
    label: "Vote Down",
    colorVar: "--reaction-vote-down",
  },
  {
    type: "rating",
    emoji: "⭐",
    label: "Rating",
    colorVar: "--reaction-star",
  },
  { type: "share", emoji: "📤", label: "Share", colorVar: "--reaction-share" },
];

const TOGGLE_REACTIONS: ReactionType[] = [
  "love",
  "celebrate",
  "thoughtful",
  "clap",
  "support",
];
const VOTE_REACTIONS: ReactionType[] = ["voteUp", "voteDown"];

// ── Demo "Who reacted" data ───────────────────────────────────────────────────

const DEMO_REACTORS: Record<
  string,
  { name: string; reaction: ReactionType }[]
> = {
  "1": [
    { name: "Priya Sharma", reaction: "love" },
    { name: "Arjun Mehta", reaction: "celebrate" },
    { name: "Kavya Nair", reaction: "love" },
    { name: "Rohan Gupta", reaction: "voteUp" },
    { name: "Sneha Iyer", reaction: "thoughtful" },
    { name: "Vikram Das", reaction: "voteUp" },
    { name: "Ananya Singh", reaction: "clap" },
    { name: "Dev Patel", reaction: "support" },
  ],
  "2": [
    { name: "Meera Pillai", reaction: "thoughtful" },
    { name: "Kiran Desai", reaction: "love" },
    { name: "Siddharth Rao", reaction: "voteUp" },
    { name: "Nisha Kapoor", reaction: "celebrate" },
  ],
  "3": [
    { name: "Aditya Kumar", reaction: "celebrate" },
    { name: "Pooja Iyer", reaction: "love" },
    { name: "Rahul Verma", reaction: "clap" },
    { name: "Divya Nair", reaction: "support" },
    { name: "Suresh Babu", reaction: "voteUp" },
  ],
};

function getReactorEmoji(r: ReactionType): string {
  return REACTIONS.find((rx) => rx.type === r)?.emoji ?? "👍";
}

// ── Demo stories ───────────────────────────────────────────────────────────────

const DEMO_STORIES = [
  { name: "Priya Sharma", seen: false },
  { name: "Arjun Mehta", seen: false },
  { name: "Kavya Nair", seen: true },
  { name: "Rohan Gupta", seen: false },
  { name: "Sneha Iyer", seen: true },
  { name: "Vikram Das", seen: false },
  { name: "Ananya Singh", seen: false },
  { name: "Dev Patel", seen: true },
];

// ── Relative time ──────────────────────────────────────────────────────────────
function timeAgo(ts: bigint): string {
  const diff = Date.now() - Number(ts / 1_000_000n);
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

// ── Star picker ───────────────────────────────────────────────────────────────

function StarPicker({
  onRate,
  onClose,
}: {
  onRate: (stars: number) => void;
  onClose: () => void;
}) {
  const [hovered, setHovered] = useState(0);
  return (
    <div
      data-ocid="dashboard.feed.star_picker"
      className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50"
      aria-label="Rate this post"
    >
      <div className="flex items-center gap-1 px-3 py-2 rounded-xl border border-border/50 bg-card shadow-xl animate-scale-in">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            aria-label={`Rate ${star} stars`}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(0)}
            onClick={() => {
              onRate(star);
              onClose();
            }}
            className="text-xl transition-transform duration-100 hover:scale-125 focus:outline-none"
            style={{
              color:
                star <= hovered
                  ? "oklch(var(--reaction-star))"
                  : "oklch(var(--muted-foreground))",
            }}
          >
            ★
          </button>
        ))}
      </div>
      {/* Arrow */}
      <div className="w-2.5 h-2.5 border-r border-b border-border/50 bg-card absolute -bottom-1.5 left-1/2 -translate-x-1/2 rotate-45" />
    </div>
  );
}

// ── Share modal ───────────────────────────────────────────────────────────────

function ShareModal({
  postId,
  onClose,
}: {
  postId: string;
  onClose: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const shareUrl = `${window.location.origin}/post/${postId}`;

  function copyLink() {
    navigator.clipboard.writeText(shareUrl).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  // Close on backdrop click
  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  const shareItems = [
    {
      icon: <Copy className="w-4 h-4" />,
      label: copied ? "Copied!" : "Copy Link",
      action: copyLink,
      ocid: "dashboard.feed.share.copy_link",
    },
    {
      icon: <Twitter className="w-4 h-4" />,
      label: "Twitter / X",
      action: () =>
        window.open(
          `https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}`,
          "_blank",
        ),
      ocid: "dashboard.feed.share.twitter",
    },
    {
      icon: <Linkedin className="w-4 h-4" />,
      label: "LinkedIn",
      action: () =>
        window.open(
          `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`,
          "_blank",
        ),
      ocid: "dashboard.feed.share.linkedin",
    },
    {
      icon: (
        <span className="text-sm font-bold" aria-hidden>
          W
        </span>
      ),
      label: "WhatsApp",
      action: () =>
        window.open(
          `https://wa.me/?text=${encodeURIComponent(shareUrl)}`,
          "_blank",
        ),
      ocid: "dashboard.feed.share.whatsapp",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      aria-label="Share post"
    >
      {/* Backdrop */}
      <button
        type="button"
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close share"
      />
      {/* Dialog */}
      <div
        data-ocid="dashboard.feed.share.dialog"
        className="relative w-full max-w-sm rounded-2xl bg-card border border-border/50 shadow-2xl p-5 animate-slide-up"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-base font-bold text-foreground">
            Share Post
          </h3>
          <button
            type="button"
            data-ocid="dashboard.feed.share.close_button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Share options */}
        <div className="grid grid-cols-2 gap-2">
          {shareItems.map((item) => (
            <button
              key={item.ocid}
              type="button"
              data-ocid={item.ocid}
              onClick={item.action}
              className="flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-border/50 bg-muted/40 hover:bg-muted transition-colors text-sm text-foreground font-medium"
            >
              <span className="text-primary">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </div>

        {/* URL preview */}
        <div className="mt-3 px-3 py-2 rounded-lg bg-muted/30 border border-border/30">
          <p className="text-xs text-muted-foreground truncate font-mono">
            {shareUrl}
          </p>
        </div>
      </div>
    </div>
  );
}

// ── Who Reacted modal ─────────────────────────────────────────────────────────

function WhoReactedModal({
  postId,
  onClose,
}: {
  postId: string;
  onClose: () => void;
}) {
  const reactors = DEMO_REACTORS[postId] ?? [];

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4"
      aria-label="Who reacted"
    >
      <button
        type="button"
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
        aria-label="Close"
      />
      <div
        data-ocid="dashboard.feed.reactions.who_reacted.dialog"
        className="relative w-full max-w-sm rounded-2xl bg-card border border-border/50 shadow-2xl p-5 animate-slide-up"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display text-base font-bold text-foreground">
            Reactions
          </h3>
          <button
            type="button"
            data-ocid="dashboard.feed.reactions.who_reacted.close_button"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Close"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {reactors.length === 0 ? (
          <p className="text-sm text-muted-foreground text-center py-6">
            No reactions yet.
          </p>
        ) : (
          <ul className="space-y-2 max-h-64 overflow-y-auto pr-1">
            {reactors.map((r, i) => (
              <li
                key={`${r.name}-${i}`}
                data-ocid={`dashboard.feed.reactions.who_reacted.item.${i + 1}`}
                className="flex items-center gap-3"
              >
                <Avatar name={r.name} size="sm" />
                <span className="flex-1 text-sm font-medium text-foreground truncate">
                  {r.name}
                </span>
                <span className="text-base" aria-label={r.reaction}>
                  {getReactorEmoji(r.reaction)}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

// ── Reaction pill bar (hover menu) ────────────────────────────────────────────

function ReactionPillBar({
  postId,
  onDismiss,
}: {
  postId: string;
  onDismiss: () => void;
}) {
  const { data: reactions } = usePostReactions(postId);
  const { mutate: reactToPost } = useReactToPost();
  const [showStarPicker, setShowStarPicker] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);

  // Close when clicking outside
  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (barRef.current && !barRef.current.contains(e.target as Node)) {
        onDismiss();
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [onDismiss]);

  function handleReaction(type: ReactionType) {
    if (type === "rating") {
      setShowStarPicker((v) => !v);
      return;
    }
    if (type === "share") {
      onDismiss();
      return;
    }

    const current = reactions?.userReaction;

    if (TOGGLE_REACTIONS.includes(type)) {
      // Toggle: deactivate if same, else set new
      reactToPost({
        postId,
        reaction: current === type ? null : type,
      });
    } else if (VOTE_REACTIONS.includes(type)) {
      // Mutually exclusive vote
      reactToPost({
        postId,
        reaction: current === type ? null : type,
      });
    }
    onDismiss();
  }

  function handleRate(stars: number) {
    reactToPost({ postId, reaction: "rating" });
    // stars value would be stored in a real backend
    console.info("Rated", stars, "stars for post", postId);
    onDismiss();
  }

  return (
    <div
      ref={barRef}
      data-ocid="dashboard.feed.reaction_bar"
      className="absolute bottom-full left-0 mb-2 z-40"
      role="toolbar"
      aria-label="React to post"
    >
      <div
        className="flex items-center gap-0.5 px-2 py-1.5 rounded-2xl border border-border/50 bg-card shadow-xl"
        style={{ backdropFilter: "blur(16px)" }}
      >
        {REACTIONS.map((rx) => {
          const isActive = reactions?.userReaction === rx.type;
          return (
            <div key={rx.type} className="relative">
              {rx.type === "rating" && showStarPicker && (
                <StarPicker
                  onRate={handleRate}
                  onClose={() => setShowStarPicker(false)}
                />
              )}
              <button
                type="button"
                data-ocid={`dashboard.feed.reaction.${rx.type}`}
                aria-label={rx.label}
                aria-pressed={isActive}
                onClick={() => handleReaction(rx.type)}
                className={cn(
                  "group relative flex flex-col items-center gap-0.5 px-2 py-1 rounded-xl transition-all duration-150",
                  "hover:bg-muted/60 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                  isActive && "bg-muted/80",
                )}
              >
                <span
                  className={cn(
                    "text-xl leading-none transition-transform duration-150",
                    "group-hover:scale-125",
                    isActive && "scale-110",
                  )}
                  style={{
                    filter: isActive
                      ? `drop-shadow(0 0 4px oklch(var(${rx.colorVar}) / 0.6))`
                      : undefined,
                  }}
                >
                  {rx.emoji}
                </span>
                <span
                  className="text-[9px] font-medium leading-none"
                  style={{
                    color: isActive
                      ? `oklch(var(${rx.colorVar}))`
                      : "oklch(var(--muted-foreground))",
                  }}
                >
                  {rx.label}
                </span>
              </button>
            </div>
          );
        })}
      </div>
      {/* Arrow */}
      <div className="w-2.5 h-2.5 border-r border-b border-border/50 bg-card absolute -bottom-1.5 left-6 rotate-45" />
    </div>
  );
}

// ── Reaction tally row ────────────────────────────────────────────────────────

interface ReactionTallyProps {
  reactions: PostReactions;
  postId: string;
  onOpenWhoReacted: () => void;
}

function ReactionTally({
  reactions,
  postId: _postId,
  onOpenWhoReacted,
}: ReactionTallyProps) {
  const tallies: { emoji: string; count: number; label: string }[] = [];

  if (reactions.love > 0)
    tallies.push({ emoji: "❤️", count: reactions.love, label: "loves" });
  if (reactions.celebrate > 0)
    tallies.push({
      emoji: "👏",
      count: reactions.celebrate,
      label: "celebrates",
    });
  if (reactions.thoughtful > 0)
    tallies.push({
      emoji: "💡",
      count: reactions.thoughtful,
      label: "thoughtfuls",
    });
  if (reactions.clap > 0)
    tallies.push({ emoji: "👋", count: reactions.clap, label: "claps" });
  if (reactions.support > 0)
    tallies.push({
      emoji: "🤝",
      count: reactions.support,
      label: "supports",
    });

  if (
    tallies.length === 0 &&
    reactions.voteUp === 0 &&
    reactions.ratingCount === 0
  )
    return null;

  return (
    <button
      type="button"
      data-ocid="dashboard.feed.reaction_tally"
      onClick={onOpenWhoReacted}
      aria-label="See who reacted"
      className="flex flex-wrap items-center gap-2 mt-2 group"
    >
      {/* Emoji pile */}
      {tallies.length > 0 && (
        <div className="flex items-center gap-1">
          {tallies.slice(0, 3).map((t) => (
            <span
              key={t.label}
              className="text-sm leading-none"
              aria-label={`${t.count} ${t.label}`}
            >
              {t.emoji}
            </span>
          ))}
          <span className="text-xs text-muted-foreground group-hover:text-foreground transition-colors ml-0.5">
            {tallies
              .reduce((sum, t) => sum + t.count, 0)
              .toLocaleString("en-IN")}
          </span>
        </div>
      )}

      {/* Vote tallies */}
      {(reactions.voteUp > 0 || reactions.voteDown > 0) && (
        <div className="flex items-center gap-1.5">
          {reactions.voteUp > 0 && (
            <span
              className="text-xs font-semibold"
              style={{ color: "oklch(var(--reaction-vote-up))" }}
              aria-label={`${reactions.voteUp} upvotes`}
            >
              ⬆️ {reactions.voteUp.toLocaleString("en-IN")}
            </span>
          )}
          {reactions.voteDown > 0 && (
            <span
              className="text-xs font-semibold"
              style={{ color: "oklch(var(--reaction-vote-down))" }}
              aria-label={`${reactions.voteDown} downvotes`}
            >
              ⬇️ {reactions.voteDown}
            </span>
          )}
        </div>
      )}

      {/* Rating */}
      {reactions.ratingCount > 0 && (
        <span
          className="text-xs font-semibold"
          style={{ color: "oklch(var(--reaction-star))" }}
          aria-label={`${reactions.avgRating} average rating from ${reactions.ratingCount} ratings`}
        >
          ⭐ {reactions.avgRating.toFixed(1)}{" "}
          <span className="font-normal text-muted-foreground">
            ({reactions.ratingCount} ratings)
          </span>
        </span>
      )}
    </button>
  );
}

// ── Post card ─────────────────────────────────────────────────────────────────

function PostCard({
  post,
  idx,
}: {
  post: {
    id: bigint;
    authorName: string;
    authorRole: string;
    text: string;
    timestamp: bigint;
    likes: bigint;
    comments: {
      id: bigint;
      text: string;
      authorName: string;
      timestamp: bigint;
    }[];
    tags: string[];
  };
  idx: number;
}) {
  const postId = String(post.id);
  const { data: reactions } = usePostReactions(postId);
  const { mutate: reactToPost } = useReactToPost();

  const [showReactionBar, setShowReactionBar] = useState(false);
  const [showShare, setShowShare] = useState(false);
  const [showWhoReacted, setShowWhoReacted] = useState(false);

  // Hover timer for desktop
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reactionBtnRef = useRef<HTMLButtonElement>(null);

  function handleReactionBtnMouseEnter() {
    hoverTimer.current = setTimeout(() => setShowReactionBar(true), 180);
  }

  function handleReactionBtnMouseLeave() {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
  }

  function handleReactionBtnClick() {
    // On mobile tap: toggle the bar
    setShowReactionBar((v) => !v);
  }

  // Quick love on double-tap/double-click
  function handleDoubleTapLove() {
    reactToPost({
      postId,
      reaction: reactions?.userReaction === "love" ? null : "love",
    });
  }

  const currentReaction = reactions?.userReaction;
  const activeRxConfig = REACTIONS.find((r) => r.type === currentReaction);

  return (
    <div
      data-ocid={`dashboard.feed.item.${idx + 1}`}
      className="animate-slide-up"
      style={
        {
          animationDelay: `${idx * 80}ms`,
          animationFillMode: "both",
        } as CSSProperties
      }
    >
      <GlassCard className="p-4">
        {/* Author row */}
        <div className="flex gap-3">
          <Avatar name={post.authorName} size="md" />
          <div className="min-w-0 flex-1">
            <div className="flex items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {post.authorName}
                  </p>
                  <Badge variant="primary">✓ Verified</Badge>
                </div>
                <p className="text-xs text-muted-foreground truncate mt-0.5">
                  {post.authorRole}
                </p>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted-foreground shrink-0">
                <Clock className="w-3 h-3" />
                <span>Posted {timeAgo(post.timestamp)}</span>
              </div>
            </div>

            {/* Post content */}
            {/* biome-ignore lint/a11y/useKeyWithClickEvents: double-click intent */}
            <p
              className="text-sm text-foreground mt-2.5 leading-relaxed line-clamp-4 cursor-default select-text"
              onDoubleClick={handleDoubleTapLove}
              title="Double-click to Love"
            >
              {post.text}
            </p>

            {/* Tags */}
            {post.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mt-2.5">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="accent">
                    #{tag}
                  </Badge>
                ))}
              </div>
            )}

            {/* Reaction tally */}
            {reactions && (
              <ReactionTally
                reactions={reactions}
                postId={postId}
                onOpenWhoReacted={() => setShowWhoReacted(true)}
              />
            )}

            {/* Engagement row */}
            <div className="flex items-center gap-3 mt-3 pt-2.5 border-t border-border/30 relative">
              {/* Reaction button with hover bar */}
              <div className="relative">
                {showReactionBar && (
                  <ReactionPillBar
                    postId={postId}
                    onDismiss={() => setShowReactionBar(false)}
                  />
                )}
                <button
                  ref={reactionBtnRef}
                  type="button"
                  data-ocid={`dashboard.feed.reaction_button.${idx + 1}`}
                  onMouseEnter={handleReactionBtnMouseEnter}
                  onMouseLeave={handleReactionBtnMouseLeave}
                  onClick={handleReactionBtnClick}
                  aria-label={
                    currentReaction
                      ? `Current reaction: ${currentReaction}. Click to change`
                      : "React to post"
                  }
                  aria-haspopup="true"
                  aria-expanded={showReactionBar}
                  className={cn(
                    "reaction-badge text-xs select-none transition-all duration-200",
                    currentReaction && "active",
                  )}
                  style={
                    currentReaction && activeRxConfig
                      ? {
                          borderColor: `oklch(var(${activeRxConfig.colorVar}) / 0.5)`,
                          color: `oklch(var(${activeRxConfig.colorVar}))`,
                        }
                      : undefined
                  }
                >
                  <span className="text-sm leading-none">
                    {activeRxConfig ? activeRxConfig.emoji : "👍"}
                  </span>
                  <span>{activeRxConfig ? activeRxConfig.label : "React"}</span>
                </button>
              </div>

              {/* Comment */}
              <button
                type="button"
                data-ocid={`dashboard.feed.comment.${idx + 1}`}
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-primary transition-colors duration-200"
                aria-label="Comment"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>{post.comments.length}</span>
              </button>

              {/* Share */}
              <button
                type="button"
                data-ocid={`dashboard.feed.share_button.${idx + 1}`}
                onClick={() => setShowShare(true)}
                className="flex items-center gap-1.5 text-xs text-muted-foreground hover:text-accent transition-colors duration-200 ml-auto"
                aria-label="Share"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </button>
            </div>
          </div>
        </div>
      </GlassCard>

      {/* Modals */}
      {showShare && (
        <ShareModal postId={postId} onClose={() => setShowShare(false)} />
      )}
      {showWhoReacted && (
        <WhoReactedModal
          postId={postId}
          onClose={() => setShowWhoReacted(false)}
        />
      )}
    </div>
  );
}

// ── Feed skeleton ─────────────────────────────────────────────────────────────

function FeedSkeleton() {
  return (
    <GlassCard className="p-4">
      <div className="flex gap-3">
        <Skeleton className="w-10 h-10 rounded-full shrink-0" />
        <div className="flex-1 space-y-2">
          <Skeleton className="h-3.5 w-36 rounded" />
          <Skeleton className="h-3 w-24 rounded" />
          <Skeleton className="h-16 w-full rounded mt-1" />
          <div className="flex gap-2 mt-1">
            <Skeleton className="h-5 w-16 rounded-full" />
            <Skeleton className="h-5 w-20 rounded-full" />
          </div>
        </div>
      </div>
    </GlassCard>
  );
}

// ── Live session card ─────────────────────────────────────────────────────────

function LiveSessionCard({
  session,
  onClick,
}: { session: LiveSession; onClick: () => void }) {
  const initials = session.hostName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const elapsed = Math.floor((Date.now() - session.startedAt) / 60000);

  return (
    <button
      type="button"
      onClick={onClick}
      data-ocid="dashboard.live.join_button"
      className="shrink-0 w-48 text-left rounded-2xl overflow-hidden border border-white/10 transition-all duration-200 hover:scale-[1.02] hover:border-red-500/30 active:scale-[0.98]"
      style={{
        background: "rgba(255,30,60,0.06)",
        backdropFilter: "blur(12px)",
      }}
    >
      <div
        className="w-full h-24 relative flex items-center justify-center"
        style={{ background: "linear-gradient(135deg, #1a0a12, #0a1628)" }}
      >
        <div
          className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold text-white"
          style={{ background: "linear-gradient(135deg, #FF3B6B, #FF8C00)" }}
        >
          {initials}
        </div>
        <div
          className="absolute top-2 left-2 flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full"
          style={{ background: "rgba(255,30,60,0.9)", color: "#fff" }}
        >
          <Radio className="w-2.5 h-2.5 animate-pulse" />
          LIVE
        </div>
        <div
          className="absolute bottom-2 right-2 flex items-center gap-1 text-[10px] text-white/70 px-1.5 py-0.5 rounded"
          style={{ background: "rgba(0,0,0,0.6)" }}
        >
          <Eye className="w-2.5 h-2.5 text-[#FFD43B]" />
          {session.viewerCount.toLocaleString("en-IN")}
        </div>
      </div>
      <div className="px-3 py-2.5">
        <p className="text-xs font-semibold text-white leading-snug line-clamp-2">
          {session.title}
        </p>
        <p className="text-[10px] text-white/40 mt-1">
          {session.hostName} · {elapsed}m ago
        </p>
      </div>
    </button>
  );
}

// ── Dashboard page (Feed) ──────────────────────────────────────────────────────

export default function Dashboard() {
  const { demoUser } = useDemoAuth();
  const navigate = useNavigate();
  const { data: posts, isLoading: postsLoading } = usePosts();
  const { data: liveSessions } = useLiveSessions();
  const { data: polls } = usePolls();

  if (!demoUser) return null;

  const activeSessions = (liveSessions ?? []).filter(
    (s) => s.status === "live",
  );
  const demoPolls = polls ?? [];

  return (
    <div
      data-ocid="dashboard.page"
      className="px-4 sm:px-6 py-6 max-w-3xl mx-auto space-y-6"
    >
      {/* ── Stories bar ──────────────────────────────────────────────────── */}
      <section
        data-ocid="dashboard.stories.section"
        aria-label="Stories"
        className="overflow-x-auto pb-1 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        <div className="flex gap-4 w-max min-w-full">
          <button
            type="button"
            data-ocid="dashboard.story.add_button"
            className="flex flex-col items-center gap-1.5 shrink-0 group"
            aria-label="Add Story"
          >
            <div className="p-0.5 rounded-full bg-gradient-to-br from-primary to-accent">
              <div className="p-0.5 rounded-full bg-background">
                <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center">
                  <Plus className="w-5 h-5 text-primary" />
                </div>
              </div>
            </div>
            <span className="text-[10px] text-muted-foreground truncate max-w-[52px] group-hover:text-foreground transition-colors duration-200">
              Add Story
            </span>
          </button>

          {DEMO_STORIES.map((story) => (
            <StoryAvatar key={story.name} name={story.name} seen={story.seen} />
          ))}
        </div>
      </section>

      {/* ── Live Streams ──────────────────────────────────────────────────── */}
      {activeSessions.length > 0 && (
        <section data-ocid="dashboard.live.section" aria-label="Live Streams">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <Radio className="w-4 h-4 text-red-400 animate-pulse" />
              <h2 className="font-display text-base font-bold text-foreground">
                Live Now
              </h2>
              <span
                className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                style={{
                  background: "rgba(255,30,60,0.15)",
                  color: "#FF3B6B",
                  border: "1px solid rgba(255,30,60,0.3)",
                }}
              >
                {activeSessions.length}
              </span>
            </div>
          </div>
          <div className="flex gap-3 overflow-x-auto pb-2 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {activeSessions.map((session) => (
              <LiveSessionCard
                key={session.id}
                session={session}
                onClick={() =>
                  navigate({ to: "/live/$id", params: { id: session.id } })
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* ── Quick stats ───────────────────────────────────────────────────── */}
      <section
        data-ocid="dashboard.stats.section"
        className="grid grid-cols-3 gap-3"
        aria-label="Key stats"
      >
        <div
          className="animate-slide-up"
          style={{ animationDelay: "0ms", animationFillMode: "both" }}
        >
          <StatCard
            label="Followers"
            value="2.4K"
            icon={<Users className="w-4 h-4" />}
            change="14% this week"
            positive
          />
        </div>
        <div
          className="animate-slide-up"
          style={{ animationDelay: "60ms", animationFillMode: "both" }}
        >
          <StatCard
            label="Connections"
            value="847"
            icon={<Heart className="w-4 h-4" />}
            change="8 new"
            positive
          />
        </div>
        <div
          className="animate-slide-up"
          style={{ animationDelay: "120ms", animationFillMode: "both" }}
        >
          <StatCard
            label="Earnings"
            value="₹1,24,500"
            icon={<span className="text-sm font-semibold text-primary">₹</span>}
            change="12% this month"
            positive
          />
        </div>
      </section>

      {/* ── Feed ──────────────────────────────────────────────────────────── */}
      <section data-ocid="dashboard.feed.section" aria-label="Your Feed">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-display text-xl font-bold">
            <GradientText>Your Feed</GradientText>
          </h2>
          <Badge variant="primary" className="text-xs">
            {postsLoading
              ? "—"
              : `${(posts?.length ?? 0) + demoPolls.length} items`}
          </Badge>
        </div>

        {postsLoading ? (
          <div className="space-y-4" data-ocid="dashboard.feed.loading_state">
            <FeedSkeleton />
            <FeedSkeleton />
            <FeedSkeleton />
          </div>
        ) : (posts?.length ?? 0) === 0 && demoPolls.length === 0 ? (
          <div data-ocid="dashboard.feed.empty_state">
            <GlassCard className="p-8 text-center">
              <MessageSquare className="w-10 h-10 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-sm text-muted-foreground">
                No posts yet — your feed will populate soon.
              </p>
            </GlassCard>
          </div>
        ) : (
          <div className="space-y-4">
            {(posts ?? []).slice(0, 2).map((post, idx) => (
              <PostCard key={String(post.id)} post={post} idx={idx} />
            ))}
            {demoPolls[0] && <PollCard poll={demoPolls[0]} index={0} />}
            {(posts ?? []).slice(2, 4).map((post, idx) => (
              <PostCard key={String(post.id)} post={post} idx={idx + 2} />
            ))}
            {demoPolls[1] && <PollCard poll={demoPolls[1]} index={1} />}
            {(posts ?? []).slice(4).map((post, idx) => (
              <PostCard key={String(post.id)} post={post} idx={idx + 4} />
            ))}
            {demoPolls[2] && <PollCard poll={demoPolls[2]} index={2} />}
          </div>
        )}
      </section>
    </div>
  );
}

// ── Story avatar ──────────────────────────────────────────────────────────────

function StoryAvatar({ name, seen }: { name: string; seen: boolean }) {
  return (
    <button
      type="button"
      data-ocid="dashboard.story.button"
      className="flex flex-col items-center gap-1.5 shrink-0 group"
      aria-label={`View ${name}'s story`}
    >
      <div
        className={cn(
          "p-0.5 rounded-full",
          seen
            ? "bg-muted"
            : "bg-gradient-to-br from-primary via-accent to-fuchsia-500",
        )}
      >
        <div className="p-0.5 rounded-full bg-background">
          <Avatar name={name} size="md" />
        </div>
      </div>
      <span className="text-[10px] text-muted-foreground truncate max-w-[52px] group-hover:text-foreground transition-colors duration-200">
        {name.split(" ")[0]}
      </span>
    </button>
  );
}
