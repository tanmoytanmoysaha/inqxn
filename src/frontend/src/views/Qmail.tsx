import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { useNavigate } from "@tanstack/react-router";
import {
  ArrowLeft,
  Clock,
  Crown,
  Lock,
  MailSearch,
  MoreHorizontal,
  Phone,
  Search,
  Send,
  Sparkles,
  Star,
  Video,
  X,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Avatar } from "../components/Avatar";
import { GradientText } from "../components/GradientText";
import { useDemoAuth } from "../contexts/DemoAuthContext";

// ── Demo data ─────────────────────────────────────────────────────────────────

const DEMO_USERS = [
  {
    id: "u1",
    name: "Priya Kapoor",
    role: "Angel Investor · Mumbai",
    company: "Kalaari Capital",
    avatar: "PK",
  },
  {
    id: "u2",
    name: "Rohit Sharma",
    role: "Head of Talent · Bangalore",
    company: "Swiggy",
    avatar: "RS",
  },
  {
    id: "u3",
    name: "Anika Verma",
    role: "Co-founder & CEO",
    company: "HealthStack India",
    avatar: "AV",
  },
  {
    id: "u4",
    name: "Vikram Nair",
    role: "Partner · Venture Capital",
    company: "Sequoia India",
    avatar: "VN",
  },
  {
    id: "u5",
    name: "Deepika Rao",
    role: "Product Manager",
    company: "PhonePe",
    avatar: "DR",
  },
];

interface QmailMessage {
  id: string;
  text: string;
  isOwn: boolean;
  senderName: string;
  timestamp: number;
}

interface QmailThread {
  id: string;
  sender: (typeof DEMO_USERS)[0];
  subject: string;
  preview: string;
  messages: QmailMessage[];
  unread: boolean;
  timestamp: number;
}

const DEMO_QMAILS: QmailThread[] = [
  {
    id: "q1",
    sender: DEMO_USERS[0],
    subject: "Investment opportunity in your startup — let's connect",
    preview:
      "Hi Arjun, I've been following your journey on INQXN and I'm impressed by the traction you've built...",
    unread: true,
    timestamp: Date.now() - 1000 * 60 * 15,
    messages: [
      {
        id: "m1",
        text: "Hi Arjun, I've been following your journey on INQXN and I'm impressed by the traction you've built in the B2B SaaS space. We at Kalaari Capital are actively looking for Series A deals in this segment — would love to have a 30-minute exploratory call.",
        isOwn: false,
        senderName: "Priya Kapoor",
        timestamp: Date.now() - 1000 * 60 * 15,
      },
      {
        id: "m2",
        text: "Our current fund is focused on Indian B2B SaaS, fintech, and healthtech. Your profile stands out because of your deep domain expertise and the revenue metrics I saw on your Exchange listing.",
        isOwn: false,
        senderName: "Priya Kapoor",
        timestamp: Date.now() - 1000 * 60 * 12,
      },
    ],
  },
  {
    id: "q2",
    sender: DEMO_USERS[1],
    subject: "We're hiring — CTO role at Swiggy, compensation ₹60L+",
    preview:
      "Hello Arjun, your profile came up as a strong match for our CTO search. We're building...",
    unread: true,
    timestamp: Date.now() - 1000 * 60 * 60 * 3,
    messages: [
      {
        id: "m3",
        text: "Hello Arjun, your profile came up as a strong match for our CTO search. We're building the next generation of hyperlocal commerce and need a technical co-pilot who can scale engineering from 80 to 300+.",
        isOwn: false,
        senderName: "Rohit Sharma",
        timestamp: Date.now() - 1000 * 60 * 60 * 3,
      },
      {
        id: "m4",
        text: "Compensation: ₹60–90L + ESOP. Location: Bangalore (hybrid). Would this be worth a conversation?",
        isOwn: false,
        senderName: "Rohit Sharma",
        timestamp: Date.now() - 1000 * 60 * 60 * 2.8,
      },
    ],
  },
  {
    id: "q3",
    sender: DEMO_USERS[2],
    subject:
      "Partnership proposal — integrating your platform with HealthStack",
    preview:
      "Hi, I'm building HealthStack India — a B2B healthcare data platform. I believe a partnership...",
    unread: false,
    timestamp: Date.now() - 1000 * 60 * 60 * 24,
    messages: [
      {
        id: "m5",
        text: "Hi, I'm building HealthStack India — a B2B healthcare data platform serving 200+ hospital networks. I believe a partnership with INQXN could unlock distribution across 50K+ healthcare professionals on your network.",
        isOwn: false,
        senderName: "Anika Verma",
        timestamp: Date.now() - 1000 * 60 * 60 * 24,
      },
      {
        id: "m6",
        text: "We've been live for 14 months, ₹1.2Cr ARR, growing 18% MoM. Happy to share our deck. Would love 20 minutes on a call.",
        isOwn: false,
        senderName: "Anika Verma",
        timestamp: Date.now() - 1000 * 60 * 60 * 23.5,
      },
      {
        id: "m7",
        text: "Thanks Anika! I've reviewed your Exchange listing — the traction numbers look great. Let's schedule a call for early next week. I'll send over some calendar slots.",
        isOwn: true,
        senderName: "Arjun Mehta",
        timestamp: Date.now() - 1000 * 60 * 60 * 20,
      },
    ],
  },
];

const PLAN_CREDITS: Record<string, number | "Unlimited" | "Locked"> = {
  plus: "Locked",
  pro: 50,
  premium: 200,
  prime: "Unlimited",
};

const CURRENT_PLAN = "pro";
const USED_CREDITS = 3;

// ── Helpers ───────────────────────────────────────────────────────────────────

function timeAgo(ts: number): string {
  const diff = Date.now() - ts;
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return "now";
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs / 24)}d`;
}

// ── Q-envelope icon ───────────────────────────────────────────────────────────

function QmailIcon({
  size = 20,
  className = "",
}: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <rect
        x="2"
        y="4"
        width="20"
        height="16"
        rx="3"
        fill="url(#qgrad)"
        opacity="0.18"
      />
      <rect
        x="2"
        y="4"
        width="20"
        height="16"
        rx="3"
        stroke="url(#qgrad)"
        strokeWidth="1.5"
        fill="none"
      />
      <polyline
        points="2,6 12,13 22,6"
        stroke="url(#qgrad)"
        strokeWidth="1.5"
        fill="none"
        strokeLinecap="round"
      />
      <text
        x="14.5"
        y="19.5"
        fontSize="8"
        fontWeight="900"
        fontFamily="monospace"
        fill="url(#qgrad)"
      >
        Q
      </text>
      <defs>
        <linearGradient id="qgrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#00C9A7" />
          <stop offset="100%" stopColor="#FFD43B" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// ── Credit badge ──────────────────────────────────────────────────────────────

function CreditBadge({ compact = false }: { compact?: boolean }) {
  const credits = PLAN_CREDITS[CURRENT_PLAN];
  if (credits === "Locked") return null;
  const remaining =
    credits === "Unlimited" ? "Unlimited" : (credits as number) - USED_CREDITS;
  const label =
    remaining === "Unlimited"
      ? "Unlimited Qmails"
      : `${remaining} Qmails remaining this month`;

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-semibold",
        compact ? "text-[10px] px-2 py-0.5" : "text-xs px-3 py-1",
      )}
      style={{
        background:
          "linear-gradient(135deg, rgba(0,201,167,0.12), rgba(255,212,59,0.10))",
        border: "1px solid rgba(0,201,167,0.3)",
        color: "#00C9A7",
      }}
    >
      <Sparkles className={compact ? "w-2.5 h-2.5" : "w-3 h-3"} />
      {label}
    </div>
  );
}

// ── Compose Modal ─────────────────────────────────────────────────────────────

interface ComposeModalProps {
  prefillUser?: (typeof DEMO_USERS)[0] | null;
  onClose: () => void;
  onSend: (thread: QmailThread) => void;
}

function ComposeModal({ prefillUser, onClose, onSend }: ComposeModalProps) {
  const navigate = useNavigate();
  const credits = PLAN_CREDITS[CURRENT_PLAN];
  const isLocked = credits === "Locked";
  const [search, setSearch] = useState(prefillUser?.name ?? "");
  const [selectedUser, setSelectedUser] = useState<
    (typeof DEMO_USERS)[0] | null
  >(prefillUser ?? null);
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [showDropdown, setShowDropdown] = useState(!prefillUser);

  const filteredUsers = DEMO_USERS.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.role.toLowerCase().includes(search.toLowerCase()) ||
      u.company.toLowerCase().includes(search.toLowerCase()),
  );

  function handleSelectUser(u: (typeof DEMO_USERS)[0]) {
    setSelectedUser(u);
    setSearch(u.name);
    setShowDropdown(false);
  }

  function handleSend() {
    if (!selectedUser || !subject.trim() || !body.trim()) return;
    const newThread: QmailThread = {
      id: `q-new-${Date.now()}`,
      sender: selectedUser,
      subject: subject.trim(),
      preview: body.trim().slice(0, 80),
      unread: false,
      timestamp: Date.now(),
      messages: [
        {
          id: `m-new-${Date.now()}`,
          text: body.trim(),
          isOwn: true,
          senderName: "Arjun Mehta",
          timestamp: Date.now(),
        },
      ],
    };
    onSend(newThread);
    onClose();
  }

  return (
    <dialog
      open
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-transparent border-0 m-0 max-w-none max-h-none w-full h-full"
      aria-label="Compose Qmail"
      data-ocid="qmail.compose.dialog"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        onKeyDown={(e) => e.key === "Escape" && onClose()}
        role="button"
        tabIndex={-1}
        aria-label="Close compose dialog"
      />

      <div
        className="relative w-full max-w-lg rounded-2xl glass-card overflow-hidden"
        style={{
          border: "1px solid rgba(0,201,167,0.25)",
          boxShadow:
            "0 24px 80px rgba(0,0,0,0.4), 0 0 60px rgba(0,201,167,0.1)",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between px-5 py-4"
          style={{
            background:
              "linear-gradient(135deg, rgba(0,201,167,0.15), rgba(255,212,59,0.08))",
            borderBottom: "1px solid rgba(0,201,167,0.15)",
          }}
        >
          <div className="flex items-center gap-2.5">
            <QmailIcon size={22} />
            <span className="font-display font-bold text-base text-foreground">
              Compose Qmail
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            data-ocid="qmail.compose.close_button"
            className="p-1.5 rounded-lg text-muted-foreground hover:text-foreground hover:bg-white/10 transition-smooth"
            aria-label="Close compose"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {isLocked ? (
          /* Locked state for Plus plan */
          <div className="px-6 py-10 text-center space-y-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center mx-auto"
              style={{
                background: "rgba(255,212,59,0.12)",
                border: "1px solid rgba(255,212,59,0.25)",
              }}
            >
              <Lock className="w-6 h-6" style={{ color: "#FFD43B" }} />
            </div>
            <h3 className="font-display font-bold text-lg text-foreground">
              Qmail requires Pro or above
            </h3>
            <p className="text-sm text-muted-foreground max-w-xs mx-auto">
              Message anyone on INQXN — no connection needed. Upgrade your plan
              to unlock Qmail credits.
            </p>
            <div className="grid grid-cols-3 gap-2 my-2">
              {[
                { plan: "Pro", credits: "50/mo", color: "#00C9A7" },
                { plan: "Premium", credits: "200/mo", color: "#A855F7" },
                { plan: "Prime", credits: "Unlimited", color: "#FFD43B" },
              ].map((p) => (
                <div
                  key={p.plan}
                  className="rounded-xl p-3 text-center glass-card"
                  style={{ border: `1px solid ${p.color}33` }}
                >
                  <p className="text-xs font-bold" style={{ color: p.color }}>
                    {p.plan}
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    {p.credits}
                  </p>
                </div>
              ))}
            </div>
            <Button
              onClick={() => {
                onClose();
                navigate({ to: "/pricing" });
              }}
              data-ocid="qmail.compose.upgrade_button"
              className="w-full font-bold text-white border-0"
              style={{
                background: "linear-gradient(135deg, #00C9A7, #0099FF)",
              }}
            >
              <Crown className="w-4 h-4 mr-2" />
              Upgrade Plan
            </Button>
          </div>
        ) : (
          <div className="px-5 py-4 space-y-4">
            {/* Credit indicator */}
            <div className="flex items-center justify-between">
              <CreditBadge />
              <span className="text-xs text-muted-foreground">
                1 credit per Qmail
              </span>
            </div>

            {/* To field */}
            <div className="space-y-1.5">
              <label
                htmlFor="qmail-recipient"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
              >
                To
              </label>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-muted-foreground pointer-events-none" />
                <Input
                  id="qmail-recipient"
                  value={search}
                  onChange={(e) => {
                    setSearch(e.target.value);
                    setShowDropdown(true);
                    setSelectedUser(null);
                  }}
                  onFocus={() => setShowDropdown(true)}
                  placeholder="Search anyone by name, role, or company..."
                  data-ocid="qmail.compose.recipient_input"
                  className="pl-9 bg-muted/20 border-border/40"
                />
                {showDropdown && search.length > 0 && (
                  <div
                    className="absolute top-full left-0 right-0 mt-1 rounded-xl glass-card z-10 overflow-hidden"
                    style={{ border: "1px solid rgba(0,201,167,0.2)" }}
                  >
                    {filteredUsers.length === 0 ? (
                      <p className="px-4 py-3 text-xs text-muted-foreground">
                        No users found
                      </p>
                    ) : (
                      filteredUsers.slice(0, 5).map((u) => (
                        <button
                          key={u.id}
                          type="button"
                          onClick={() => handleSelectUser(u)}
                          data-ocid={`qmail.compose.user_suggestion.${u.id}`}
                          className="w-full flex items-center gap-3 px-4 py-2.5 text-left hover:bg-white/[0.06] transition-smooth"
                        >
                          <Avatar name={u.name} size="xs" />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-foreground truncate">
                              {u.name}
                            </p>
                            <p className="text-[10px] text-muted-foreground truncate">
                              {u.role}
                            </p>
                          </div>
                        </button>
                      ))
                    )}
                  </div>
                )}
              </div>
              {selectedUser && (
                <div
                  className="flex items-center gap-2 px-3 py-1.5 rounded-lg"
                  style={{
                    background: "rgba(0,201,167,0.1)",
                    border: "1px solid rgba(0,201,167,0.2)",
                  }}
                >
                  <Avatar name={selectedUser.name} size="xs" />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold text-foreground">
                      {selectedUser.name}
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      {selectedUser.company}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedUser(null);
                      setSearch("");
                      setShowDropdown(true);
                    }}
                    className="text-muted-foreground hover:text-foreground transition-smooth"
                    aria-label="Remove recipient"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>

            {/* Subject */}
            <div className="space-y-1.5">
              <label
                htmlFor="qmail-subject"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
              >
                Subject
              </label>
              <Input
                id="qmail-subject"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="e.g. Partnership opportunity — quick question"
                data-ocid="qmail.compose.subject_input"
                className="bg-muted/20 border-border/40"
                maxLength={120}
              />
            </div>

            {/* Message */}
            <div className="space-y-1.5">
              <label
                htmlFor="qmail-body"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wide"
              >
                Message
              </label>
              <Textarea
                id="qmail-body"
                value={body}
                onChange={(e) => setBody(e.target.value)}
                placeholder="Write a compelling, professional message..."
                data-ocid="qmail.compose.message_textarea"
                className="bg-muted/20 border-border/40 min-h-[120px] resize-none"
                maxLength={2000}
              />
              <p className="text-[10px] text-muted-foreground text-right">
                {body.length}/2000
              </p>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 pt-1">
              <Button
                variant="outline"
                onClick={onClose}
                data-ocid="qmail.compose.cancel_button"
                className="flex-1 border-border/40 text-muted-foreground hover:text-foreground"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSend}
                disabled={!selectedUser || !subject.trim() || !body.trim()}
                data-ocid="qmail.compose.submit_button"
                className="flex-1 font-bold text-white border-0 disabled:opacity-50"
                style={{
                  background: "linear-gradient(135deg, #00C9A7, #FFD43B)",
                }}
              >
                <Send className="w-3.5 h-3.5 mr-1.5" />
                Send Qmail
              </Button>
            </div>
          </div>
        )}
      </div>
    </dialog>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────────────

export default function Qmail() {
  const { demoUser } = useDemoAuth();
  const [threads, setThreads] = useState<QmailThread[]>(DEMO_QMAILS);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [mobileShowThread, setMobileShowThread] = useState(false);
  const [search, setSearch] = useState("");
  const [replyText, setReplyText] = useState("");
  const [composeOpen, setComposeOpen] = useState(false);
  const [prefillUser, setPrefillUser] = useState<(typeof DEMO_USERS)[0] | null>(
    null,
  );
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const selected = selectedId ? threads.find((t) => t.id === selectedId) : null;
  const unreadCount = threads.filter((t) => t.unread).length;
  const credits = PLAN_CREDITS[CURRENT_PLAN];
  const isLocked = credits === "Locked";

  const filtered = threads.filter(
    (t) =>
      t.sender.name.toLowerCase().includes(search.toLowerCase()) ||
      t.subject.toLowerCase().includes(search.toLowerCase()),
  );

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  });

  function handleSelectThread(id: string) {
    setSelectedId(id);
    setMobileShowThread(true);
    setThreads((prev) =>
      prev.map((t) => (t.id === id ? { ...t, unread: false } : t)),
    );
  }

  function handleSendReply() {
    const trimmed = replyText.trim();
    if (!trimmed || !selectedId) return;
    const newMsg: QmailMessage = {
      id: `m-reply-${Date.now()}`,
      text: trimmed,
      isOwn: true,
      senderName: demoUser?.name ?? "Arjun Mehta",
      timestamp: Date.now(),
    };
    setThreads((prev) =>
      prev.map((t) =>
        t.id === selectedId
          ? { ...t, messages: [...t.messages, newMsg], timestamp: Date.now() }
          : t,
      ),
    );
    setReplyText("");
  }

  function handleNewThread(thread: QmailThread) {
    setThreads((prev) => [thread, ...prev]);
    setSelectedId(thread.id);
    setMobileShowThread(true);
  }

  function openCompose(user?: (typeof DEMO_USERS)[0]) {
    setPrefillUser(user ?? null);
    setComposeOpen(true);
  }

  return (
    <div className="flex h-full overflow-hidden">
      {/* ─── Left panel ─── */}
      <div
        className={cn(
          "flex flex-col border-r border-border/40 bg-card/20 shrink-0 transition-all duration-300",
          "sm:flex sm:w-[300px] lg:w-[340px]",
          mobileShowThread ? "hidden sm:flex" : "flex w-full",
        )}
      >
        {/* Header */}
        <div className="px-4 pt-5 pb-3 border-b border-border/30 shrink-0">
          {/* Title row */}
          <div className="flex items-center gap-2 mb-1">
            <QmailIcon size={22} />
            <h1 className="font-display font-bold text-xl">
              <GradientText>Qmail</GradientText>
            </h1>
            {unreadCount > 0 && (
              <span
                className="ml-1 text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                style={{
                  background: "linear-gradient(135deg, #FFD43B, #FFA500)",
                  color: "#1a1a1a",
                }}
                data-ocid="qmail.unread_badge"
              >
                {unreadCount}
              </span>
            )}
          </div>
          <p className="text-[11px] text-muted-foreground mb-3">
            Message anyone on INQXN — no connection required
          </p>

          {/* Credit badge */}
          {!isLocked && <CreditBadge />}

          {/* Compose button */}
          <button
            type="button"
            data-ocid="qmail.compose_button"
            onClick={() => openCompose()}
            className="mt-3 w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-white transition-all duration-200 hover:scale-[1.01] hover:opacity-90"
            style={{
              background: "linear-gradient(135deg, #00C9A7 0%, #FFD43B 100%)",
              boxShadow: "0 4px 20px rgba(0,201,167,0.25)",
            }}
          >
            <MailSearch className="w-4 h-4" />
            Compose Qmail
          </button>

          {/* Search */}
          <div className="relative mt-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search Qmails..."
              data-ocid="qmail.search_input"
              className="pl-9 bg-muted/20 border-border/40 focus:bg-muted/30"
            />
          </div>
        </div>

        {/* Thread list */}
        <div className="flex-1 overflow-y-auto">
          {filtered.length === 0 ? (
            <div
              className="p-8 flex flex-col items-center justify-center gap-3"
              data-ocid="qmail.list.empty_state"
            >
              <MailSearch className="w-10 h-10 text-muted-foreground/40" />
              <p className="text-sm text-muted-foreground text-center">
                No Qmails found
              </p>
            </div>
          ) : (
            filtered.map((thread, i) => {
              const isActive = selected?.id === thread.id;
              return (
                <button
                  key={thread.id}
                  type="button"
                  data-ocid={`qmail.thread.item.${i + 1}`}
                  onClick={() => handleSelectThread(thread.id)}
                  className={cn(
                    "w-full text-left px-4 py-3.5 border-b border-border/15 transition-smooth",
                    "hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50",
                    isActive && "glass-card bg-primary/[0.08] border-l-[3px]",
                  )}
                  style={isActive ? { borderLeftColor: "#00C9A7" } : {}}
                >
                  <div className="flex items-start gap-3">
                    <div className="relative shrink-0">
                      <Avatar name={thread.sender.name} size="sm" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-1 mb-0.5">
                        <p
                          className={cn(
                            "text-sm font-semibold truncate",
                            isActive ? "text-primary" : "text-foreground",
                          )}
                        >
                          {thread.sender.name}
                        </p>
                        <span className="text-[10px] text-muted-foreground shrink-0">
                          {timeAgo(thread.timestamp)}
                        </span>
                      </div>
                      <p
                        className={cn(
                          "text-xs truncate mb-0.5",
                          thread.unread
                            ? "text-foreground font-semibold"
                            : "text-muted-foreground/80",
                        )}
                      >
                        {thread.subject}
                      </p>
                      <p className="text-[11px] text-muted-foreground truncate">
                        {thread.preview}
                      </p>
                    </div>
                    {thread.unread && (
                      <span
                        className="shrink-0 mt-0.5 w-2.5 h-2.5 rounded-full"
                        style={{ background: "#00C9A7" }}
                        aria-label="Unread"
                      />
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* ─── Right panel: thread view ─── */}
      {selected ? (
        <div
          className={cn(
            "flex-1 flex flex-col min-w-0 overflow-hidden",
            mobileShowThread ? "flex" : "hidden sm:flex",
          )}
        >
          {/* Thread header */}
          <div
            className="flex items-center justify-between px-4 py-3 border-b border-border/40 shrink-0"
            style={{
              background:
                "linear-gradient(135deg, rgba(0,201,167,0.07), rgba(255,212,59,0.04))",
            }}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                className="sm:hidden p-1.5 rounded-lg hover:bg-muted/60 transition-smooth text-muted-foreground"
                onClick={() => setMobileShowThread(false)}
                aria-label="Back to Qmails"
                data-ocid="qmail.back_button"
              >
                <ArrowLeft className="w-4 h-4" />
              </button>
              <Avatar name={selected.sender.name} size="md" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-semibold text-foreground text-sm leading-tight">
                    {selected.sender.name}
                  </p>
                  <span
                    className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                    style={{
                      background:
                        "linear-gradient(135deg, rgba(0,201,167,0.15), rgba(255,212,59,0.1))",
                      border: "1px solid rgba(0,201,167,0.25)",
                      color: "#00C9A7",
                    }}
                  >
                    Qmail
                  </span>
                </div>
                <p className="text-xs text-muted-foreground truncate">
                  Re: {selected.subject}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-0.5 shrink-0">
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground w-8 h-8"
                aria-label="Voice call"
                data-ocid="qmail.audio_call_button"
              >
                <Phone className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground w-8 h-8"
                aria-label="Video call"
                data-ocid="qmail.video_call_button"
              >
                <Video className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                className="text-muted-foreground hover:text-foreground w-8 h-8"
                aria-label="More options"
                data-ocid="qmail.more_options_button"
              >
                <MoreHorizontal className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Subject banner */}
          <div
            className="px-4 py-2.5 border-b border-border/20 shrink-0"
            style={{ background: "rgba(0,201,167,0.04)" }}
          >
            <p className="text-xs text-muted-foreground">Subject:</p>
            <p className="text-sm font-semibold text-foreground">
              {selected.subject}
            </p>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
            {selected.messages.map((msg, i) => (
              <div
                key={msg.id}
                data-ocid={`qmail.message.item.${i + 1}`}
                className={cn(
                  "flex items-end gap-2",
                  msg.isOwn ? "flex-row-reverse" : "flex-row",
                )}
              >
                {!msg.isOwn && (
                  <Avatar
                    name={msg.senderName}
                    size="xs"
                    className="mb-5 shrink-0"
                  />
                )}
                {msg.isOwn && demoUser && (
                  <Avatar
                    name={demoUser.name}
                    size="xs"
                    className="mb-5 shrink-0"
                  />
                )}

                <div
                  className={cn(
                    "flex flex-col max-w-[68%] gap-0.5",
                    msg.isOwn ? "items-end" : "items-start",
                  )}
                >
                  {msg.isOwn ? (
                    <div
                      className="px-4 py-2.5 text-sm leading-relaxed text-white rounded-2xl rounded-br-sm"
                      style={{
                        background:
                          "linear-gradient(135deg, #00C9A7 0%, #FFD43B 100%)",
                      }}
                    >
                      {msg.text}
                    </div>
                  ) : (
                    <div className="glass-card px-4 py-2.5 text-sm leading-relaxed text-foreground rounded-2xl rounded-bl-sm">
                      {msg.text}
                    </div>
                  )}
                  <div className="flex items-center gap-1 px-1">
                    <Clock className="w-2.5 h-2.5 text-muted-foreground/60" />
                    <span className="text-[10px] text-muted-foreground/60">
                      {timeAgo(msg.timestamp)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          {/* Reply bar */}
          <div className="px-4 pb-4 pt-2 flex items-center gap-2 border-t border-border/30 bg-card/10 shrink-0">
            <Input
              value={replyText}
              onChange={(e) => setReplyText(e.target.value)}
              placeholder={`Reply to ${selected.sender.name}…`}
              data-ocid="qmail.reply.input"
              className="flex-1 bg-muted/20 border-border/40 focus:bg-muted/30"
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  handleSendReply();
                }
              }}
            />
            <Button
              type="button"
              size="icon"
              data-ocid="qmail.reply.send_button"
              disabled={!replyText.trim()}
              onClick={handleSendReply}
              className="border-0 hover:opacity-90 transition-smooth shrink-0 disabled:opacity-40"
              style={{
                background: "linear-gradient(135deg, #00C9A7, #FFD43B)",
                color: "#fff",
              }}
              aria-label="Send reply"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>
      ) : (
        /* Empty state */
        <div
          className="flex-1 hidden sm:flex flex-col items-center justify-center gap-5"
          data-ocid="qmail.empty_state"
        >
          {/* Glow deco */}
          <div
            className="w-20 h-20 rounded-2xl flex items-center justify-center"
            style={{
              background:
                "linear-gradient(135deg, rgba(0,201,167,0.12), rgba(255,212,59,0.08))",
              border: "1px solid rgba(0,201,167,0.2)",
              boxShadow: "0 0 40px rgba(0,201,167,0.12)",
            }}
          >
            <QmailIcon size={36} />
          </div>
          <div className="text-center max-w-[260px]">
            <h3 className="font-display font-bold text-xl text-foreground mb-1.5">
              Reach anyone on INQXN
            </h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Qmail lets you message investors, founders, and professionals
              without a connection.
            </p>
          </div>

          {/* Plan feature grid */}
          <div className="grid grid-cols-3 gap-2 w-full max-w-xs">
            {[
              { plan: "Pro", credits: "50/mo", color: "#00C9A7", icon: Star },
              {
                plan: "Premium",
                credits: "200/mo",
                color: "#A855F7",
                icon: Rocket,
              },
              {
                plan: "Prime",
                credits: "Unlimited",
                color: "#FFD43B",
                icon: Crown,
              },
            ].map(({ plan, credits: c, color, icon: Icon }) => (
              <div
                key={plan}
                className="rounded-xl p-3 text-center glass-card"
                style={{ border: `1px solid ${color}33` }}
              >
                <Icon className="w-4 h-4 mx-auto mb-1" style={{ color }} />
                <p className="text-xs font-bold" style={{ color }}>
                  {plan}
                </p>
                <p className="text-[10px] text-muted-foreground">{c}</p>
              </div>
            ))}
          </div>

          {!isLocked && (
            <button
              type="button"
              data-ocid="qmail.empty.compose_button"
              onClick={() => openCompose()}
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold text-white transition-smooth hover:opacity-90"
              style={{
                background: "linear-gradient(135deg, #00C9A7, #FFD43B)",
              }}
            >
              <MailSearch className="w-4 h-4" />
              Compose your first Qmail
            </button>
          )}
        </div>
      )}

      {/* Compose modal */}
      {composeOpen && (
        <ComposeModal
          prefillUser={prefillUser}
          onClose={() => setComposeOpen(false)}
          onSend={handleNewThread}
        />
      )}
    </div>
  );
}

// Placeholder icons used in empty state
function Rocket({
  className = "",
  style = {},
}: { className?: string; style?: React.CSSProperties }) {
  return (
    <svg
      className={className}
      style={style}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label="Rocket"
    >
      <title>Rocket</title>
      <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
      <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
      <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
      <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
    </svg>
  );
}
