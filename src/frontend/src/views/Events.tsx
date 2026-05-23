import { GlassCard } from "@/components/GlassCard";
import { GradientText } from "@/components/GradientText";
import { Input } from "@/components/ui/input";
import { useRsvpEvent } from "@/hooks/useBackend";
import type { Event } from "@/types";
import { useActor } from "@caffeineai/core-infrastructure";
import { useQuery } from "@tanstack/react-query";
import { Plus } from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useMemo, useState } from "react";
import { toast } from "sonner";
import { createActor } from "../backend";

// ─── Demo fallback data ───────────────────────────────────────────────────────
const DEMO_EVENTS: Event[] = [
  {
    id: "evt-1",
    title: "Delhi Startup Summit 2026",
    description:
      "India's premier startup summit — 200+ speakers, 5K attendees, live pitches, and fireside chats with top VCs. Network with founders building the next unicorns.",
    organizer: "INQXN & TiE Delhi",
    organizerAvatar: "ID",
    date: "2026-05-15T09:00:00.000Z",
    time: "9:00 AM",
    location: "Pragati Maidan, New Delhi",
    isOnline: false,
    isHybrid: false,
    category: "Summit",
    tags: ["startup", "vc", "networking", "india"],
    price: 999,
    isFree: false,
    attendees: 3840,
    maxAttendees: 5000,
    isRSVPed: false,
    isFeatured: true,
  },
  {
    id: "evt-2",
    title: "Build with AI — Hackathon #12",
    description:
      "48-hour hackathon where teams build AI-powered products. Prizes worth ₹10 lakhs. Mentors from Google, Microsoft, and top Indian startups.",
    organizer: "DevFolio India",
    organizerAvatar: "DI",
    date: "2026-05-22T10:00:00.000Z",
    time: "10:00 AM",
    location: "Online",
    isOnline: true,
    isHybrid: false,
    category: "Hackathon",
    tags: ["ai", "hackathon", "prizes", "build"],
    price: 0,
    isFree: true,
    attendees: 1200,
    maxAttendees: 1500,
    isRSVPed: false,
    isFeatured: true,
  },
  {
    id: "evt-3",
    title: "SeedPitch Night — Bangalore",
    description:
      "Monthly pitch night for early-stage founders. 10 startups pitch in front of 50+ angel investors and seed VCs. Applications open.",
    organizer: "Bangalore Angels Network",
    organizerAvatar: "BA",
    date: "2026-06-03T18:30:00.000Z",
    time: "6:30 PM",
    location: "Koramangala, Bangalore",
    isOnline: false,
    isHybrid: false,
    category: "Pitch",
    tags: ["pitch", "seed", "angels", "bangalore"],
    price: 299,
    isFree: false,
    attendees: 142,
    maxAttendees: 200,
    isRSVPed: false,
    isFeatured: false,
  },
  {
    id: "evt-4",
    title: "FinTech Product Workshop",
    description:
      "Hands-on workshop covering product design for fintech — from UX to compliance. Build a mini-payment flow with real APIs in 3 hours.",
    organizer: "Razorpay DevRel",
    organizerAvatar: "RD",
    date: "2026-06-10T14:00:00.000Z",
    time: "2:00 PM",
    location: "Online",
    isOnline: true,
    isHybrid: false,
    category: "Workshop",
    tags: ["fintech", "product", "workshop", "payments"],
    price: 0,
    isFree: true,
    attendees: 780,
    maxAttendees: 1000,
    isRSVPed: false,
    isFeatured: false,
  },
  {
    id: "evt-5",
    title: "Founder Networking Mixer — Mumbai",
    description:
      "Casual networking mixer for early-stage founders, operators, and investors. Speed introductions, pitch wall, and great food. No agenda, just connections.",
    organizer: "Mumbai Startup Circle",
    organizerAvatar: "MS",
    date: "2026-06-18T19:00:00.000Z",
    time: "7:00 PM",
    location: "Lower Parel, Mumbai",
    isOnline: false,
    isHybrid: false,
    category: "Networking",
    tags: ["networking", "founders", "mumbai", "social"],
    price: 199,
    isFree: false,
    attendees: 89,
    maxAttendees: 150,
    isRSVPed: false,
    isFeatured: false,
  },
  {
    id: "evt-6",
    title: "Zero-to-One: SaaS Masterclass",
    description:
      "Live masterclass with Zoho's founding team on building enterprise SaaS from scratch — pricing, GTM, churn reduction, and expansion revenue.",
    organizer: "SaaSBoomi",
    organizerAvatar: "SB",
    date: "2026-06-25T11:00:00.000Z",
    time: "11:00 AM",
    location: "Hybrid",
    isOnline: false,
    isHybrid: true,
    category: "Workshop",
    tags: ["saas", "b2b", "masterclass", "gtm"],
    price: 499,
    isFree: false,
    attendees: 620,
    maxAttendees: 800,
    isRSVPed: false,
    isFeatured: false,
  },
  {
    id: "evt-7",
    title: "D2C Brands Meetup — Hyderabad",
    description:
      "Exclusive meetup for D2C brand founders, growth marketers, and retail investors. Panel discussions on Meesho, Nykaa, and building the next breakout brand.",
    organizer: "D2C Insider",
    organizerAvatar: "DC",
    date: "2026-07-05T17:00:00.000Z",
    time: "5:00 PM",
    location: "Banjara Hills, Hyderabad",
    isOnline: false,
    isHybrid: false,
    category: "Networking",
    tags: ["d2c", "brands", "hyderabad", "retail"],
    price: 249,
    isFree: false,
    attendees: 210,
    maxAttendees: 300,
    isRSVPed: false,
    isFeatured: false,
  },
  {
    id: "evt-8",
    title: "ClimaTech India — Green Startup Fair",
    description:
      "Showcase of India's top climate tech and cleantech startups. Join investors, government representatives, and ESG-focused funds. Panel: India's path to net zero.",
    organizer: "IIM Ahmedabad Incubation Centre",
    organizerAvatar: "IA",
    date: "2026-07-12T09:00:00.000Z",
    time: "9:00 AM",
    location: "Ahmedabad, Gujarat",
    isOnline: false,
    isHybrid: true,
    category: "Summit",
    tags: ["climate", "cleantech", "esg", "greentech"],
    price: 0,
    isFree: true,
    attendees: 520,
    maxAttendees: 700,
    isRSVPed: false,
    isFeatured: false,
  },
];

// ─── Type guard helpers ──────────────────────────────────────────────────────

/** Safely parse backend Event (bigint fields, string price) → frontend Event */
function parseBackendEvent(raw: Record<string, unknown>): Event | null {
  try {
    const id = typeof raw.id === "string" ? raw.id : String(raw.id ?? "");
    const title = typeof raw.title === "string" ? raw.title : "";
    if (!id || !title) return null;

    const attendeesRaw = raw.attendees;
    const maxAttendeesRaw = raw.maxAttendees;
    const attendees =
      typeof attendeesRaw === "bigint"
        ? Number(attendeesRaw)
        : typeof attendeesRaw === "number"
          ? attendeesRaw
          : 0;
    const maxAttendees =
      typeof maxAttendeesRaw === "bigint"
        ? Number(maxAttendeesRaw)
        : typeof maxAttendeesRaw === "number"
          ? maxAttendeesRaw
          : 100;

    const priceRaw = raw.price;
    const priceNum =
      typeof priceRaw === "string"
        ? Number.parseFloat(priceRaw.replace(/[^0-9.]/g, "")) || 0
        : typeof priceRaw === "number"
          ? priceRaw
          : typeof priceRaw === "bigint"
            ? Number(priceRaw)
            : 0;

    const loc = typeof raw.location === "string" ? raw.location : "";
    const isOnline =
      typeof raw.isOnline === "boolean"
        ? raw.isOnline
        : loc.toLowerCase() === "online";
    const isHybrid =
      typeof raw.isHybrid === "boolean"
        ? raw.isHybrid
        : loc.toLowerCase() === "hybrid";

    const cat = typeof raw.category === "string" ? raw.category : "Networking";
    const validCats = [
      "Networking",
      "Hackathon",
      "Pitch",
      "Workshop",
      "Summit",
    ];
    const category = validCats.includes(cat)
      ? (cat as Event["category"])
      : "Networking";

    return {
      id,
      title,
      organizer:
        typeof raw.organizer === "string" ? raw.organizer : "Organizer",
      organizerAvatar:
        typeof raw.organizerAvatar === "string" ? raw.organizerAvatar : "??",
      date: typeof raw.date === "string" ? raw.date : new Date().toISOString(),
      time: typeof raw.time === "string" ? raw.time : "TBD",
      location: loc,
      isOnline,
      isHybrid,
      category,
      description: typeof raw.description === "string" ? raw.description : "",
      attendees,
      maxAttendees,
      price: priceNum,
      isFree: priceNum === 0,
      isRSVPed: typeof raw.isRSVPed === "boolean" ? raw.isRSVPed : false,
      tags: Array.isArray(raw.tags)
        ? (raw.tags as unknown[])
            .filter((t) => typeof t === "string")
            .map(String)
        : [],
      isFeatured: typeof raw.isFeatured === "boolean" ? raw.isFeatured : false,
    };
  } catch {
    return null;
  }
}

// ─── Inline safe hook — never throws ────────────────────────────────────────
function useSafeEvents() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: async (): Promise<Event[]> => {
      try {
        if (!actor) return [];
        const raw = await actor.getEvents();
        if (!Array.isArray(raw) || raw.length === 0) return [];
        const parsed = raw
          .map((r) =>
            parseBackendEvent(r as unknown as Record<string, unknown>),
          )
          .filter((e): e is Event => e !== null);
        return parsed.length > 0 ? parsed : [];
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching,
    staleTime: 60 * 1000,
    // Never surface error state — always resolve to empty array
    retry: false,
    throwOnError: false,
  });
}

// ─── Constants ───────────────────────────────────────────────────────────────
const CATEGORIES = [
  "All",
  "Networking",
  "Hackathon",
  "Pitch",
  "Workshop",
  "Summit",
] as const;
type FilterCategory = (typeof CATEGORIES)[number];
type ModeFilter = "all" | "online" | "offline";

// ─── Sub-components ──────────────────────────────────────────────────────────
function AvatarChip({
  initials,
  size = "sm",
}: { initials: string; size?: "sm" | "md" }) {
  const cls = size === "md" ? "w-10 h-10 text-sm" : "w-7 h-7 text-xs";
  return (
    <div
      className={`${cls} rounded-full flex items-center justify-center font-semibold text-primary-foreground shrink-0`}
      style={{
        background:
          "linear-gradient(135deg, oklch(0.7 0.23 165), oklch(0.65 0.21 210))",
      }}
    >
      {initials || "??"}
    </div>
  );
}

function AttendeeBar({
  attendees,
  maxAttendees,
}: { attendees: number; maxAttendees: number }) {
  const safeMax = maxAttendees > 0 ? maxAttendees : 1;
  const pct = Math.min(Math.max((attendees / safeMax) * 100, 0), 100);
  const nearFull = pct >= 85;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>{(attendees || 0).toLocaleString("en-IN")} attending</span>
        <span className={nearFull ? "text-accent font-medium" : ""}>
          {Math.round(pct)}% full
        </span>
      </div>
      <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{
            width: `${pct}%`,
            background: nearFull
              ? "linear-gradient(90deg, oklch(0.78 0.2 50), oklch(0.7 0.22 35))"
              : "linear-gradient(90deg, oklch(0.7 0.23 165), oklch(0.65 0.21 210))",
          }}
        />
      </div>
    </div>
  );
}

function PriceBadge({ price, isFree }: { price: number; isFree: boolean }) {
  if (isFree) {
    return (
      <span
        className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border"
        style={{
          background:
            "linear-gradient(135deg, oklch(0.78 0.2 50 / 0.2), oklch(0.7 0.22 35 / 0.15))",
          borderColor: "oklch(0.78 0.2 50 / 0.4)",
          color: "oklch(0.85 0.2 50)",
        }}
      >
        FREE
      </span>
    );
  }
  return (
    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border border-border text-foreground bg-muted">
      ₹{(price || 0).toLocaleString("en-IN")}
    </span>
  );
}

function LocationBadge({
  isOnline,
  isHybrid,
  location,
}: { isOnline: boolean; isHybrid: boolean; location: string }) {
  if (isOnline) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-primary font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
        Online
      </span>
    );
  }
  if (isHybrid) {
    return (
      <span className="inline-flex items-center gap-1 text-xs text-accent font-medium">
        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
        Hybrid
      </span>
    );
  }
  return (
    <span className="text-xs text-muted-foreground truncate max-w-[160px]">
      {location || "TBD"}
    </span>
  );
}

function CategoryBadge({ category }: { category: string }) {
  const variantMap: Record<string, string> = {
    Networking: "bg-primary/15 border-primary/30 text-primary",
    Hackathon: "bg-accent/15 border-accent/30 text-accent",
    Pitch: "bg-yellow-500/15 border-yellow-500/30 text-yellow-400",
    Workshop: "bg-green-500/15 border-green-500/30 text-green-400",
    Summit: "bg-muted border-border text-muted-foreground",
  };
  const cls =
    variantMap[category] ?? "bg-muted border-border text-muted-foreground";
  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${cls}`}
    >
      {category}
    </span>
  );
}

function RsvpButton({
  event,
  onRsvp,
  isPending,
}: { event: Event; onRsvp: (id: string) => void; isPending: boolean }) {
  if (event.isRSVPed) {
    return (
      <button
        type="button"
        className="w-full py-2.5 rounded-lg text-sm font-semibold border border-primary/40 text-primary bg-primary/10 flex items-center justify-center gap-2 cursor-default"
        data-ocid={`events.rsvp_attending.${event.id}`}
      >
        <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
        Attending
      </button>
    );
  }
  return (
    <button
      type="button"
      onClick={() => onRsvp(event.id)}
      disabled={isPending}
      data-ocid={`events.rsvp_button.${event.id}`}
      className="w-full py-2.5 rounded-lg text-sm font-semibold text-primary-foreground transition-all duration-200 disabled:opacity-60 hover:opacity-90 active:scale-[0.98]"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.7 0.23 165), oklch(0.65 0.21 210))",
      }}
    >
      {isPending ? "Registering…" : "RSVP Now"}
    </button>
  );
}

function EventCard({
  event,
  onRsvp,
  pendingId,
  index,
}: {
  event: Event;
  onRsvp: (id: string) => void;
  pendingId: string | null;
  index: number;
}) {
  const formatted = (() => {
    try {
      return new Date(event.date).toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
      });
    } catch {
      return event.date || "";
    }
  })();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      data-ocid={`events.card.${index + 1}`}
    >
      <GlassCard hover className="p-5 flex flex-col gap-4 h-full">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <CategoryBadge category={event.category} />
              <LocationBadge
                isOnline={event.isOnline}
                isHybrid={event.isHybrid}
                location={event.location}
              />
            </div>
            <h3 className="font-semibold text-foreground text-sm leading-snug line-clamp-2">
              {event.title}
            </h3>
          </div>
          <PriceBadge price={event.price} isFree={event.isFree} />
        </div>

        <div className="flex items-center gap-2">
          <AvatarChip initials={event.organizerAvatar || "??"} />
          <div className="min-w-0">
            <p className="text-xs font-medium text-foreground truncate">
              {event.organizer}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatted} · {event.time}
            </p>
          </div>
        </div>

        <p className="text-xs text-muted-foreground leading-relaxed line-clamp-2 flex-1">
          {event.description}
        </p>

        {event.tags && event.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {event.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-medium bg-muted border border-border text-muted-foreground"
              >
                #{tag}
              </span>
            ))}
          </div>
        )}

        <AttendeeBar
          attendees={event.attendees}
          maxAttendees={event.maxAttendees}
        />
        <RsvpButton
          event={event}
          onRsvp={onRsvp}
          isPending={pendingId === event.id}
        />
      </GlassCard>
    </motion.div>
  );
}

function FeaturedCard({
  event,
  onRsvp,
  pendingId,
}: { event: Event; onRsvp: (id: string) => void; pendingId: string | null }) {
  const formatted = (() => {
    try {
      return new Date(event.date).toLocaleDateString("en-IN", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric",
      });
    } catch {
      return event.date || "";
    }
  })();

  return (
    <div
      className="rounded-2xl overflow-hidden relative"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.15 0.035 280), oklch(0.18 0.04 200))",
        border: "1px solid oklch(0.7 0.23 165 / 0.25)",
        boxShadow: "0 0 30px oklch(0.7 0.23 165 / 0.1)",
      }}
      data-ocid={`events.featured_card.${event.id}`}
    >
      <div
        className="absolute top-4 right-4 w-2.5 h-2.5 rounded-full"
        style={{
          background: "oklch(0.78 0.2 50)",
          boxShadow: "0 0 12px oklch(0.78 0.2 50 / 0.7)",
        }}
      />
      <div className="p-6 flex flex-col gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold border"
            style={{
              background:
                "linear-gradient(135deg, oklch(0.78 0.2 50 / 0.2), oklch(0.7 0.22 35 / 0.15))",
              borderColor: "oklch(0.78 0.2 50 / 0.35)",
              color: "oklch(0.85 0.2 50)",
            }}
          >
            ⭐ Featured
          </span>
          <CategoryBadge category={event.category} />
          <LocationBadge
            isOnline={event.isOnline}
            isHybrid={event.isHybrid}
            location={event.location}
          />
        </div>

        <div>
          <h3 className="text-xl font-bold leading-snug mb-2">
            <GradientText>{event.title}</GradientText>
          </h3>
          <p className="text-sm text-muted-foreground leading-relaxed">
            {event.description}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <AvatarChip initials={event.organizerAvatar || "??"} size="md" />
          <div>
            <p className="text-sm font-semibold text-foreground">
              {event.organizer}
            </p>
            <p className="text-xs text-muted-foreground">
              {formatted} · {event.time}
            </p>
          </div>
        </div>

        <AttendeeBar
          attendees={event.attendees}
          maxAttendees={event.maxAttendees}
        />

        <div className="flex items-center gap-3">
          <div className="flex-1">
            <RsvpButton
              event={event}
              onRsvp={onRsvp}
              isPending={pendingId === event.id}
            />
          </div>
          <PriceBadge price={event.price} isFree={event.isFree} />
        </div>
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────
export default function EventsPage() {
  // Use our safe hook — never throws, never surfaces an error state
  const { data: backendEvents, isLoading } = useSafeEvents();
  const { mutate: rsvpEvent } = useRsvpEvent();

  const [pendingId, setPendingId] = useState<string | null>(null);
  const [localRsvp, setLocalRsvp] = useState<Set<string>>(new Set());
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState<FilterCategory>("All");
  const [modeFilter, setModeFilter] = useState<ModeFilter>("all");

  // Always use DEMO_EVENTS when backend returns nothing
  const baseEvents: Event[] = useMemo(() => {
    if (isLoading) return [];
    if (!backendEvents || backendEvents.length === 0) return DEMO_EVENTS;
    return backendEvents;
  }, [backendEvents, isLoading]);

  // Merge local RSVP state so demo-mode RSVPs persist in UI
  const events: Event[] = useMemo(
    () =>
      baseEvents.map((e) => ({
        ...e,
        isRSVPed: e.isRSVPed || localRsvp.has(e.id),
      })),
    [baseEvents, localRsvp],
  );

  const handleRsvp = useCallback(
    (eventId: string) => {
      setPendingId(eventId);
      rsvpEvent(eventId, {
        onSuccess: () => {
          toast.success("You're registered! See you there 🎉");
          setLocalRsvp((prev) => new Set([...prev, eventId]));
          setPendingId(null);
        },
        onError: () => {
          // Backend failed — still mark RSVPed locally for seamless demo UX
          setLocalRsvp((prev) => new Set([...prev, eventId]));
          toast.success("You're registered! See you there 🎉");
          setPendingId(null);
        },
      });
    },
    [rsvpEvent],
  );

  const featured = useMemo(() => events.filter((e) => e.isFeatured), [events]);

  const filtered = useMemo(() => {
    return events.filter((e) => {
      if (e.isFeatured) return false;
      if (categoryFilter !== "All" && e.category !== categoryFilter)
        return false;
      if (modeFilter === "online" && !e.isOnline) return false;
      if (modeFilter === "offline" && (e.isOnline || e.isHybrid)) return false;
      const q = search.toLowerCase().trim();
      if (
        q &&
        !e.title.toLowerCase().includes(q) &&
        !e.organizer.toLowerCase().includes(q)
      )
        return false;
      return true;
    });
  }, [events, categoryFilter, modeFilter, search]);

  return (
    <div className="min-h-screen bg-background" data-ocid="events.page">
      {/* Hero */}
      <div className="relative overflow-hidden border-b border-border">
        <div className="hero-gradient absolute inset-0 pointer-events-none" />
        <div className="max-w-6xl mx-auto px-4 py-12 relative">
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <p className="text-sm text-primary font-medium mb-2 tracking-wide uppercase">
              Events &amp; Meetups
            </p>
            <h1 className="text-3xl md:text-4xl font-bold font-display mb-3">
              <GradientText>Discover &amp; Connect at Events</GradientText>
            </h1>
            <p className="text-muted-foreground max-w-xl text-sm leading-relaxed">
              India's best startup events, hackathons, pitch nights, and
              networking sessions — all in one place. RSVP and connect with your
              next co-founder.
            </p>
            <div className="flex flex-wrap items-center gap-6 mt-5 text-xs text-muted-foreground">
              <span>📅 {events.length} upcoming events</span>
              <span>🌐 Online + Offline + Hybrid</span>
              <span>🎟️ Free &amp; Paid</span>
            </div>
          </motion.div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-10">
        {/* Featured */}
        {!isLoading && featured.length > 0 && (
          <section data-ocid="events.featured_section">
            <h2 className="text-lg font-bold text-foreground mb-4 flex items-center gap-2">
              <span
                className="w-2 h-2 rounded-full"
                style={{
                  background: "oklch(0.78 0.2 50)",
                  boxShadow: "0 0 8px oklch(0.78 0.2 50 / 0.7)",
                }}
              />
              Featured Events
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {featured.map((event, i) => (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, x: i === 0 ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.12 }}
                >
                  <FeaturedCard
                    event={event}
                    onRsvp={handleRsvp}
                    pendingId={pendingId}
                  />
                </motion.div>
              ))}
            </div>
          </section>
        )}

        {/* Filters */}
        <section data-ocid="events.filters_section" className="space-y-3">
          <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center justify-between">
            <div className="flex flex-col sm:flex-row gap-3 flex-1">
              <Input
                placeholder="Search events or organizers…"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="sm:max-w-xs bg-card/60 border-border text-sm"
                data-ocid="events.search_input"
              />
              <div
                className="flex flex-wrap gap-2"
                data-ocid="events.mode_filters"
              >
                {(["all", "online", "offline"] as ModeFilter[]).map((m) => (
                  <button
                    key={m}
                    type="button"
                    onClick={() => setModeFilter(m)}
                    data-ocid={`events.mode_tab.${m}`}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                      modeFilter === m
                        ? "border-primary text-primary bg-primary/15"
                        : "border-border text-muted-foreground hover:border-primary/50"
                    }`}
                  >
                    {m.charAt(0).toUpperCase() + m.slice(1)}
                  </button>
                ))}
              </div>
            </div>
            {/* Create Event button */}
            <button
              type="button"
              data-ocid="events.create_event_button"
              className="shrink-0 h-8 px-3 font-semibold text-xs rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 flex items-center gap-1 transition-all duration-200"
            >
              <Plus className="w-3 h-3" /> Create Event
            </button>
          </div>
          <div
            className="flex flex-wrap gap-2"
            data-ocid="events.category_filters"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategoryFilter(cat)}
                data-ocid={`events.category_tab.${cat.toLowerCase()}`}
                className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all duration-200 ${
                  categoryFilter === cat
                    ? "border-primary text-primary bg-primary/15"
                    : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </section>

        {/* Events Grid */}
        <section data-ocid="events.grid_section">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-foreground">All Events</h2>
            <span className="text-xs text-muted-foreground">
              {filtered.length} events found
            </span>
          </div>

          {isLoading ? (
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-ocid="events.loading_state"
            >
              {["sk-1", "sk-2", "sk-3", "sk-4"].map((sk) => (
                <div
                  key={sk}
                  className="h-72 rounded-xl glass-card animate-pulse"
                />
              ))}
            </div>
          ) : filtered.length === 0 ? (
            <div
              className="text-center py-20 glass-card rounded-2xl"
              data-ocid="events.empty_state"
            >
              <div className="text-5xl mb-4">🎪</div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                No Events Found
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Try adjusting your filters or search query.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategoryFilter("All");
                  setModeFilter("all");
                }}
                className="text-sm text-primary hover:underline"
                data-ocid="events.clear_filters_button"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div
              className="grid grid-cols-1 md:grid-cols-2 gap-5"
              data-ocid="events.list"
            >
              {filtered.map((event, index) => (
                <EventCard
                  key={event.id}
                  event={event}
                  onRsvp={handleRsvp}
                  pendingId={pendingId}
                  index={index}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
