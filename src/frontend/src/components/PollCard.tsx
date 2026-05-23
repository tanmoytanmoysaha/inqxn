import { cn } from "@/lib/utils";
import { BarChart2, CheckCircle2, Clock, Lock, Users } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import type { Poll } from "../types";
import { GlassCard } from "./GlassCard";

interface PollCardProps {
  poll: Poll;
  onVote?: (pollId: string, optionId: string) => void;
  className?: string;
  /** sequential index for data-ocid markers */
  index?: number;
}

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function formatCount(n: number): string {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export function PollCard({
  poll,
  onVote,
  className,
  index = 0,
}: PollCardProps) {
  const storageKey = `inqxn_poll_vote_${poll.id}`;
  const [votedOptionId, setVotedOptionId] = useState<string | null>(null);

  useEffect(() => {
    try {
      if (typeof window !== "undefined") {
        const stored = localStorage.getItem(storageKey);
        if (stored) {
          setVotedOptionId(stored);
        }
      }
    } catch (e) {
      console.error(e);
    }
  }, [storageKey]);
  const [localVotes, setLocalVotes] = useState<Record<string, number>>(() =>
    Object.fromEntries(poll.options.map((o) => [o.id, o.votes])),
  );
  const [localTotal, setLocalTotal] = useState(poll.totalVotes);

  // Sync if poll data updates from server
  useEffect(() => {
    setLocalVotes(Object.fromEntries(poll.options.map((o) => [o.id, o.votes])));
    setLocalTotal(poll.totalVotes);
  }, [poll]);

  const hasVoted = !!votedOptionId || poll.isClosed;
  const maxVotes = Math.max(...Object.values(localVotes), 1);
  void maxVotes; // used for relative sizing reference

  function handleVote(optionId: string) {
    if (hasVoted) return;
    try {
      localStorage.setItem(storageKey, optionId);
    } catch {
      // ignore
    }
    setVotedOptionId(optionId);
    setLocalVotes((prev) => ({
      ...prev,
      [optionId]: (prev[optionId] ?? 0) + 1,
    }));
    setLocalTotal((t) => t + 1);
    onVote?.(poll.id, optionId);
    toast.success("Vote recorded!", {
      description: "Your response has been submitted.",
    });
  }

  const winnerOptionId = poll.isClosed
    ? poll.options.reduce((a, b) =>
        localVotes[a.id] >= localVotes[b.id] ? a : b,
      ).id
    : null;

  return (
    <GlassCard
      className={cn("p-4", className)}
      data-ocid={`feed.poll.item.${index + 1}`}
    >
      {/* Header */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
            style={{ background: "linear-gradient(135deg, #00C9A7, #0099FF)" }}
          >
            <BarChart2 className="w-4 h-4 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-semibold text-white/80">
                {poll.createdBy}
              </span>
              <span
                className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                style={{
                  background: poll.isClosed
                    ? "rgba(100,100,120,0.3)"
                    : "rgba(0,201,167,0.15)",
                  color: poll.isClosed ? "#888" : "#00C9A7",
                  border: `1px solid ${poll.isClosed ? "rgba(100,100,120,0.3)" : "rgba(0,201,167,0.3)"}`,
                }}
              >
                {poll.isClosed ? "CLOSED" : "POLL"}
              </span>
            </div>
            <div className="flex items-center gap-1 text-[10px] text-white/40 mt-0.5">
              <Clock className="w-2.5 h-2.5" />
              <span>{timeAgo(poll.createdAt)}</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1 text-xs text-white/40 shrink-0">
          <Users className="w-3 h-3" />
          <span>{formatCount(localTotal)} votes</span>
        </div>
      </div>

      {/* Question */}
      <p className="text-sm font-semibold text-white leading-snug mb-3">
        {poll.question}
      </p>

      {/* Options */}
      <div className="space-y-2" aria-label="Poll options">
        {poll.options.map((option, oi) => {
          const votes = localVotes[option.id] ?? option.votes;
          const pct =
            localTotal > 0 ? Math.round((votes / localTotal) * 100) : 0;
          const isVoted = votedOptionId === option.id;
          const isWinner = winnerOptionId === option.id;
          const showResults = hasVoted;

          return (
            <button
              key={option.id}
              type="button"
              onClick={() => handleVote(option.id)}
              disabled={hasVoted}
              data-ocid={`feed.poll.option.${index + 1}.${oi + 1}`}
              aria-label={`Vote for: ${option.text}`}
              className={cn(
                "relative w-full text-left rounded-xl overflow-hidden transition-all duration-200",
                !hasVoted &&
                  "hover:scale-[1.01] active:scale-[0.99] cursor-pointer",
                hasVoted && "cursor-default",
              )}
              style={{
                background: isVoted
                  ? "rgba(0,201,167,0.12)"
                  : isWinner
                    ? "rgba(255,212,59,0.08)"
                    : "rgba(255,255,255,0.04)",
                border: isVoted
                  ? "1px solid rgba(0,201,167,0.4)"
                  : isWinner
                    ? "1px solid rgba(255,212,59,0.3)"
                    : "1px solid rgba(255,255,255,0.08)",
              }}
            >
              {/* Fill bar */}
              {showResults && (
                <div
                  className="absolute inset-y-0 left-0 rounded-xl transition-all duration-700 ease-out"
                  style={{
                    width: `${pct}%`,
                    background: isVoted
                      ? "linear-gradient(90deg, rgba(0,201,167,0.25), rgba(0,153,255,0.15))"
                      : isWinner
                        ? "rgba(255,212,59,0.12)"
                        : "rgba(255,255,255,0.04)",
                    maxWidth: "100%",
                  }}
                />
              )}
              <div className="relative flex items-center justify-between px-3 py-2.5 gap-3">
                <div className="flex items-center gap-2 min-w-0">
                  {/* Vote indicator */}
                  <div
                    className={cn(
                      "w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center",
                      isVoted
                        ? "border-[#00C9A7]"
                        : isWinner
                          ? "border-[#FFD43B]"
                          : "border-white/20",
                    )}
                  >
                    {isVoted && (
                      <CheckCircle2 className="w-3 h-3 text-[#00C9A7]" />
                    )}
                    {isWinner && !isVoted && (
                      <Lock className="w-2.5 h-2.5 text-[#FFD43B]" />
                    )}
                  </div>
                  <span
                    className={cn(
                      "text-xs font-medium leading-snug truncate",
                      isVoted
                        ? "text-[#00C9A7]"
                        : isWinner
                          ? "text-[#FFD43B]"
                          : "text-white/80",
                    )}
                  >
                    {option.text}
                  </span>
                </div>
                {showResults && (
                  <div className="flex items-center gap-2 shrink-0">
                    <span
                      className={cn(
                        "text-xs font-bold tabular-nums",
                        isVoted
                          ? "text-[#00C9A7]"
                          : isWinner
                            ? "text-[#FFD43B]"
                            : "text-white/50",
                      )}
                    >
                      {pct}%
                    </span>
                    <span className="text-[10px] text-white/30 hidden sm:inline">
                      {formatCount(votes)}
                    </span>
                  </div>
                )}
              </div>
            </button>
          );
        })}
      </div>

      {/* Footer */}
      {!hasVoted && (
        <p className="text-[10px] text-white/30 mt-2.5 text-center">
          Tap an option to vote · Results revealed after voting
        </p>
      )}
      {hasVoted && !poll.isClosed && (
        <p className="text-[10px] text-[#00C9A7]/60 mt-2.5 text-center">
          ✓ Your vote has been counted
        </p>
      )}
    </GlassCard>
  );
}
