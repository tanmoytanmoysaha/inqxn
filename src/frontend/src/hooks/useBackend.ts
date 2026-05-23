import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createActor } from "../backend";
import type {
  AppModule,
  LiveSession as BackendLiveSession,
  Poll as BackendPoll,
  ChatMessage,
  Conversation,
  Event,
  JobListing,
  Match,
  Message,
  Post,
  Profile,
  User,
} from "../backend.d";
import type {
  BusinessAnalytics,
  BusinessPage,
  LiveChatMessage,
  LiveSession,
  Poll,
  PostReactions,
  ReactionType,
  StartupRating,
  StartupRatingSummary,
} from "../types";

function useBackendActor() {
  return useActor(createActor);
}

// ── Mapping helpers ───────────────────────────────────────────────────────────

function mapLiveSession(s: BackendLiveSession): LiveSession {
  return {
    id: s.id,
    title: s.title,
    hostName: s.hostName,
    startedAt: Number(s.startTime) / 1_000_000,
    viewerCount: Number(s.viewerCount),
    status: s.status === "live" ? "live" : "ended",
  };
}

function mapChatMessage(m: ChatMessage): LiveChatMessage {
  return {
    id: m.id,
    senderName: m.senderName,
    text: m.text,
    sentAt: Number(m.timestamp) / 1_000_000,
  };
}

function mapPoll(p: BackendPoll): Poll {
  const options = p.options.map((o) => ({
    id: o.id,
    text: o.text,
    votes: Number(o.votes),
  }));
  const totalVotes = options.reduce((s, o) => s + o.votes, 0);
  return {
    id: p.id,
    question: p.question,
    options,
    totalVotes,
    createdBy: p.creatorName,
    createdAt: Number(p.createdAt) / 1_000_000,
    isClosed: p.status === "closed",
  };
}

export function useDemoUser() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<User>({
    queryKey: ["demoUser"],
    queryFn: async () => {
      if (!actor) throw new Error("Actor not ready");
      return actor.getDemoUser();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function usePosts() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Post[]>({
    queryKey: ["posts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getPosts();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30 * 1000,
  });
}

export function useMatchProfiles() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Profile[]>({
    queryKey: ["matchProfiles"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMatchProfiles();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30 * 1000,
  });
}

export function useMatches() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Match[]>({
    queryKey: ["matches"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMatches();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30 * 1000,
  });
}

export function useAddMatch() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profileId: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.addMatch(profileId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["matches"] });
      queryClient.invalidateQueries({ queryKey: ["matchProfiles"] });
    },
  });
}

export function useRejectProfile() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (profileId: bigint) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.rejectProfile(profileId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["matchProfiles"] });
    },
  });
}

export function useConversations() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Conversation[]>({
    queryKey: ["conversations"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getConversations();
    },
    enabled: !!actor && !isFetching,
    staleTime: 30 * 1000,
  });
}

export function useMessages(conversationId: bigint | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Message[]>({
    queryKey: ["messages", String(conversationId)],
    queryFn: async () => {
      if (!actor || conversationId === null) return [];
      return actor.getMessages(conversationId);
    },
    enabled: !!actor && !isFetching && conversationId !== null,
    staleTime: 0,
    refetchInterval: conversationId !== null ? 2500 : false,
  });
}

export function useSendMessage() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      conversationId,
      text,
    }: {
      conversationId: bigint;
      text: string;
    }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.sendMessage(conversationId, text);
    },
    onSuccess: (_data, variables) => {
      queryClient.invalidateQueries({
        queryKey: ["messages", String(variables.conversationId)],
      });
      queryClient.invalidateQueries({ queryKey: ["conversations"] });
    },
  });
}

export function useModules() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<AppModule[]>({
    queryKey: ["modules"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getModules();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useJobs() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<JobListing[]>({
    queryKey: ["jobs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getJobs() as unknown as JobListing[];
    },
    enabled: !!actor && !isFetching,
    staleTime: 60 * 1000,
  });
}

export function useApplyJob() {
  const { actor } = useBackendActor();
  return useMutation({
    mutationFn: async (jobId: string) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.applyJob(jobId);
    },
  });
}

export function useEvents() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Event[]>({
    queryKey: ["events"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getEvents() as unknown as Event[];
    },
    enabled: !!actor && !isFetching,
    staleTime: 60 * 1000,
  });
}

export function useRsvpEvent() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (eventId: string) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.rsvpEvent(eventId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["events"] });
    },
  });
}

// ── Live Sessions ─────────────────────────────────────────────────────────────

export function useLiveSessions() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<LiveSession[]>({
    queryKey: ["liveSessions"],
    queryFn: async () => {
      if (!actor) return DEMO_LIVE_SESSIONS;
      try {
        const sessions = await actor.getLiveSessions();
        const mapped = sessions.map(mapLiveSession);
        return mapped.length > 0 ? mapped : DEMO_LIVE_SESSIONS;
      } catch {
        return DEMO_LIVE_SESSIONS;
      }
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchInterval: 2500,
  });
}

export function useCreateLiveSession() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (title: string) => {
      if (!actor) throw new Error("Actor not ready");
      const session = await actor.createLiveSession(title);
      return mapLiveSession(session);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["liveSessions"] });
    },
  });
}

export function useEndLiveSession() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (sessionId: string) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.endLiveSession(sessionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["liveSessions"] });
    },
  });
}

export function useSendLiveChat() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      sessionId,
      senderName,
      text,
    }: { sessionId: string; senderName: string; text: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.sendLiveChat(sessionId, senderName, text);
    },
    onSuccess: (_d, v) => {
      queryClient.invalidateQueries({
        queryKey: ["liveChatMessages", v.sessionId],
      });
    },
  });
}

export function useLiveChatMessages(sessionId: string | null) {
  const { actor, isFetching } = useBackendActor();
  return useQuery<LiveChatMessage[]>({
    queryKey: ["liveChatMessages", sessionId],
    queryFn: async () => {
      if (!actor || !sessionId) return [];
      try {
        const msgs = await actor.getLiveChatMessages(sessionId);
        return msgs.map(mapChatMessage);
      } catch {
        return [];
      }
    },
    enabled: !!actor && !isFetching && !!sessionId,
    staleTime: 0,
    refetchInterval: sessionId ? 2500 : false,
  });
}

// ── Polls ─────────────────────────────────────────────────────────────────────

export function usePolls() {
  const { actor, isFetching } = useBackendActor();
  return useQuery<Poll[]>({
    queryKey: ["polls"],
    queryFn: async () => {
      if (!actor) return DEMO_POLLS;
      try {
        const polls = await actor.getPolls();
        const mapped = polls.map(mapPoll);
        return mapped.length > 0 ? mapped : DEMO_POLLS;
      } catch {
        return DEMO_POLLS;
      }
    },
    enabled: !!actor && !isFetching,
    staleTime: 0,
    refetchInterval: 2500,
  });
}

export function useCreatePoll() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      question,
      options,
    }: { question: string; options: string[] }) => {
      if (!actor) throw new Error("Actor not ready");
      const poll = await actor.createPoll(question, options);
      return mapPoll(poll);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["polls"] });
    },
  });
}

export function useVotePoll() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      pollId,
      optionId,
      voterName,
    }: { pollId: string; optionId: string; voterName: string }) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.votePoll(pollId, optionId, voterName);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["polls"] });
    },
  });
}

export function useClosePoll() {
  const { actor } = useBackendActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (pollId: string) => {
      if (!actor) throw new Error("Actor not ready");
      return actor.closePoll(pollId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["polls"] });
    },
  });
}

// ── Business Pages ─────────────────────────────────────────────────────────────

export function useBusinessPages() {
  return useQuery<BusinessPage[]>({
    queryKey: ["businessPages"],
    queryFn: async () => DEMO_BUSINESS_PAGES,
    staleTime: 60 * 1000,
  });
}

export function useBusinessPage(id: string | null) {
  return useQuery<BusinessPage | null>({
    queryKey: ["businessPage", id],
    queryFn: async () => {
      if (!id) return null;
      return DEMO_BUSINESS_PAGES.find((p) => p.id === id) ?? null;
    },
    enabled: !!id,
    staleTime: 60 * 1000,
  });
}

export function useFollowBusinessPage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      pageId,
      follow,
    }: { pageId: string; follow: boolean }) => {
      // Optimistic update via mock
      return { pageId, follow };
    },
    onSuccess: (_d, vars) => {
      queryClient.setQueryData<BusinessPage[]>(["businessPages"], (old) =>
        (old ?? []).map((p) =>
          p.id === vars.pageId
            ? {
                ...p,
                isFollowing: vars.follow,
                followerCount: vars.follow
                  ? p.followerCount + 1
                  : p.followerCount - 1,
              }
            : p,
        ),
      );
      queryClient.setQueryData<BusinessPage | null>(
        ["businessPage", vars.pageId],
        (old) =>
          old
            ? {
                ...old,
                isFollowing: vars.follow,
                followerCount: vars.follow
                  ? old.followerCount + 1
                  : old.followerCount - 1,
              }
            : old,
      );
    },
  });
}

export function useCreateBusinessPage() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      name: string;
      tagline: string;
      sector: string;
      about: string;
    }) => {
      await new Promise((r) => setTimeout(r, 800));
      const newPage: BusinessPage = {
        id: `bp_${Date.now()}`,
        name: data.name,
        tagline: data.tagline,
        about: data.about,
        sector: data.sector,
        stage: "Early Stage",
        logoInitial: data.name.charAt(0).toUpperCase(),
        logoColor: "linear-gradient(135deg, #00C9A7, #3B82F6)",
        coverGradient: "linear-gradient(135deg, #00C9A7 0%, #3B82F6 100%)",
        followerCount: 1,
        isFollowing: false,
        isOwner: true,
        location: "India",
        foundedYear: new Date().getFullYear(),
        teamSize: "1-10",
        funding: "Bootstrapped",
        mission: data.about,
        verified: false,
        createdAt: Date.now(),
      };
      return newPage;
    },
    onSuccess: (newPage) => {
      queryClient.setQueryData<BusinessPage[]>(["businessPages"], (old) => [
        newPage,
        ...(old ?? []),
      ]);
    },
  });
}

// ── Post Reactions ─────────────────────────────────────────────────────────────

export function usePostReactions(postId: string) {
  return useQuery<PostReactions>({
    queryKey: ["postReactions", postId],
    queryFn: async () =>
      DEMO_POST_REACTIONS[postId] ?? {
        love: 0,
        celebrate: 0,
        thoughtful: 0,
        clap: 0,
        support: 0,
        voteUp: 0,
        voteDown: 0,
        avgRating: 0,
        ratingCount: 0,
        shareCount: 0,
        userReaction: null,
      },
    staleTime: 30 * 1000,
  });
}

export function useReactToPost() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      postId,
      reaction,
    }: {
      postId: string;
      reaction: ReactionType | null;
    }) => {
      return { postId, reaction };
    },
    onSuccess: (_d, vars) => {
      queryClient.setQueryData<PostReactions>(
        ["postReactions", vars.postId],
        (old) => {
          if (!old) return old;
          const prev = old.userReaction;
          const updated = { ...old, userReaction: vars.reaction };
          // Decrement previous
          if (prev && prev !== "rating" && prev !== "share") {
            const key = reactionKey(prev);
            if (key) updated[key] = Math.max(0, (old[key] as number) - 1);
          }
          // Increment new
          if (
            vars.reaction &&
            vars.reaction !== "rating" &&
            vars.reaction !== "share"
          ) {
            const key = reactionKey(vars.reaction);
            if (key) updated[key] = (old[key] as number) + 1;
          }
          return updated;
        },
      );
    },
  });
}

function reactionKey(
  r: ReactionType,
):
  | keyof Pick<
      PostReactions,
      | "love"
      | "celebrate"
      | "thoughtful"
      | "clap"
      | "support"
      | "voteUp"
      | "voteDown"
    >
  | null {
  const map: Record<
    string,
    keyof Pick<
      PostReactions,
      | "love"
      | "celebrate"
      | "thoughtful"
      | "clap"
      | "support"
      | "voteUp"
      | "voteDown"
    >
  > = {
    love: "love",
    celebrate: "celebrate",
    thoughtful: "thoughtful",
    clap: "clap",
    support: "support",
    voteUp: "voteUp",
    voteDown: "voteDown",
  };
  return map[r] ?? null;
}

// ── Business Analytics ─────────────────────────────────────────────────────────

export function useBusinessAnalytics(
  pageId: string | null,
  period: 7 | 30 | 90 = 30,
) {
  return useQuery<BusinessAnalytics | null>({
    queryKey: ["businessAnalytics", pageId, period],
    queryFn: async () => {
      if (!pageId) return null;
      return generateAnalytics(pageId, period);
    },
    enabled: !!pageId,
    staleTime: 2 * 60 * 1000,
  });
}

// ── Startup Rating ─────────────────────────────────────────────────────────────

export function useStartupRatings(startupId: string | null) {
  return useQuery<StartupRatingSummary | null>({
    queryKey: ["startupRatings", startupId],
    queryFn: async () => {
      if (!startupId) return null;
      const ratings = DEMO_STARTUP_RATINGS.filter(
        (r) => r.startupId === startupId,
      );
      if (ratings.length === 0) return null;
      return {
        startupId,
        startupName: ratings[0].startupName,
        avgTraction: avg(ratings.map((r) => r.traction)),
        avgTeam: avg(ratings.map((r) => r.team)),
        avgMarket: avg(ratings.map((r) => r.market)),
        avgProduct: avg(ratings.map((r) => r.product)),
        avgFunding: avg(ratings.map((r) => r.funding)),
        avgOverall: avg(ratings.map((r) => r.overallScore)),
        totalRatings: ratings.length,
      };
    },
    enabled: !!startupId,
    staleTime: 60 * 1000,
  });
}

export function useAllStartupRatings() {
  return useQuery<StartupRatingSummary[]>({
    queryKey: ["allStartupRatings"],
    queryFn: async () => {
      const grouped = new Map<string, StartupRating[]>();
      for (const r of DEMO_STARTUP_RATINGS) {
        const arr = grouped.get(r.startupId) ?? [];
        arr.push(r);
        grouped.set(r.startupId, arr);
      }
      return Array.from(grouped.entries()).map(([sid, ratings]) => ({
        startupId: sid,
        startupName: ratings[0].startupName,
        avgTraction: avg(ratings.map((r) => r.traction)),
        avgTeam: avg(ratings.map((r) => r.team)),
        avgMarket: avg(ratings.map((r) => r.market)),
        avgProduct: avg(ratings.map((r) => r.product)),
        avgFunding: avg(ratings.map((r) => r.funding)),
        avgOverall: avg(ratings.map((r) => r.overallScore)),
        totalRatings: ratings.length,
      }));
    },
    staleTime: 60 * 1000,
  });
}

export function useRateStartup() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: {
      startupId: string;
      startupName: string;
      traction: number;
      team: number;
      market: number;
      product: number;
      funding: number;
      comment: string;
    }) => {
      await new Promise((r) => setTimeout(r, 600));
      const overallScore =
        (data.traction +
          data.team +
          data.market +
          data.product +
          data.funding) /
        5;
      const newRating: StartupRating = {
        id: `sr_${Date.now()}`,
        startupId: data.startupId,
        startupName: data.startupName,
        raterId: "demo_user",
        raterName: "Arjun Sharma",
        traction: data.traction,
        team: data.team,
        market: data.market,
        product: data.product,
        funding: data.funding,
        overallScore,
        comment: data.comment,
        createdAt: Date.now(),
      };
      DEMO_STARTUP_RATINGS.push(newRating);
      return newRating;
    },
    onSuccess: (_d, vars) => {
      queryClient.invalidateQueries({
        queryKey: ["startupRatings", vars.startupId],
      });
      queryClient.invalidateQueries({ queryKey: ["allStartupRatings"] });
    },
  });
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function avg(nums: number[]): number {
  if (nums.length === 0) return 0;
  return Math.round((nums.reduce((s, n) => s + n, 0) / nums.length) * 10) / 10;
}

function generateAnalytics(
  pageId: string,
  period: 7 | 30 | 90,
): BusinessAnalytics {
  const seed = pageId.charCodeAt(0) + pageId.charCodeAt(1);
  const dataPoints = Array.from({ length: period }, (_, i) => {
    const noise = Math.sin(i + seed) * 30 + Math.cos(i * 0.5 + seed) * 20;
    return {
      day: `Day ${i + 1}`,
      impressions: Math.max(50, Math.round(200 + noise + i * 3)),
      followerGrowth: Math.max(
        0,
        Math.round(5 + Math.sin(i + seed) * 4 + i * 0.2),
      ),
      engagement: Math.max(1, Math.round(12 + noise * 0.1 + i * 0.15)),
      clicks: Math.max(5, Math.round(40 + noise * 0.5 + i)),
    };
  });
  const totalImpressions = dataPoints.reduce((s, d) => s + d.impressions, 0);
  const totalClicks = dataPoints.reduce((s, d) => s + d.clicks, 0);
  const page = DEMO_BUSINESS_PAGES.find((p) => p.id === pageId);
  return {
    pageId,
    period,
    totalImpressions,
    impressionsDelta: 12.4,
    followerCount: page?.followerCount ?? 1000,
    followerDelta: 8.2,
    engagementRate: 4.8,
    engagementDelta: 1.3,
    totalClicks,
    clicksDelta: 6.7,
    dataPoints,
    topPosts: [
      {
        id: "p1",
        text: "Excited to announce our Series A...",
        impressions: 8400,
        engagement: 6.2,
      },
      {
        id: "p2",
        text: "We just hit 100K users! 🚀",
        impressions: 6200,
        engagement: 8.1,
      },
      {
        id: "p3",
        text: "Hiring Senior Engineers — join us!",
        impressions: 4800,
        engagement: 4.9,
      },
    ],
  };
}

// ── Demo fallback data ────────────────────────────────────────────────────────

const DEMO_LIVE_SESSIONS: LiveSession[] = [
  {
    id: "ls1",
    title: "India's FinTech Revolution: Next Unicorns",
    hostName: "Ananya Singh",
    startedAt: Date.now() - 8 * 60 * 1000,
    viewerCount: 342,
    status: "live",
  },
  {
    id: "ls2",
    title: "Fundraising Masterclass: Series A Secrets",
    hostName: "Rohit Mehra",
    startedAt: Date.now() - 22 * 60 * 1000,
    viewerCount: 187,
    status: "live",
  },
  {
    id: "ls3",
    title: "Building AI Products in India — Live Q&A",
    hostName: "Priya Kapoor",
    startedAt: Date.now() - 3 * 60 * 1000,
    viewerCount: 509,
    status: "live",
  },
];

const DEMO_POLLS: Poll[] = [
  {
    id: "p1",
    question: "What's the biggest challenge for Indian startups in 2026?",
    options: [
      { id: "p1o1", text: "Access to Capital", votes: 1240 },
      { id: "p1o2", text: "Talent Retention", votes: 876 },
      { id: "p1o3", text: "Regulatory Compliance", votes: 542 },
      { id: "p1o4", text: "Market Competition", votes: 398 },
    ],
    totalVotes: 3056,
    createdBy: "Vikram Iyer",
    createdAt: Date.now() - 3 * 60 * 60 * 1000,
    isClosed: false,
  },
  {
    id: "p2",
    question: "Which sector will see the most VC funding in H2 2026?",
    options: [
      { id: "p2o1", text: "AI & ML", votes: 2100 },
      { id: "p2o2", text: "FinTech", votes: 980 },
      { id: "p2o3", text: "HealthTech", votes: 760 },
      { id: "p2o4", text: "CleanTech", votes: 430 },
    ],
    totalVotes: 4270,
    createdBy: "Meera Pillai",
    createdAt: Date.now() - 6 * 60 * 60 * 1000,
    isClosed: false,
  },
  {
    id: "p3",
    question: "Best path to Product-Market Fit for B2B SaaS?",
    options: [
      { id: "p3o1", text: "Start with 10 design partners", votes: 1820 },
      { id: "p3o2", text: "Launch free tier, convert later", votes: 940 },
      { id: "p3o3", text: "Cold outbound sales from day 1", votes: 310 },
    ],
    totalVotes: 3070,
    createdBy: "Kiran Desai",
    createdAt: Date.now() - 12 * 60 * 60 * 1000,
    isClosed: true,
  },
];

export const DEMO_BUSINESS_PAGES: BusinessPage[] = [
  {
    id: "bp1",
    name: "QuantumLeap AI",
    tagline: "Making AI accessible for every Indian business",
    about:
      "QuantumLeap AI is building the next generation of AI-powered automation tools for SMEs in India. We help traditional businesses leverage cutting-edge ML to streamline operations, reduce costs, and compete in the digital age.",
    sector: "AI/ML",
    stage: "Series A",
    logoInitial: "Q",
    logoColor: "linear-gradient(135deg, #6366F1, #8B5CF6)",
    coverGradient:
      "linear-gradient(135deg, #0F0C29 0%, #302B63 50%, #24243e 100%)",
    followerCount: 12500,
    isFollowing: true,
    isOwner: true,
    website: "https://quantumleap.ai",
    location: "Bengaluru, India",
    foundedYear: 2022,
    teamSize: "51-200",
    funding: "₹42Cr Series A",
    mission:
      "Democratize AI adoption across India's 63 million SMEs through affordable, easy-to-use automation platforms.",
    verified: true,
    createdAt: Date.now() - 180 * 86400000,
  },
  {
    id: "bp2",
    name: "PayFlow India",
    tagline: "Powering payments for the next billion Indians",
    about:
      "PayFlow is India's fastest-growing payment infrastructure platform, enabling businesses to accept, manage, and disburse payments with zero complexity. Trusted by 50,000+ merchants.",
    sector: "FinTech",
    stage: "Series B",
    logoInitial: "P",
    logoColor: "linear-gradient(135deg, #00C9A7, #3B82F6)",
    coverGradient: "linear-gradient(135deg, #0A2342 0%, #1E3A5F 100%)",
    followerCount: 28400,
    isFollowing: false,
    isOwner: false,
    website: "https://payflow.in",
    location: "Mumbai, India",
    foundedYear: 2020,
    teamSize: "201-500",
    funding: "₹200Cr Series B",
    mission: "Build the payment rails that power India's digital economy.",
    verified: true,
    createdAt: Date.now() - 365 * 86400000,
  },
  {
    id: "bp3",
    name: "MedEase Health",
    tagline: "Digital health for Bharat",
    about:
      "MedEase is bridging the healthcare access gap in Tier 2/3 India through telemedicine, AI diagnostics, and affordable health plans. Serving 2M+ patients across 800+ districts.",
    sector: "HealthTech",
    stage: "Series A",
    logoInitial: "M",
    logoColor: "linear-gradient(135deg, #10B981, #059669)",
    coverGradient: "linear-gradient(135deg, #064E3B 0%, #065F46 100%)",
    followerCount: 9800,
    isFollowing: false,
    isOwner: false,
    website: "https://medease.health",
    location: "Hyderabad, India",
    foundedYear: 2021,
    teamSize: "51-200",
    funding: "₹28Cr Series A",
    mission: "Quality healthcare for every Indian, regardless of geography.",
    verified: true,
    createdAt: Date.now() - 240 * 86400000,
  },
  {
    id: "bp4",
    name: "LexAI",
    tagline: "Your AI-powered legal co-pilot",
    about:
      "LexAI automates contract drafting, review, and compliance for startups and enterprises. Reduce legal costs by 70% and get answers in seconds, not days.",
    sector: "LegalTech",
    stage: "Seed",
    logoInitial: "L",
    logoColor: "linear-gradient(135deg, #F59E0B, #EF4444)",
    coverGradient: "linear-gradient(135deg, #1C0A00 0%, #3D1A00 100%)",
    followerCount: 3200,
    isFollowing: false,
    isOwner: false,
    website: "https://lexai.in",
    location: "Delhi, India",
    foundedYear: 2023,
    teamSize: "11-50",
    funding: "₹5Cr Seed",
    mission:
      "Make legal expertise accessible to every startup founder in India.",
    verified: false,
    createdAt: Date.now() - 90 * 86400000,
  },
  {
    id: "bp5",
    name: "GreenEnergy AI",
    tagline: "Intelligent energy for a sustainable India",
    about:
      "GreenEnergy AI deploys machine learning to optimize solar and wind energy production across India. Our platform manages 2GW+ of renewable capacity for utility companies and industrial consumers.",
    sector: "CleanTech",
    stage: "Series A",
    logoInitial: "G",
    logoColor: "linear-gradient(135deg, #10B981, #3B82F6)",
    coverGradient: "linear-gradient(135deg, #022C22 0%, #064E3B 100%)",
    followerCount: 6700,
    isFollowing: false,
    isOwner: false,
    website: "https://greenenergyai.in",
    location: "Pune, India",
    foundedYear: 2021,
    teamSize: "51-200",
    funding: "₹65Cr Series A",
    mission: "Accelerate India's transition to 500GW renewable energy by 2030.",
    verified: true,
    createdAt: Date.now() - 300 * 86400000,
  },
  {
    id: "bp6",
    name: "AgriSense",
    tagline: "IoT intelligence for India's 150M farmers",
    about:
      "AgriSense connects farmers to precision agriculture through IoT sensors, AI crop advisory, and direct market access. Helping farmers increase yield by 35% and income by 50%.",
    sector: "AgriTech",
    stage: "Pre-Series A",
    logoInitial: "A",
    logoColor: "linear-gradient(135deg, #F59E0B, #10B981)",
    coverGradient: "linear-gradient(135deg, #1A2A1A 0%, #2D4A2D 100%)",
    followerCount: 4100,
    isFollowing: false,
    isOwner: false,
    website: "https://agrisense.in",
    location: "Jaipur, India",
    foundedYear: 2022,
    teamSize: "11-50",
    funding: "₹8Cr Pre-Series A",
    mission:
      "Double the income of Indian farmers through precision agriculture technology.",
    verified: false,
    createdAt: Date.now() - 150 * 86400000,
  },
];

const DEMO_POST_REACTIONS: Record<string, PostReactions> = {
  "1": {
    love: 124,
    celebrate: 87,
    thoughtful: 23,
    clap: 48,
    support: 15,
    voteUp: 312,
    voteDown: 8,
    avgRating: 4.6,
    ratingCount: 34,
    shareCount: 45,
    userReaction: null,
  },
  "2": {
    love: 63,
    celebrate: 44,
    thoughtful: 91,
    clap: 28,
    support: 37,
    voteUp: 182,
    voteDown: 12,
    avgRating: 4.2,
    ratingCount: 18,
    shareCount: 29,
    userReaction: null,
  },
  "3": {
    love: 89,
    celebrate: 156,
    thoughtful: 45,
    clap: 77,
    support: 22,
    voteUp: 319,
    voteDown: 5,
    avgRating: 4.8,
    ratingCount: 52,
    shareCount: 67,
    userReaction: null,
  },
};

const DEMO_STARTUP_RATINGS: StartupRating[] = [
  {
    id: "sr1",
    startupId: "bp1",
    startupName: "QuantumLeap AI",
    raterId: "u1",
    raterName: "Priya Nair",
    traction: 8.5,
    team: 9.0,
    market: 9.5,
    product: 8.8,
    funding: 7.5,
    overallScore: 8.7,
    comment:
      "Exceptional product-market fit and strong founding team. AI tooling for SMEs is a massive opportunity.",
    createdAt: Date.now() - 30 * 86400000,
  },
  {
    id: "sr2",
    startupId: "bp1",
    startupName: "QuantumLeap AI",
    raterId: "u2",
    raterName: "Vikram Mehta",
    traction: 7.8,
    team: 8.5,
    market: 9.0,
    product: 8.2,
    funding: 8.0,
    overallScore: 8.3,
    comment:
      "Strong unit economics and clear enterprise GTM. Series A validation speaks for itself.",
    createdAt: Date.now() - 15 * 86400000,
  },
  {
    id: "sr3",
    startupId: "bp2",
    startupName: "PayFlow India",
    raterId: "u3",
    raterName: "Ananya Singh",
    traction: 9.2,
    team: 9.5,
    market: 10.0,
    product: 9.0,
    funding: 9.5,
    overallScore: 9.4,
    comment:
      "Category leader in B2B payments. Execution has been flawless — strong moat building.",
    createdAt: Date.now() - 45 * 86400000,
  },
  {
    id: "sr4",
    startupId: "bp3",
    startupName: "MedEase Health",
    raterId: "u4",
    raterName: "Rohit Mehra",
    traction: 7.5,
    team: 8.0,
    market: 9.5,
    product: 7.8,
    funding: 7.0,
    overallScore: 7.96,
    comment:
      "Massive social impact potential. Execution in Tier 2/3 markets is genuinely hard — need to watch churn.",
    createdAt: Date.now() - 20 * 86400000,
  },
  {
    id: "sr5",
    startupId: "bp4",
    startupName: "LexAI",
    raterId: "u5",
    raterName: "Meera Pillai",
    traction: 6.5,
    team: 8.5,
    market: 8.0,
    product: 7.5,
    funding: 5.5,
    overallScore: 7.2,
    comment:
      "LegalTech is fragmented in India — early mover advantage if they can close enterprise deals fast.",
    createdAt: Date.now() - 10 * 86400000,
  },
];
