/* eslint-disable */
// @ts-nocheck

// Consolidating backend types and fetch client to redirect Dfinity actor queries to Next.js API routes

export class ExternalBlob {
    _blob?: Uint8Array<ArrayBuffer> | null;
    directURL: string;
    onProgress?: (percentage: number) => void = undefined;
    private constructor(directURL: string, blob: Uint8Array<ArrayBuffer> | null){
        if (blob) {
            this._blob = blob;
        }
        this.directURL = directURL;
    }
    static fromURL(url: string): ExternalBlob {
        return new ExternalBlob(url, null);
    }
    static fromBytes(blob: Uint8Array<ArrayBuffer>): ExternalBlob {
        const url = URL.createObjectURL(new Blob([
            new Uint8Array(blob)
        ], {
            type: 'application/octet-stream'
        }));
        return new ExternalBlob(url, blob);
    }
    public async getBytes(): Promise<Uint8Array<ArrayBuffer>> {
        if (this._blob) {
            return this._blob;
        }
        const response = await fetch(this.directURL);
        const blob = await response.blob();
        this._blob = new Uint8Array(await blob.arrayBuffer());
        return this._blob;
    }
    public getDirectURL(): string {
        return this.directURL;
    }
    public withUploadProgress(onProgress: (percentage: number) => void): ExternalBlob {
        this.onProgress = onProgress;
        return this;
    }
}

// ── Mapping Helpers for Next.js JSON (strings/numbers) to Frontend Types (BigInt) ──

const mapUser = (u: any): any => {
  if (!u) return u;
  return {
    ...u,
    id: BigInt(u.id),
    earnings: BigInt(u.earnings || 0),
    skills: typeof u.skills === "string" ? JSON.parse(u.skills) : (u.skills || []),
  };
};

const mapWalletTransaction = (tx: any): any => {
  if (!tx) return tx;
  return {
    ...tx,
    id: BigInt(tx.id),
    userId: BigInt(tx.userId),
    amount: BigInt(tx.amount),
    timestamp: BigInt(tx.timestamp),
  };
};

const mapProfile = (p: any): any => {
  if (!p) return p;
  return {
    ...p,
    id: BigInt(p.id),
    skills: typeof p.skills === "string" ? JSON.parse(p.skills) : (p.skills || []),
  };
};

const mapMatch = (m: any): any => {
  if (!m) return m;
  return {
    ...m,
    profileId: BigInt(m.profileId),
    matchedAt: BigInt(m.matchedAt),
  };
};

const mapMessage = (m: any): any => {
  if (!m) return m;
  return {
    ...m,
    id: BigInt(m.id),
    conversationId: BigInt(m.conversationId),
    senderId: BigInt(m.senderId),
    timestamp: BigInt(m.timestamp),
  };
};

const mapConversation = (c: any): any => {
  if (!c) return c;
  return {
    ...c,
    id: BigInt(c.id),
    lastMessageTime: BigInt(c.lastMessageTime),
    unreadCount: BigInt(c.unreadCount || 0),
    messages: (c.messages || []).map(mapMessage),
  };
};

const mapPost = (p: any): any => {
  if (!p) return p;
  return {
    ...p,
    id: BigInt(p.id),
    authorId: BigInt(p.authorId),
    likes: BigInt(p.likes || 0),
    timestamp: BigInt(p.timestamp),
    tags: typeof p.tags === "string" ? JSON.parse(p.tags) : (p.tags || []),
    comments: (p.comments || []).map((c: any) => ({
      ...c,
      id: BigInt(c.id),
      timestamp: BigInt(c.timestamp),
    })),
    reactions: p.reactions ? {
      love: BigInt(p.reactions.love || 0),
      celebrate: BigInt(p.reactions.celebrate || 0),
      thoughtful: BigInt(p.reactions.thoughtful || 0),
      clap: BigInt(p.reactions.clap || 0),
      support: BigInt(p.reactions.support || 0),
      voteUp: BigInt(p.reactions.voteUp || 0),
      voteDown: BigInt(p.reactions.voteDown || 0),
      ratingCount: BigInt(p.reactions.ratingCount || 0),
      rating: BigInt(p.reactions.rating || 0),
    } : {
      love: 0n, celebrate: 0n, thoughtful: 0n, clap: 0n, support: 0n,
      voteUp: 0n, voteDown: 0n, ratingCount: 0n, rating: 0n
    }
  };
};

const mapJobListing = (jl: any): any => {
  if (!jl) return jl;
  return {
    ...jl,
    postedAt: BigInt(jl.postedAt),
    applicants: BigInt(jl.applicants || 0),
    skills: typeof jl.skills === "string" ? JSON.parse(jl.skills) : (jl.skills || []),
  };
};

const mapEvent = (e: any): any => {
  if (!e) return e;
  return {
    ...e,
    maxAttendees: BigInt(e.maxAttendees || 0),
    attendees: BigInt(e.attendees || 0),
    tags: typeof e.tags === "string" ? JSON.parse(e.tags) : (e.tags || []),
  };
};

const mapLiveSession = (ls: any): any => {
  if (!ls) return ls;
  return {
    ...ls,
    startTime: BigInt(ls.startTime),
    viewerCount: BigInt(ls.viewerCount || 0),
  };
};

const mapChatMessage = (cm: any): any => {
  if (!cm) return cm;
  return {
    ...cm,
    timestamp: BigInt(cm.timestamp),
  };
};

const mapPoll = (p: any): any => {
  if (!p) return p;
  return {
    ...p,
    createdAt: BigInt(p.createdAt),
    voters: typeof p.voters === "string" ? JSON.parse(p.voters) : (p.voters || []),
    options: (p.options || []).map((o: any) => ({
      ...o,
      votes: BigInt(o.votes || 0),
    })),
  };
};

const mapBusinessPage = (b: any): any => {
  if (!b) return b;
  return {
    ...b,
    id: BigInt(b.id),
    ownerId: BigInt(b.ownerId || 1n),
    followerCount: BigInt(b.followerCount || 0),
    createdAt: BigInt(b.createdAt),
  };
};

const mapBusinessPagePost = (bp: any): any => {
  if (!bp) return bp;
  return {
    ...bp,
    id: BigInt(bp.id),
    pageId: BigInt(bp.pageId),
    timestamp: BigInt(bp.timestamp),
    reactions: bp.reactions ? {
      love: BigInt(bp.reactions.love || 0),
      celebrate: BigInt(bp.reactions.celebrate || 0),
      thoughtful: BigInt(bp.reactions.thoughtful || 0),
      clap: BigInt(bp.reactions.clap || 0),
      support: BigInt(bp.reactions.support || 0),
    } : {
      love: 0n, celebrate: 0n, thoughtful: 0n, clap: 0n, support: 0n
    }
  };
};

const mapBusinessAnalytics = (ba: any): any => {
  if (!ba) return ba;
  return {
    ...ba,
    impressions: BigInt(ba.impressions || 0),
    profileVisits: BigInt(ba.profileVisits || 0),
    postReach: BigInt(ba.postReach || 0),
    followerGrowth: BigInt(ba.followerGrowth || 0),
    pageId: BigInt(ba.pageId),
    topPosts: (ba.topPosts || []).map((tp: any) => ({
      ...tp,
      reach: BigInt(tp.reach || 0),
      reactions: BigInt(tp.reactions || 0),
      postId: BigInt(tp.postId),
    })),
  };
};

const mapAdPromotion = (ap: any): any => {
  if (!ap) return ap;
  return {
    ...ap,
    id: BigInt(ap.id),
    ownerId: BigInt(ap.ownerId),
    clicks: BigInt(ap.clicks || 0),
    impressions: BigInt(ap.impressions || 0),
    conversions: BigInt(ap.conversions || 0),
    budget: BigInt(ap.budget || 0),
    spent: BigInt(ap.spent || 0),
    duration: BigInt(ap.duration || 0),
    createdAt: BigInt(ap.createdAt),
  };
};

const mapStartupRatingSummary = (srs: any): any => {
  if (!srs) return srs;
  return {
    ...srs,
    totalRatings: BigInt(srs.totalRatings || 0),
    revenueMultiple: srs.revenueMultiple ? BigInt(srs.revenueMultiple) : undefined,
    valuation: srs.valuation ? BigInt(srs.valuation) : undefined,
    avgTeam: BigInt(srs.avgTeam || 0),
    avgOverall: BigInt(srs.avgOverall || 0),
    avgTraction: BigInt(srs.avgTraction || 0),
    avgFunding: BigInt(srs.avgFunding || 0),
    avgProduct: BigInt(srs.avgProduct || 0),
    avgMarket: BigInt(srs.avgMarket || 0),
  };
};

const mapStartupRating = (sr: any): any => {
  if (!sr) return sr;
  return {
    ...sr,
    id: BigInt(sr.id),
    overallScore: BigInt(sr.overallScore || 0),
    createdAt: BigInt(sr.createdAt),
    team: BigInt(sr.team || 0),
    ratedBy: BigInt(sr.ratedBy || 1n),
    traction: BigInt(sr.traction || 0),
    market: BigInt(sr.market || 0),
    funding: BigInt(sr.funding || 0),
    product: BigInt(sr.product || 0),
  };
};

const mapAppModule = (am: any): any => {
  if (!am) return am;
  return {
    ...am,
    id: BigInt(am.id),
  };
};

// ── HTTP API Client Class ──

async function apiRequest(path: string, options?: RequestInit) {
  const response = await fetch(path, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(options?.headers || {}),
    },
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`API Error on ${path}: ${response.status} - ${errorText}`);
  }
  return response.json();
}

export class Backend {
    constructor(private actor: any, private _uploadFile: any, private _downloadFile: any, private processError?: any){}
    
    async addFunds(userId: bigint, amount: bigint): Promise<any> {
      const res = await apiRequest("/api/wallet/add-funds", {
        method: "POST",
        body: JSON.stringify({ userId: userId.toString(), amount: amount.toString() }),
      });
      if (res.error) return { __kind__: "err", err: res.error };
      return { __kind__: "ok", ok: mapWalletTransaction(res.transaction) };
    }

    async addMatch(profileId: bigint): Promise<void> {
      await apiRequest("/api/matches", {
        method: "POST",
        body: JSON.stringify({ profileId: profileId.toString() }),
      });
    }

    async applyJob(jobId: string): Promise<void> {
      await apiRequest("/api/jobs/apply", {
        method: "POST",
        body: JSON.stringify({ jobId }),
      });
    }

    async closePoll(pollId: string): Promise<boolean> {
      const res = await apiRequest("/api/polls/close", {
        method: "POST",
        body: JSON.stringify({ pollId }),
      });
      return res.success;
    }

    async createBusinessPage(name: string, tagline: string, about: string, sector: string, logoUrl: string, coverUrl: string, website: string, location: string): Promise<any> {
      const res = await apiRequest("/api/business", {
        method: "POST",
        body: JSON.stringify({ name, tagline, about, sector, logoUrl, coverUrl, website, location }),
      });
      return mapBusinessPage(res);
    }

    async createBusinessPagePost(pageId: bigint, text: string): Promise<any> {
      const res = await apiRequest(`/api/business/${pageId.toString()}/posts`, {
        method: "POST",
        body: JSON.stringify({ text }),
      });
      return mapBusinessPagePost(res);
    }

    async createLiveSession(title: string): Promise<any> {
      const res = await apiRequest("/api/live", {
        method: "POST",
        body: JSON.stringify({ title }),
      });
      return mapLiveSession(res);
    }

    async createPoll(question: string, options: Array<string>): Promise<any> {
      const res = await apiRequest("/api/polls", {
        method: "POST",
        body: JSON.stringify({ question, options }),
      });
      return mapPoll(res);
    }

    async createPromotion(args: any): Promise<any> {
      const res = await apiRequest("/api/promotions", {
        method: "POST",
        body: JSON.stringify({
          title: args.title,
          duration: args.duration.toString(),
          description: args.description,
          targetAudience: args.targetAudience,
          adType: args.adType,
          ctaUrl: args.ctaUrl,
          budget: args.budget.toString(),
        }),
      });
      return mapAdPromotion(res);
    }

    async endLiveSession(sessionId: string): Promise<boolean> {
      const res = await apiRequest("/api/live/end", {
        method: "POST",
        body: JSON.stringify({ sessionId }),
      });
      return res.success;
    }

    async followBusinessPage(pageId: bigint): Promise<boolean> {
      const res = await apiRequest(`/api/business/${pageId.toString()}/follow`, {
        method: "POST",
      });
      return res.success;
    }

    async getAllStartupRatings(): Promise<any[]> {
      const res = await apiRequest("/api/startups/ratings");
      return res.map(mapStartupRatingSummary);
    }

    async getBusinessAnalytics(pageId: bigint, period: string): Promise<any> {
      const res = await apiRequest(`/api/business/${pageId.toString()}/analytics?period=${period}`);
      if (!res) return null;
      return mapBusinessAnalytics(res);
    }

    async getBusinessPage(pageId: bigint): Promise<any> {
      const res = await apiRequest(`/api/business/${pageId.toString()}`);
      if (!res) return null;
      return mapBusinessPage(res);
    }

    async getBusinessPagePosts(pageId: bigint): Promise<any[]> {
      const res = await apiRequest(`/api/business/${pageId.toString()}/posts`);
      return res.map(mapBusinessPagePost);
    }

    async getBusinessPages(sector: string | null): Promise<any[]> {
      const res = await apiRequest(`/api/business${sector ? `?sector=${encodeURIComponent(sector)}` : ""}`);
      return res.map(mapBusinessPage);
    }

    async getConversations(): Promise<any[]> {
      const res = await apiRequest("/api/messages/conversations");
      return res.map(mapConversation);
    }

    async getDemoUser(): Promise<any> {
      const res = await apiRequest("/api/user");
      return mapUser(res);
    }

    async getEvents(): Promise<any[]> {
      const res = await apiRequest("/api/events");
      return res.map(mapEvent);
    }

    async getJobs(): Promise<any[]> {
      const res = await apiRequest("/api/jobs");
      return res.map(mapJobListing);
    }

    async getLiveChatMessages(sessionId: string): Promise<any[]> {
      const res = await apiRequest(`/api/live/${sessionId}/chat`);
      return res.map(mapChatMessage);
    }

    async getLiveSessions(): Promise<any[]> {
      const res = await apiRequest("/api/live");
      return res.map(mapLiveSession);
    }

    async getMatchProfiles(): Promise<any[]> {
      const res = await apiRequest("/api/matches/profiles");
      return res.map(mapProfile);
    }

    async getMatches(): Promise<any[]> {
      const res = await apiRequest("/api/matches");
      return res.map(mapMatch);
    }

    async getMessages(conversationId: bigint): Promise<any[]> {
      const res = await apiRequest(`/api/messages?conversationId=${conversationId.toString()}`);
      return res.map(mapMessage);
    }

    async getModules(): Promise<any[]> {
      const res = await apiRequest("/api/modules");
      return res.map(mapAppModule);
    }

    async getMyPromotions(ownerId: bigint): Promise<any[]> {
      const res = await apiRequest(`/api/promotions?ownerId=${ownerId.toString()}`);
      return res.map(mapAdPromotion);
    }

    async getPolls(): Promise<any[]> {
      const res = await apiRequest("/api/polls");
      return res.map(mapPoll);
    }

    async getPostReactions(postId: bigint): Promise<any> {
      const res = await apiRequest(`/api/posts/reactions?postId=${postId.toString()}`);
      return {
        love: BigInt(res.love || 0),
        celebrate: BigInt(res.celebrate || 0),
        thoughtful: BigInt(res.thoughtful || 0),
        clap: BigInt(res.clap || 0),
        support: BigInt(res.support || 0),
        voteUp: BigInt(res.voteUp || 0),
        voteDown: BigInt(res.voteDown || 0),
        ratingCount: BigInt(res.ratingCount || 0),
        rating: BigInt(res.rating || 0),
      };
    }

    async getPosts(): Promise<any[]> {
      const res = await apiRequest("/api/posts");
      return res.map(mapPost);
    }

    async getPromotions(): Promise<any[]> {
      const res = await apiRequest("/api/promotions");
      return res.map(mapAdPromotion);
    }

    async getStartupRating(startupId: string): Promise<any> {
      const res = await apiRequest(`/api/startups/rating/${startupId}`);
      if (!res) return null;
      return mapStartupRatingSummary(res);
    }

    async getStartupRatings(startupId: string): Promise<any[]> {
      const res = await apiRequest(`/api/startups/ratings/${startupId}`);
      return res.map(mapStartupRating);
    }

    async getTransactionHistory(userId: bigint): Promise<any[]> {
      const res = await apiRequest(`/api/wallet/transactions?userId=${userId.toString()}`);
      return res.map(mapWalletTransaction);
    }

    async getWalletBalance(userId: bigint): Promise<bigint> {
      const res = await apiRequest(`/api/wallet/balance?userId=${userId.toString()}`);
      return BigInt(res.balance || 0);
    }

    async rateStartup(startupId: string, startupName: string, raterName: string, traction: bigint, team: bigint, market: bigint, product: bigint, funding: bigint, comment: string): Promise<any> {
      const res = await apiRequest("/api/startups/rate", {
        method: "POST",
        body: JSON.stringify({
          startupId,
          startupName,
          raterName,
          traction: traction.toString(),
          team: team.toString(),
          market: market.toString(),
          product: product.toString(),
          funding: funding.toString(),
          comment,
        }),
      });
      return mapStartupRating(res);
    }

    async reactToPost(postId: bigint, reactionType: string): Promise<any> {
      const res = await apiRequest("/api/posts/react", {
        method: "POST",
        body: JSON.stringify({ postId: postId.toString(), reactionType }),
      });
      return {
        love: BigInt(res.love || 0),
        celebrate: BigInt(res.celebrate || 0),
        thoughtful: BigInt(res.thoughtful || 0),
        clap: BigInt(res.clap || 0),
        support: BigInt(res.support || 0),
        voteUp: BigInt(res.voteUp || 0),
        voteDown: BigInt(res.voteDown || 0),
        ratingCount: BigInt(res.ratingCount || 0),
        rating: BigInt(res.rating || 0),
      };
    }

    async rejectProfile(profileId: bigint): Promise<void> {
      await apiRequest("/api/matches/reject", {
        method: "POST",
        body: JSON.stringify({ profileId: profileId.toString() }),
      });
    }

    async requestWithdrawal(userId: bigint, amount: bigint): Promise<any> {
      const res = await apiRequest("/api/wallet/withdraw", {
        method: "POST",
        body: JSON.stringify({ userId: userId.toString(), amount: amount.toString() }),
      });
      if (res.error) return { __kind__: "err", err: res.error };
      return { __kind__: "ok", ok: mapWalletTransaction(res.transaction) };
    }

    async rsvpEvent(eventId: string): Promise<void> {
      await apiRequest("/api/events/rsvp", {
        method: "POST",
        body: JSON.stringify({ eventId }),
      });
    }

    async sendLiveChat(sessionId: string, senderName: string, text: string): Promise<boolean> {
      const res = await apiRequest(`/api/live/${sessionId}/chat`, {
        method: "POST",
        body: JSON.stringify({ senderName, text }),
      });
      return res.success;
    }

    async sendMessage(conversationId: bigint, text: string): Promise<boolean> {
      const res = await apiRequest("/api/messages", {
        method: "POST",
        body: JSON.stringify({ conversationId: conversationId.toString(), text }),
      });
      return res.success;
    }

    async unfollowBusinessPage(pageId: bigint): Promise<boolean> {
      const res = await apiRequest(`/api/business/${pageId.toString()}/unfollow`, {
        method: "POST",
      });
      return res.success;
    }

    async updateBusinessPage(pageId: bigint, name: string, tagline: string, about: string, sector: string, website: string, location: string): Promise<boolean> {
      const res = await apiRequest(`/api/business/${pageId.toString()}`, {
        method: "PUT",
        body: JSON.stringify({ name, tagline, about, sector, website, location }),
      });
      return res.success;
    }

    async updatePromotionStatus(id: bigint, status: string): Promise<any> {
      const res = await apiRequest(`/api/promotions/${id.toString()}/status`, {
        method: "PUT",
        body: JSON.stringify({ status }),
      });
      return res.success ? "ok" : "notFound";
    }

    async votePoll(pollId: string, optionId: string, voterName: string): Promise<boolean> {
      const res = await apiRequest("/api/polls/vote", {
        method: "POST",
        body: JSON.stringify({ pollId, optionId, voterName }),
      });
      return res.success;
    }
}

export function createActor(canisterId: string, _uploadFile: any, _downloadFile: any, options: any = {}): Backend {
    return new Backend(null, _uploadFile, _downloadFile, options.processError);
}
