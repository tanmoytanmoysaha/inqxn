import { useNavigate } from "@tanstack/react-router";
import {
  Briefcase,
  Calendar,
  ChevronRight,
  DollarSign,
  Lightbulb,
  Send,
  Sparkles,
  Trophy,
  Users,
  X,
  Zap,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type SuggestionType = "connection" | "job" | "event" | "collab" | "opportunity";

interface AMASuggestion {
  type: SuggestionType;
  title: string;
  subtitle: string;
  link: string;
  actionLabel: string;
}

interface AMAMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  suggestions?: AMASuggestion[];
  timestamp: Date;
}

// ─── Demo Data ────────────────────────────────────────────────────────────────

const DEMO_PEOPLE = [
  {
    name: "Priya Sharma",
    role: "Product Lead",
    location: "Mumbai",
    skills: ["Product", "Strategy", "B2B"],
  },
  {
    name: "Rohit Kapoor",
    role: "VC Partner",
    location: "Delhi",
    skills: ["Investing", "Finance", "Startups"],
  },
  {
    name: "Sneha Verma",
    role: "Full Stack Dev",
    location: "Bangalore",
    skills: ["React", "Node.js", "AWS"],
  },
];

const DEMO_JOBS = [
  {
    title: "Product Manager",
    company: "Groww",
    salary: "₹25–35 LPA",
    location: "Mumbai",
  },
  {
    title: "Senior Developer",
    company: "Razorpay",
    salary: "₹30–45 LPA",
    location: "Bangalore",
  },
  {
    title: "Growth Lead",
    company: "CRED",
    salary: "₹18–28 LPA",
    location: "Gurgaon",
  },
];

const DEMO_EVENTS = [
  { name: "Startup Summit Mumbai", date: "May 10, 2026", type: "Conference" },
  { name: "Pitch Night Delhi", date: "Apr 28, 2026", type: "Networking" },
  { name: "AI Hackathon Bangalore", date: "May 3, 2026", type: "Hackathon" },
];

const DEMO_COLLABS = [
  {
    name: "AI Fintech MVP",
    role: "Co-founder needed",
    stack: "React + Python",
  },
  { name: "EdTech Platform", role: "Frontend Dev", stack: "Next.js + MongoDB" },
  {
    name: "Web3 Marketplace",
    role: "Product Designer",
    stack: "Solidity + React",
  },
];

// ─── AI Response Engine ───────────────────────────────────────────────────────

function generateAMAResponse(message: string): {
  text: string;
  suggestions: AMASuggestion[];
} {
  const lower = message.toLowerCase();

  const is = (...words: string[]) => words.some((w) => lower.includes(w));

  if (is("connect", "network", "people", "who", "meet someone")) {
    return {
      text: "Based on your profile and skills, here are your top connection matches right now. These professionals share strong overlap with your goals and expertise — great for expanding your INQXN network!",
      suggestions: DEMO_PEOPLE.map((p) => ({
        type: "connection" as const,
        title: p.name,
        subtitle: [p.role, p.location, p.skills.slice(0, 2).join(", ")].join(
          " · ",
        ),
        link: "/dating",
        actionLabel: "Connect",
      })),
    };
  }

  if (is("job", "work", "hire", "career", "opportunity", "role", "salary")) {
    return {
      text: "Here are 3 high-fit job opportunities matched to your skills and experience level. These companies are actively hiring and align with your professional background.",
      suggestions: DEMO_JOBS.map((j) => ({
        type: "job" as const,
        title: j.title,
        subtitle: [j.company, j.salary, j.location].join(" · "),
        link: "/jobs",
        actionLabel: "Apply Now",
      })),
    };
  }

  if (
    is(
      "event",
      "attend",
      "workshop",
      "summit",
      "conference",
      "hackathon",
      "meetup",
    )
  ) {
    return {
      text: "These upcoming events are trending in your city and industry. Attending them is a great way to expand your network and discover new opportunities!",
      suggestions: DEMO_EVENTS.map((e) => ({
        type: "event" as const,
        title: e.name,
        subtitle: [e.date, e.type].join(" · "),
        link: "/events",
        actionLabel: "RSVP",
      })),
    };
  }

  if (
    is("collab", "collaborate", "project", "team", "partner", "build together")
  ) {
    return {
      text: "Found some exciting collaboration opportunities where teams are looking for people with your skills. These projects could be your next big venture!",
      suggestions: DEMO_COLLABS.map((c) => ({
        type: "collab" as const,
        title: c.name,
        subtitle: [c.role, c.stack].join(" · "),
        link: "/collab-hub",
        actionLabel: "Explore",
      })),
    };
  }

  if (
    is(
      "fund",
      "invest",
      "raise",
      "startup",
      "pitch",
      "funding",
      "investor",
      "seed",
    )
  ) {
    return {
      text: `There are active fundraising campaigns and investor profiles on INQXN that match your startup stage and sector. Here's a quick overview of what's hot right now.`,
      suggestions: [
        {
          type: "opportunity",
          title: "Pre-Seed Rounds (Active)",
          subtitle: "12 startups raising · ₹50L–₹2Cr range",
          link: "/fundraisers",
          actionLabel: "View All",
        },
        {
          type: "opportunity",
          title: "Angel Investor Network",
          subtitle: "38 verified angels · All sectors",
          link: "/fundraisers",
          actionLabel: "Connect",
        },
        {
          type: "opportunity",
          title: "VC Office Hours",
          subtitle: "Rohit Kapoor · Accel Partners · May 5",
          link: "/advisory",
          actionLabel: "Book Slot",
        },
      ],
    };
  }

  if (
    is("advisory", "mentor", "advice", "expert", "guidance", "coach", "consult")
  ) {
    return {
      text: "Connect with top experts and mentors on INQXN for 1-on-1 advisory sessions. These professionals can provide guidance tailored to your specific needs.",
      suggestions: [
        {
          type: "opportunity",
          title: "Product Strategy Session",
          subtitle: "Priya Sharma · ₹2,000/hr · Available Now",
          link: "/advisory",
          actionLabel: "Book",
        },
        {
          type: "opportunity",
          title: "Fundraising Masterclass",
          subtitle: "Rohit Kapoor · ₹5,000/hr · 2 slots left",
          link: "/advisory",
          actionLabel: "Book",
        },
        {
          type: "opportunity",
          title: "Tech Architecture Review",
          subtitle: "Sneha Verma · ₹1,500/hr · Available Now",
          link: "/advisory",
          actionLabel: "Book",
        },
      ],
    };
  }

  if (is("trending", "top", "popular", "leaderboard", "viral", "best")) {
    return {
      text: `Check out who's making waves on INQXN this week! These profiles are trending based on connections, earnings, and engagement across the platform.`,
      suggestions: [
        {
          type: "connection",
          title: "Priya Sharma — #1 Connector",
          subtitle: "482 new connections this week · Mumbai",
          link: "/leaderboard",
          actionLabel: "View Profile",
        },
        {
          type: "connection",
          title: "Rohit Kapoor — Top Earner",
          subtitle: "₹4.2L earned via advisory · Delhi",
          link: "/leaderboard",
          actionLabel: "View Profile",
        },
        {
          type: "connection",
          title: "Sneha Verma — Trending",
          subtitle: "820 profile views · Bangalore",
          link: "/leaderboard",
          actionLabel: "View Profile",
        },
      ],
    };
  }

  // Fallback
  return {
    text: `I'm your INQXN AI assistant! I can help you discover connections, find jobs, explore events, or unlock opportunities across the platform. What would you like to explore?`,
    suggestions: [
      {
        type: "connection",
        title: "Find Connections",
        subtitle: "Smart match based on your skills",
        link: "/dating",
        actionLabel: "Explore",
      },
      {
        type: "job",
        title: "Browse Jobs",
        subtitle: "High-fit roles in your domain",
        link: "/jobs",
        actionLabel: "View Jobs",
      },
      {
        type: "event",
        title: "Upcoming Events",
        subtitle: "Trending in your city",
        link: "/events",
        actionLabel: "Browse",
      },
      {
        type: "collab",
        title: "Collab Projects",
        subtitle: "Find your next co-founder",
        link: "/collab-hub",
        actionLabel: "Explore",
      },
      {
        type: "opportunity",
        title: "Fundraisers",
        subtitle: "Active rounds & investors",
        link: "/fundraisers",
        actionLabel: "Discover",
      },
      {
        type: "opportunity",
        title: "Advisory",
        subtitle: "1-on-1 expert sessions",
        link: "/advisory",
        actionLabel: "Book",
      },
    ],
  };
}

// ─── Suggestion Icon ──────────────────────────────────────────────────────────

function SuggestionIcon({ type }: { type: SuggestionType }) {
  const icons: Record<SuggestionType, React.ReactNode> = {
    connection: <Users className="w-3.5 h-3.5" />,
    job: <Briefcase className="w-3.5 h-3.5" />,
    event: <Calendar className="w-3.5 h-3.5" />,
    collab: <Zap className="w-3.5 h-3.5" />,
    opportunity: <DollarSign className="w-3.5 h-3.5" />,
  };
  return <>{icons[type]}</>;
}

// ─── Suggestion Card ──────────────────────────────────────────────────────────

function SuggestionCard({ suggestion }: { suggestion: AMASuggestion }) {
  const navigate = useNavigate();

  return (
    <button
      type="button"
      onClick={() =>
        navigate({
          to: suggestion.link as Parameters<typeof navigate>[0]["to"],
        })
      }
      data-ocid="ama.suggestion_card"
      className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl border border-white/10 hover:border-primary/40 bg-white/5 hover:bg-primary/10 transition-smooth text-left group"
    >
      <span className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center bg-gradient-to-br from-[#00c9a7] to-[#0099ff] text-white shadow-sm">
        <SuggestionIcon type={suggestion.type} />
      </span>
      <span className="flex-1 min-w-0">
        <span className="block text-xs font-semibold text-foreground truncate">
          {suggestion.title}
        </span>
        <span className="block text-[10px] text-muted-foreground truncate mt-0.5">
          {suggestion.subtitle}
        </span>
      </span>
      <span className="shrink-0 flex items-center gap-1 text-[10px] font-semibold text-primary group-hover:translate-x-0.5 transition-smooth">
        {suggestion.actionLabel}
        <ChevronRight className="w-3 h-3" />
      </span>
    </button>
  );
}

// ─── Typing Indicator ─────────────────────────────────────────────────────────

function TypingIndicator() {
  return (
    <div className="flex items-end gap-2 mb-3">
      <span className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-[#00c9a7] to-[#0099ff] flex items-center justify-center">
        <Sparkles className="w-3.5 h-3.5 text-white" />
      </span>
      <div className="glass-card rounded-2xl rounded-bl-sm px-4 py-3">
        <div className="flex items-center gap-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-1.5 h-1.5 rounded-full bg-primary"
              animate={{ y: [0, -5, 0] }}
              transition={{
                duration: 0.6,
                repeat: Number.POSITIVE_INFINITY,
                delay: i * 0.15,
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

// ─── Message Bubble ───────────────────────────────────────────────────────────

function MessageBubble({ msg }: { msg: AMAMessage }) {
  const isUser = msg.role === "user";

  if (isUser) {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        className="flex justify-end mb-3"
      >
        <div
          className="max-w-[80%] px-4 py-2.5 rounded-2xl rounded-br-sm text-sm text-white font-medium shadow-sm"
          style={{ background: "linear-gradient(135deg, #00c9a7, #0099ff)" }}
        >
          {msg.text}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      className="flex items-end gap-2 mb-3"
    >
      <span className="shrink-0 w-7 h-7 rounded-full bg-gradient-to-br from-[#00c9a7] to-[#0099ff] flex items-center justify-center">
        <Sparkles className="w-3.5 h-3.5 text-white" />
      </span>
      <div className="flex-1 min-w-0 space-y-2">
        <div className="glass-card rounded-2xl rounded-bl-sm px-4 py-3 text-sm text-foreground leading-relaxed">
          {msg.text}
        </div>
        {msg.suggestions && msg.suggestions.length > 0 && (
          <div className="space-y-1.5">
            {msg.suggestions.map((s, idx) => (
              <SuggestionCard key={`${s.link}-${idx}`} suggestion={s} />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}

// ─── Starter Chips ────────────────────────────────────────────────────────────

const STARTER_PROMPTS = [
  {
    label: "Who should I connect with?",
    icon: <Users className="w-3.5 h-3.5" />,
  },
  {
    label: "Find me relevant jobs",
    icon: <Briefcase className="w-3.5 h-3.5" />,
  },
  {
    label: "What events should I attend?",
    icon: <Calendar className="w-3.5 h-3.5" />,
  },
  { label: "Show collab opportunities", icon: <Zap className="w-3.5 h-3.5" /> },
  {
    label: "What are trending topics?",
    icon: <Trophy className="w-3.5 h-3.5" />,
  },
  { label: "Find me an advisor", icon: <Lightbulb className="w-3.5 h-3.5" /> },
];

// ─── Main Component ───────────────────────────────────────────────────────────

export default function AMAAssistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<AMAMessage[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = useCallback(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, []);

  useEffect(() => {
    if (open) scrollToBottom();
  }, [open, scrollToBottom]);

  const sendMessage = useCallback(
    async (text: string) => {
      if (!text.trim() || isTyping) return;

      const userMsg: AMAMessage = {
        id: `u-${Date.now()}`,
        role: "user",
        text: text.trim(),
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInput("");
      setIsTyping(true);

      // Simulate AI thinking delay (600–1200ms)
      await new Promise((res) => setTimeout(res, 700 + Math.random() * 500));

      const response = generateAMAResponse(text);
      const assistantMsg: AMAMessage = {
        id: `a-${Date.now()}`,
        role: "assistant",
        text: response.text,
        suggestions: response.suggestions,
        timestamp: new Date(),
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, assistantMsg]);
    },
    [isTyping],
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage(input);
    }
  };

  // Auto-resize textarea
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 80)}px`;
  };

  const isEmpty = messages.length === 0 && !isTyping;

  return (
    <>
      {/* Panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="ama-panel"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ type: "spring", stiffness: 380, damping: 30 }}
            data-ocid="ama.panel"
            className="fixed bottom-24 right-6 z-50 w-96 max-w-[calc(100vw-2rem)] flex flex-col"
            style={{
              maxHeight: "70vh",
              borderRadius: "1.25rem",
              boxShadow:
                "0 24px 64px -12px rgba(0,0,0,0.7), 0 0 0 1px rgba(255,255,255,0.07)",
            }}
          >
            {/* Glass background */}
            <div
              className="flex flex-col h-full rounded-2xl overflow-hidden"
              style={{
                background: "rgba(10, 10, 18, 0.88)",
                backdropFilter: "blur(24px)",
                WebkitBackdropFilter: "blur(24px)",
                border: "1px solid rgba(255,255,255,0.09)",
              }}
            >
              {/* Header */}
              <div
                className="shrink-0 flex items-center gap-3 px-4 py-3.5 border-b"
                style={{ borderColor: "rgba(255,255,255,0.08)" }}
              >
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                  style={{
                    background: "linear-gradient(135deg, #00c9a7, #0099ff)",
                  }}
                >
                  <Sparkles className="w-4.5 h-4.5 text-white" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold gradient-text leading-none">
                    INQXN Assistant
                  </p>
                  <p className="text-[10px] text-muted-foreground mt-0.5">
                    AI-powered insights & recommendations
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  data-ocid="ama.close_button"
                  className="p-1.5 rounded-lg hover:bg-white/10 text-muted-foreground hover:text-foreground transition-smooth"
                  aria-label="Close assistant"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto px-3 py-3 min-h-0">
                {isEmpty ? (
                  <div className="h-full flex flex-col items-center justify-center gap-4 py-4">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center"
                      style={{
                        background:
                          "linear-gradient(135deg, rgba(0,201,167,0.2), rgba(0,153,255,0.2))",
                        border: "1px solid rgba(0,201,167,0.3)",
                      }}
                    >
                      <Sparkles className="w-6 h-6 text-primary" />
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-semibold text-foreground">
                        Ask me anything
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Get personalized suggestions, connections, and
                        opportunities
                      </p>
                    </div>
                    <div className="w-full flex flex-wrap gap-2 justify-center">
                      {STARTER_PROMPTS.map((p) => (
                        <button
                          key={p.label}
                          type="button"
                          onClick={() => sendMessage(p.label)}
                          data-ocid="ama.starter_chip"
                          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border border-white/10 hover:border-primary/50 bg-white/5 hover:bg-primary/10 text-foreground hover:text-primary transition-smooth"
                        >
                          <span className="text-primary">{p.icon}</span>
                          {p.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : (
                  <>
                    {messages.map((msg) => (
                      <MessageBubble key={msg.id} msg={msg} />
                    ))}
                    {isTyping && <TypingIndicator />}
                    <div ref={messagesEndRef} />
                  </>
                )}
              </div>

              {/* Input area */}
              <div
                className="shrink-0 px-3 py-3 border-t"
                style={{ borderColor: "rgba(255,255,255,0.08)" }}
              >
                <div className="flex items-end gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2 focus-within:border-primary/40 transition-smooth">
                  <textarea
                    ref={textareaRef}
                    value={input}
                    onChange={handleInputChange}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about connections, jobs, events..."
                    rows={1}
                    data-ocid="ama.input"
                    disabled={isTyping}
                    className="flex-1 resize-none bg-transparent text-sm text-foreground placeholder:text-muted-foreground focus:outline-none min-h-[24px] max-h-[80px] py-0.5 leading-relaxed disabled:opacity-50"
                    style={{ scrollbarWidth: "none" }}
                  />
                  <button
                    type="button"
                    onClick={() => sendMessage(input)}
                    disabled={!input.trim() || isTyping}
                    data-ocid="ama.send_button"
                    aria-label="Send message"
                    className="shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-smooth disabled:opacity-40 disabled:cursor-not-allowed"
                    style={{
                      background:
                        input.trim() && !isTyping
                          ? "linear-gradient(135deg, #00c9a7, #0099ff)"
                          : "rgba(255,255,255,0.08)",
                    }}
                  >
                    <Send className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
                <p className="text-[9px] text-muted-foreground text-center mt-1.5">
                  Enter to send · Shift+Enter for new line
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating button */}
      <div className="fixed bottom-6 right-6 z-50">
        {/* Pulse ring */}
        {!open && (
          <motion.span
            className="absolute inset-0 rounded-full"
            style={{ background: "rgba(0,201,167,0.35)" }}
            animate={{ scale: [1, 1.6], opacity: [0.6, 0] }}
            transition={{
              duration: 1.8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeOut",
            }}
          />
        )}
        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          data-ocid="ama.toggle_button"
          aria-label={open ? "Close AI Assistant" : "Open AI Assistant"}
          className="relative w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-smooth focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
          style={{
            background: "linear-gradient(135deg, #00c9a7, #0099ff)",
            boxShadow:
              "0 8px 32px rgba(0,201,167,0.45), 0 2px 8px rgba(0,0,0,0.3)",
          }}
        >
          <AnimatePresence mode="wait" initial={false}>
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <X className="w-5 h-5 text-white" />
              </motion.span>
            ) : (
              <motion.span
                key="open"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.18 }}
              >
                <Sparkles className="w-5 h-5 text-white" />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>
      </div>
    </>
  );
}
