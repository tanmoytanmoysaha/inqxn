import { GlassCard } from "@/components/GlassCard";
import { GradientText } from "@/components/GradientText";
import { Button } from "@/components/ui/button";
import type { BoardroomSession } from "@/types";
import { useNavigate } from "@tanstack/react-router";
import {
  Calendar,
  ChevronRight,
  Clock,
  Crown,
  Eye,
  Mic,
  Plus,
  Radio,
  Users,
  Video,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { useLiveSessions } from "../hooks/useBackend";
import type { LiveSession } from "../types";

const SESSIONS: BoardroomSession[] = [
  {
    id: "1",
    name: "Q4 Strategy Review",
    host: "Ananya Singh",
    hostAvatar: "AS",
    topic:
      "Reviewing Q3 metrics, setting Q4 OKRs, and aligning cross-functional teams on 2025 roadmap.",
    participants: 8,
    maxParticipants: 12,
    avatarStack: ["AS", "RK", "PM", "VP", "NS", "KS"],
    status: "Live",
    category: "Strategy",
    scheduledAt: null,
    duration: "45 min",
  },
  {
    id: "2",
    name: "Series A Pitch Practice",
    host: "Rohit Sharma",
    hostAvatar: "RS",
    topic:
      "Mock investor Q&A session for upcoming Series A raise. Preparing for objections and financial deep-dive.",
    participants: 5,
    maxParticipants: 8,
    avatarStack: ["RS", "AM", "SP", "VN"],
    status: "Scheduled",
    category: "Fundraising",
    scheduledAt: "Today, 4:00 PM",
    duration: "60 min",
  },
  {
    id: "3",
    name: "Product Roadmap 2025",
    host: "Meera Pillai",
    hostAvatar: "MP",
    topic:
      "Finalizing H1 2025 feature priorities, sprint planning, and design system standardization.",
    participants: 12,
    maxParticipants: 15,
    avatarStack: ["MP", "AK", "SK", "DM", "RJ", "PK"],
    status: "Live",
    category: "Product",
    scheduledAt: null,
    duration: "90 min",
  },
  {
    id: "4",
    name: "Investor Relations Q&A",
    host: "Vikram Iyer",
    hostAvatar: "VI",
    topic:
      "Open Q&A with existing portfolio investors on cap table structure, ESOP pool expansion, and secondary transactions.",
    participants: 20,
    maxParticipants: 30,
    avatarStack: ["VI", "AP", "SK", "BM", "NR", "PS"],
    status: "Scheduled",
    category: "Fundraising",
    scheduledAt: "Tomorrow, 11:00 AM",
    duration: "45 min",
  },
  {
    id: "5",
    name: "Tech Architecture Deep Dive",
    host: "Kiran Desai",
    hostAvatar: "KD",
    topic:
      "Microservices migration from monolith, Kubernetes deployment strategy, and database sharding for 10x scale.",
    participants: 6,
    maxParticipants: 10,
    avatarStack: ["KD", "SM", "AP", "RN", "JK"],
    status: "Live",
    category: "Product",
    scheduledAt: null,
    duration: "120 min",
  },
  {
    id: "6",
    name: "Hiring Plan Workshop",
    host: "Priti Balan",
    hostAvatar: "PB",
    topic:
      "Mapping team gaps, JD standardization, interview loop design, and compensation benchmarking for FY25 hiring.",
    participants: 9,
    maxParticipants: 12,
    avatarStack: ["PB", "DK", "MA", "RV", "SS", "KN"],
    status: "Scheduled",
    category: "Operations",
    scheduledAt: "Thu, 2:00 PM",
    duration: "75 min",
  },
];

const CATEGORY_COLORS: Record<string, string> = {
  Strategy: "bg-violet-500/20 text-violet-300 border-violet-500/30",
  Fundraising: "bg-amber-500/20 text-amber-300 border-amber-500/30",
  Product: "bg-teal-500/20 text-teal-300 border-teal-500/30",
  Operations: "bg-blue-500/20 text-blue-300 border-blue-500/30",
};

const FILTER_TABS = ["All", "Live", "Scheduled"] as const;
type FilterTab = (typeof FILTER_TABS)[number];

function LiveStreamCard({
  session,
  onJoin,
}: { session: LiveSession; onJoin: () => void }) {
  const initials = session.hostName
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  const elapsed = Math.floor((Date.now() - session.startedAt) / 60000);
  return (
    <GlassCard className="p-4 flex gap-3 items-center">
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center text-sm font-bold text-white shrink-0"
        style={{ background: "linear-gradient(135deg, #FF3B6B, #FF8C00)" }}
      >
        {initials}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span
            className="text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1"
            style={{
              background: "rgba(255,30,60,0.15)",
              color: "#FF3B6B",
              border: "1px solid rgba(255,30,60,0.3)",
            }}
          >
            <Radio className="w-2.5 h-2.5 animate-pulse" />
            LIVE
          </span>
          <span className="text-[10px] text-muted-foreground">{elapsed}m</span>
        </div>
        <p className="text-sm font-semibold text-foreground truncate">
          {session.title}
        </p>
        <div className="flex items-center gap-1 text-[10px] text-muted-foreground mt-0.5">
          <Eye className="w-2.5 h-2.5 text-[#FFD43B]" />
          <span>{session.viewerCount.toLocaleString("en-IN")} watching</span>
        </div>
      </div>
      <Button
        type="button"
        size="sm"
        onClick={onJoin}
        data-ocid="boardroom.live_session.join_button"
        className="shrink-0 h-8 px-3 text-xs font-semibold rounded-full border-0 text-white"
        style={{ background: "linear-gradient(90deg, #FF3B6B, #FF8C00)" }}
      >
        Join
      </Button>
    </GlassCard>
  );
}

function AvatarStack({ avatars }: { avatars: string[] }) {
  const shown = avatars.slice(0, 4);
  const rest = avatars.length - shown.length;
  const keyed = shown.map((av, pos) => ({ av, uid: `${av}_${pos}` }));
  return (
    <div className="flex items-center -space-x-2">
      {keyed.map(({ av, uid }) => (
        <div
          key={uid}
          className="w-6 h-6 rounded-full bg-gradient-to-br from-primary to-blue-500 border-2 border-card flex items-center justify-center text-[9px] font-bold text-white"
        >
          {av.slice(0, 2)}
        </div>
      ))}
      {rest > 0 && (
        <div className="w-6 h-6 rounded-full bg-white/10 border-2 border-card flex items-center justify-center text-[9px] font-semibold text-muted-foreground">
          +{rest}
        </div>
      )}
    </div>
  );
}

function SessionCard({
  session,
  index,
}: { session: BoardroomSession; index: number }) {
  const isLive = session.status === "Live";
  return (
    <div data-ocid={`boardroom.item.${index + 1}`}>
      <GlassCard hover className="p-5 flex flex-col gap-4">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              {isLive ? (
                <span
                  className="flex items-center gap-1 text-xs font-bold px-2 py-0.5 rounded-full border"
                  style={{
                    background: "rgba(255,212,59,0.15)",
                    borderColor: "rgba(255,165,0,0.4)",
                    color: "#FFD43B",
                  }}
                >
                  <Radio className="w-3 h-3 animate-pulse" />
                  LIVE
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border bg-muted/40 text-muted-foreground border-white/10">
                  <Clock className="w-3 h-3" />
                  {session.scheduledAt}
                </span>
              )}
              <span
                className={`text-xs px-2 py-0.5 rounded-full border font-medium ${CATEGORY_COLORS[session.category] ?? ""}`}
              >
                {session.category}
              </span>
            </div>
            <h3 className="font-display font-bold text-foreground text-base mt-2">
              {session.name}
            </h3>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <Video className="w-4 h-4 text-muted-foreground" />
            <Mic className="w-4 h-4 text-muted-foreground" />
          </div>
        </div>

        {/* Topic */}
        <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
          {session.topic}
        </p>

        {/* Participants */}
        <div className="flex items-center gap-3">
          <AvatarStack avatars={session.avatarStack} />
          <span className="text-xs text-muted-foreground">
            <span className="text-foreground font-semibold">
              {session.participants}
            </span>
            /{session.maxParticipants} joined
          </span>
          <span className="ml-auto text-xs text-muted-foreground flex items-center gap-1">
            <Clock className="w-3 h-3" /> {session.duration}
          </span>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between pt-1 border-t border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-accent to-amber-600 flex items-center justify-center text-xs font-bold text-black">
              {session.hostAvatar}
            </div>
            <div className="flex flex-col">
              <span className="text-xs font-medium text-foreground leading-none">
                {session.host}
              </span>
              <span className="text-[10px] text-muted-foreground flex items-center gap-0.5 mt-0.5">
                <Crown className="w-2.5 h-2.5" /> Host
              </span>
            </div>
          </div>
          <Button
            type="button"
            size="sm"
            data-ocid={
              isLive
                ? `boardroom.join_button.${index + 1}`
                : `boardroom.rsvp_button.${index + 1}`
            }
            className="text-xs h-8 px-4 font-semibold rounded-full border-0 text-white"
            style={{ background: "linear-gradient(90deg, #00C9A7, #0099FF)" }}
          >
            {isLive ? "Join Now" : "RSVP"}{" "}
            <ChevronRight className="w-3 h-3 ml-0.5" />
          </Button>
        </div>
      </GlassCard>
    </div>
  );
}

export default function Boardroom() {
  const navigate = useNavigate();
  const [activeFilter, setActiveFilter] = useState<FilterTab>("All");
  const { data: liveSessions } = useLiveSessions();

  const filtered =
    activeFilter === "All"
      ? SESSIONS
      : SESSIONS.filter((s) => s.status === activeFilter);

  const liveCount = SESSIONS.filter((s) => s.status === "Live").length;
  const scheduledCount = SESSIONS.filter(
    (s) => s.status === "Scheduled",
  ).length;

  const activeLiveSessions = (liveSessions ?? []).filter(
    (s) => s.status === "live",
  );

  return (
    <div className="min-h-screen pb-12">
      {/* Hero */}
      <div className="hero-gradient px-4 pt-10 pb-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-card text-xs text-muted-foreground mb-4">
            <Radio className="w-3 h-3 text-amber-400 animate-pulse" />
            {liveCount} rooms live now
          </div>
          <h1 className="font-display font-black text-3xl md:text-5xl leading-tight">
            <GradientText>Where Decisions</GradientText>
            <br />
            <span className="text-foreground">Are Made</span>
          </h1>
          <p className="text-muted-foreground mt-3 text-sm md:text-base max-w-lg mx-auto">
            Join virtual boardrooms for strategy, fundraising, and product
            deep-dives with India's top founders.
          </p>

          {/* Go Live button */}
          <div className="mt-6">
            <Button
              type="button"
              data-ocid="boardroom.go_live_button"
              onClick={() =>
                navigate({
                  to: "/live/$id",
                  params: { id: `demo_${Date.now()}` },
                })
              }
              className="h-11 px-8 font-bold text-sm rounded-full border-0 text-white"
              style={{
                background: "linear-gradient(135deg, #FF3B6B, #FF8C00)",
                boxShadow: "0 4px 24px rgba(255,59,107,0.4)",
              }}
            >
              <Radio className="w-4 h-4 mr-2 animate-pulse" />
              Go Live Now
            </Button>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 flex items-center justify-center gap-8 md:gap-14 flex-wrap"
          data-ocid="boardroom.stats_bar"
        >
          {[
            {
              value: `${liveCount}`,
              label: "Live Now",
              gold: true,
              icon: <Radio className="w-4 h-4 animate-pulse" />,
            },
            {
              value: `${scheduledCount}`,
              label: "Scheduled",
              gold: false,
              icon: <Calendar className="w-4 h-4" />,
            },
            {
              value: "35",
              label: "Participants",
              gold: false,
              icon: <Users className="w-4 h-4" />,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center gap-0.5"
            >
              <div className="flex items-center gap-1">
                <span className={stat.gold ? "text-amber-400" : "text-primary"}>
                  {stat.icon}
                </span>
                <span
                  className={`font-display font-black text-xl ${stat.gold ? "text-amber-400" : "text-foreground"}`}
                >
                  {stat.value}
                </span>
              </div>
              <span className="text-xs text-muted-foreground">
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Active Live Sessions from backend */}
      {activeLiveSessions.length > 0 && (
        <div className="px-4 pt-5">
          <div className="max-w-6xl mx-auto">
            <div className="flex items-center gap-2 mb-3">
              <Radio className="w-3.5 h-3.5 text-red-400 animate-pulse" />
              <h2 className="text-sm font-bold text-foreground">
                Active Broadcasts
              </h2>
              <span
                className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                style={{
                  background: "rgba(255,30,60,0.15)",
                  color: "#FF3B6B",
                  border: "1px solid rgba(255,30,60,0.3)",
                }}
              >
                {activeLiveSessions.length}
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
              {activeLiveSessions.map((session) => (
                <LiveStreamCard
                  key={session.id}
                  session={session}
                  onJoin={() =>
                    navigate({ to: "/live/$id", params: { id: session.id } })
                  }
                />
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Toolbar */}
      <div className="sticky top-0 z-10 glass-card border-b border-white/10 px-4 py-3 flex items-center gap-3 overflow-x-auto scrollbar-hide mt-4">
        <div className="flex gap-2 flex-1">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab}
              type="button"
              data-ocid={`boardroom.filter.${tab.toLowerCase()}`}
              onClick={() => setActiveFilter(tab)}
              className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-smooth flex items-center gap-1.5 ${
                activeFilter === tab
                  ? "text-white border-0"
                  : "bg-white/5 text-muted-foreground hover:bg-white/10 hover:text-foreground border border-white/10"
              }`}
              style={
                activeFilter === tab
                  ? { background: "linear-gradient(90deg, #00C9A7, #0099FF)" }
                  : {}
              }
            >
              {tab === "Live" && <Radio className="w-3 h-3" />}
              {tab === "Scheduled" && <Calendar className="w-3 h-3" />}
              {tab}
            </button>
          ))}
        </div>
        <Button
          type="button"
          data-ocid="boardroom.create_room_button"
          size="sm"
          className="shrink-0 h-8 px-3 font-semibold text-xs rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 transition-smooth"
        >
          <Plus className="w-3 h-3 mr-1" /> Create Room
        </Button>
      </div>

      {/* Session Grid */}
      <div className="px-4 pt-6">
        <div className="max-w-6xl mx-auto">
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm text-muted-foreground">
              <span className="text-foreground font-semibold">
                {filtered.length}
              </span>{" "}
              rooms
              {activeFilter !== "All" && ` · ${activeFilter}`}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
            {filtered.map((session, i) => (
              <motion.div
                key={session.id}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
              >
                <SessionCard session={session} index={i} />
              </motion.div>
            ))}
          </div>

          {filtered.length === 0 && (
            <div
              data-ocid="boardroom.empty_state"
              className="text-center py-20"
            >
              <Users className="w-12 h-12 text-muted-foreground mx-auto mb-3 opacity-40" />
              <p className="text-muted-foreground">
                No rooms in this category right now.
              </p>
              <Button
                type="button"
                data-ocid="boardroom.empty_create_button"
                className="mt-4 rounded-full text-sm font-semibold border-0 text-white"
                style={{
                  background: "linear-gradient(90deg, #00C9A7, #0099FF)",
                }}
              >
                <Plus className="w-4 h-4 mr-1" /> Create a Room
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
