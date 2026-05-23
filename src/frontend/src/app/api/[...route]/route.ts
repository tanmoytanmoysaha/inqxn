import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/db";

// Global BigInt JSON serialization override for the API execution environment
if (typeof BigInt !== "undefined" && !BigInt.prototype.hasOwnProperty("toJSON")) {
  Object.defineProperty(BigInt.prototype, "toJSON", {
    value: function () {
      return this.toString();
    },
    writable: true,
    configurable: true,
  });
}

// ── GET Request Handler ──
export async function GET(
  request: NextRequest,
  props: { params: Promise<{ route: string[] }> }
) {
  try {
    const { route } = await props.params;
    const path = route.join("/");
    const searchParams = request.nextUrl.searchParams;

    // 1. User Detail
    if (path === "user") {
      const user = await prisma.user.findUnique({ where: { id: 1n } });
      if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });
      return NextResponse.json(user);
    }

    // 2. Wallet Balance
    if (path === "wallet/balance") {
      const userId = searchParams.get("userId") || "1";
      const user = await prisma.user.findUnique({ where: { id: BigInt(userId) } });
      return NextResponse.json({ balance: user ? user.earnings : 0n });
    }

    // 3. Wallet Transactions
    if (path === "wallet/transactions") {
      const userId = searchParams.get("userId") || "1";
      const txs = await prisma.walletTransaction.findMany({
        where: { userId: BigInt(userId) },
        orderBy: { timestamp: "desc" },
      });
      return NextResponse.json(txs);
    }

    // 4. Swipe Matches - compatible profiles
    if (path === "matches/profiles") {
      // Find profiles already matched
      const matches = await prisma.match.findMany({ select: { profileId: true } });
      const matchedIds = matches.map((m) => m.profileId);
      // Retrieve profiles that are not in matches
      const profiles = await prisma.profile.findMany({
        where: {
          id: { notIn: matchedIds },
        },
      });
      return NextResponse.json(profiles);
    }

    // 5. Swipe Matches - matched list
    if (path === "matches") {
      const matches = await prisma.match.findMany({ orderBy: { matchedAt: "desc" } });
      return NextResponse.json(matches);
    }

    // 6. Conversations List
    if (path === "messages/conversations") {
      const convs = await prisma.conversation.findMany({
        orderBy: { lastMessageTime: "desc" },
      });
      // Hydrate messages for each conversation
      const hydrated = await Promise.all(
        convs.map(async (c) => {
          const messages = await prisma.message.findMany({
            where: { conversationId: c.id },
            orderBy: { timestamp: "asc" },
          });
          return { ...c, messages };
        })
      );
      return NextResponse.json(hydrated);
    }

    // 7. Messages in a Conversation
    if (path === "messages") {
      const convId = searchParams.get("conversationId");
      if (!convId) return NextResponse.json({ error: "Missing conversationId" }, { status: 400 });
      const messages = await prisma.message.findMany({
        where: { conversationId: BigInt(convId) },
        orderBy: { timestamp: "asc" },
      });
      return NextResponse.json(messages);
    }

    // 8. Job Board List
    if (path === "jobs") {
      const jobs = await prisma.jobListing.findMany();
      return NextResponse.json(jobs);
    }

    // 9. Event Board List
    if (path === "events") {
      const events = await prisma.event.findMany();
      return NextResponse.json(events);
    }

    // 10. Live stream sessions
    if (path === "live") {
      const sessions = await prisma.liveSession.findMany({
        where: { status: "live" },
        orderBy: { startTime: "desc" },
      });
      return NextResponse.json(sessions);
    }

    // 11. Live chat messages
    if (route[0] === "live" && route[2] === "chat") {
      const sessionId = route[1];
      const messages = await prisma.liveChatMessage.findMany({
        where: { sessionId },
        orderBy: { timestamp: "asc" },
      });
      return NextResponse.json(messages);
    }

    // 12. App Modules
    if (path === "modules") {
      const modules = await prisma.appModule.findMany();
      return NextResponse.json(modules);
    }

    // 13. Feed Posts (with reactions & comments)
    if (path === "posts") {
      const posts = await prisma.post.findMany({
        orderBy: { timestamp: "desc" },
      });
      const hydrated = await Promise.all(
        posts.map(async (p) => {
          const comments = await prisma.comment.findMany({
            where: { postId: p.id },
            orderBy: { timestamp: "asc" },
          });
          let reaction = await prisma.postReaction.findUnique({
            where: { postId: String(p.id) },
          });
          if (!reaction) {
            reaction = {
              postId: String(p.id),
              love: 0n,
              celebrate: 0n,
              thoughtful: 0n,
              clap: 0n,
              support: 0n,
              voteUp: 0n,
              voteDown: 0n,
              ratingCount: 0n,
              rating: 0n,
              shareCount: 0n,
              userReaction: null,
            };
          }
          return {
            ...p,
            comments,
            reactions: reaction,
          };
        })
      );
      return NextResponse.json(hydrated);
    }

    // 14. Single Post Reactions
    if (path === "posts/reactions") {
      const postId = searchParams.get("postId");
      if (!postId) return NextResponse.json({ error: "Missing postId" }, { status: 400 });
      const reaction = await prisma.postReaction.findUnique({
        where: { postId },
      });
      return NextResponse.json(reaction || {
        postId, love: 0n, celebrate: 0n, thoughtful: 0n, clap: 0n, support: 0n,
        voteUp: 0n, voteDown: 0n, ratingCount: 0n, rating: 0n, shareCount: 0n, userReaction: null
      });
    }

    // 15. All Polls
    if (path === "polls") {
      const polls = await prisma.poll.findMany({ orderBy: { createdAt: "desc" } });
      const hydrated = await Promise.all(
        polls.map(async (p) => {
          const options = await prisma.pollOption.findMany({ where: { pollId: p.id } });
          return { ...p, options };
        })
      );
      return NextResponse.json(hydrated);
    }

    // 16. Promotions Advertising
    if (path === "promotions") {
      const ownerId = searchParams.get("ownerId");
      const promos = ownerId
        ? await prisma.adPromotion.findMany({ where: { ownerId: BigInt(ownerId) } })
        : await prisma.adPromotion.findMany();
      return NextResponse.json(promos);
    }

    // 17. Startup Ratings Averages (Summary list)
    if (path === "startups/ratings") {
      const ratings = await prisma.startupRating.findMany();
      // Group by startupId and average scores
      const groups = ratings.reduce((acc: any, curr) => {
        if (!acc[curr.startupId]) {
          acc[curr.startupId] = {
            startupId: curr.startupId,
            startupName: curr.startupName,
            ratings: [],
          };
        }
        acc[curr.startupId].ratings.push(curr);
        return acc;
      }, {});

      const summaries = Object.values(groups).map((group: any) => {
        const count = group.ratings.length;
        const sum = (field: string) => group.ratings.reduce((s: number, r: any) => s + Number(r[field]), 0);
        return {
          startupId: group.startupId,
          startupName: group.startupName,
          totalRatings: BigInt(count),
          revenueMultiple: 10n,
          valuation: 50000000n, // Demo valuation
          avgTraction: BigInt(Math.round(sum("traction") / count)),
          avgTeam: BigInt(Math.round(sum("team") / count)),
          avgMarket: BigInt(Math.round(sum("market") / count)),
          avgProduct: BigInt(Math.round(sum("product") / count)),
          avgFunding: BigInt(Math.round(sum("funding") / count)),
          avgOverall: BigInt(Math.round(group.ratings.reduce((s: number, r: any) => s + r.overallScore, 0) / count)),
        };
      });
      return NextResponse.json(summaries);
    }

    // 18. Startup Detail Rating Summary
    if (route[0] === "startups" && route[1] === "rating" && route[2]) {
      const startupId = route[2];
      const ratings = await prisma.startupRating.findMany({ where: { startupId } });
      if (ratings.length === 0) return NextResponse.json(null);
      const count = ratings.length;
      const sum = (field: string) => ratings.reduce((s: number, r: any) => s + Number(r[field]), 0);
      return NextResponse.json({
        startupId,
        startupName: ratings[0].startupName,
        totalRatings: BigInt(count),
        revenueMultiple: 10n,
        valuation: 50000000n,
        avgTraction: BigInt(Math.round(sum("traction") / count)),
        avgTeam: BigInt(Math.round(sum("team") / count)),
        avgMarket: BigInt(Math.round(sum("market") / count)),
        avgProduct: BigInt(Math.round(sum("product") / count)),
        avgFunding: BigInt(Math.round(sum("funding") / count)),
        avgOverall: BigInt(Math.round(ratings.reduce((s: number, r: any) => s + r.overallScore, 0) / count)),
      });
    }

    // 19. Startup Ratings List
    if (route[0] === "startups" && route[1] === "ratings" && route[2]) {
      const startupId = route[2];
      const ratings = await prisma.startupRating.findMany({ where: { startupId } });
      return NextResponse.json(ratings);
    }

    // 20. Business Pages List
    if (path === "business") {
      const sector = searchParams.get("sector");
      const pages = sector
        ? await prisma.businessPage.findMany({ where: { sector } })
        : await prisma.businessPage.findMany();
      return NextResponse.json(pages);
    }

    // 21. Business Page Detail
    if (route[0] === "business" && route[1] && route.length === 2) {
      const pageId = route[1];
      const page = await prisma.businessPage.findUnique({
        where: { id: BigInt(pageId) },
      });
      return NextResponse.json(page);
    }

    // 22. Business Page Posts
    if (route[0] === "business" && route[1] && route[2] === "posts") {
      const pageId = route[1];
      const posts = await prisma.businessPagePost.findMany({
        where: { pageId: BigInt(pageId) },
        orderBy: { timestamp: "desc" },
      });
      return NextResponse.json(posts);
    }

    // 23. Business Page Dashboard Analytics
    if (route[0] === "business" && route[1] && route[2] === "analytics") {
      const pageId = route[1];
      const period = searchParams.get("period") || "7d";
      const analytics = await prisma.businessAnalytics.findFirst({
        where: { pageId: BigInt(pageId), period },
      });
      // Fallback in case analytics are not seeded for this page/period
      if (!analytics) {
        return NextResponse.json({
          pageId: BigInt(pageId),
          period,
          impressions: 1200n,
          profileVisits: 230n,
          postReach: 980n,
          followerGrowth: 45n,
          topPosts: [],
        });
      }
      return NextResponse.json({
        ...analytics,
        topPosts: JSON.parse(analytics.topPosts),
      });
    }

    return NextResponse.json({ error: `Not Found: GET ${path}` }, { status: 404 });
  } catch (error: any) {
    console.error("API GET Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}

// ── POST Request Handler ──
export async function POST(
  request: NextRequest,
  props: { params: Promise<{ route: string[] }> }
) {
  try {
    const { route } = await props.params;
    const path = route.join("/");
    const body = await request.json().catch(() => ({}));

    // 1. Wallet Add Funds
    if (path === "wallet/add-funds") {
      const { userId = "1", amount } = body;
      const amountVal = BigInt(amount);
      const user = await prisma.user.findUnique({ where: { id: BigInt(userId) } });
      if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

      const updatedUser = await prisma.user.update({
        where: { id: BigInt(userId) },
        data: { earnings: user.earnings + amountVal },
      });

      const tx = await prisma.walletTransaction.create({
        data: {
          userId: BigInt(userId),
          txType: "topup",
          amount: amountVal,
          status: "completed",
          timestamp: BigInt(Date.now()),
          description: "Wallet top-up via UPI",
        },
      });

      return NextResponse.json({ transaction: tx });
    }

    // 2. Wallet Withdraw Funds
    if (path === "wallet/withdraw") {
      const { userId = "1", amount } = body;
      const amountVal = BigInt(amount);
      const user = await prisma.user.findUnique({ where: { id: BigInt(userId) } });
      if (!user) return NextResponse.json({ error: "User not found" }, { status: 404 });

      if (user.earnings < amountVal) {
        return NextResponse.json({ error: "Insufficient balance" }, { status: 400 });
      }

      const updatedUser = await prisma.user.update({
        where: { id: BigInt(userId) },
        data: { earnings: user.earnings - amountVal },
      });

      const tx = await prisma.walletTransaction.create({
        data: {
          userId: BigInt(userId),
          txType: "withdrawal",
          amount: amountVal,
          status: "pending",
          timestamp: BigInt(Date.now()),
          description: "Withdrawal request",
        },
      });

      return NextResponse.json({ transaction: tx });
    }

    // 3. Match Swipe Right
    if (path === "matches") {
      const { profileId } = body;
      const profile = await prisma.profile.findUnique({ where: { id: BigInt(profileId) } });
      if (!profile) return NextResponse.json({ error: "Profile not found" }, { status: 404 });

      const match = await prisma.match.create({
        data: {
          profileId: BigInt(profileId),
          name: profile.name,
          role: profile.role,
          company: profile.company,
          sector: profile.sector,
          avatar: profile.avatar,
          matchedAt: BigInt(Date.now()),
        },
      });

      return NextResponse.json(match);
    }

    // 4. Match Swipe Left (Reject)
    if (path === "matches/reject") {
      // Swipe rejection does not persist matching records, return success status
      return NextResponse.json({ success: true });
    }

    // 5. Job Application
    if (path === "jobs/apply") {
      const { jobId } = body;
      const job = await prisma.jobListing.findUnique({ where: { id: jobId } });
      if (!job) return NextResponse.json({ error: "Job listing not found" }, { status: 404 });

      await prisma.jobListing.update({
        where: { id: jobId },
        data: { applicants: job.applicants + 1n },
      });

      return NextResponse.json({ success: true });
    }

    // 6. Event RSVP Registration
    if (path === "events/rsvp") {
      const { eventId } = body;
      const event = await prisma.event.findUnique({ where: { id: eventId } });
      if (!event) return NextResponse.json({ error: "Event not found" }, { status: 404 });

      const nextRSVP = !event.isRSVPed;
      await prisma.event.update({
        where: { id: eventId },
        data: {
          isRSVPed: nextRSVP,
          attendees: nextRSVP ? event.attendees + 1n : event.attendees - 1n,
        },
      });

      return NextResponse.json({ success: true });
    }

    // 7. Close Poll
    if (path === "polls/close") {
      const { pollId } = body;
      await prisma.poll.update({
        where: { id: pollId },
        data: { status: "closed" },
      });
      return NextResponse.json({ success: true });
    }

    // 8. Create Poll
    if (path === "polls") {
      const { question, options = [] } = body;
      const pollId = `poll-${Date.now()}`;

      const poll = await prisma.poll.create({
        data: {
          id: pollId,
          question,
          creatorId: "1",
          creatorName: "Arjun Sharma",
          createdAt: BigInt(Date.now()),
          status: "active",
          voters: "[]",
        },
      });

      const createdOptions = await Promise.all(
        options.map(async (text: string, index: number) => {
          return prisma.pollOption.create({
            data: {
              id: `opt-${index}-${Date.now()}`,
              pollId,
              text,
              votes: 0n,
            },
          });
        })
      );

      return NextResponse.json({ ...poll, options: createdOptions });
    }

    // 9. Vote on Poll
    if (path === "polls/vote") {
      const { pollId, optionId, voterName } = body;
      const poll = await prisma.poll.findUnique({ where: { id: pollId } });
      if (!poll) return NextResponse.json({ error: "Poll not found" }, { status: 404 });

      const voters: string[] = JSON.parse(poll.voters);
      if (voters.includes(voterName)) {
        return NextResponse.json({ success: false, error: "Already voted" });
      }

      voters.push(voterName);
      await prisma.poll.update({
        where: { id: pollId },
        data: { voters: JSON.stringify(voters) },
      });

      await prisma.pollOption.update({
        where: { id: optionId },
        data: { votes: { increment: 1 } },
      });

      return NextResponse.json({ success: true });
    }

    // 10. Start Livestream
    if (path === "live") {
      const { title } = body;
      const sessionId = `session-${Date.now()}`;
      const session = await prisma.liveSession.create({
        data: {
          id: sessionId,
          title,
          hostName: "Arjun Sharma",
          hostId: "1",
          startTime: BigInt(Date.now()),
          viewerCount: 1n,
          status: "live",
        },
      });
      return NextResponse.json(session);
    }

    // 11. End Livestream
    if (path === "live/end") {
      const { sessionId } = body;
      await prisma.liveSession.update({
        where: { id: sessionId },
        data: { status: "ended" },
      });
      return NextResponse.json({ success: true });
    }

    // 12. Send Livestream Chat message
    if (route[0] === "live" && route[2] === "chat") {
      const sessionId = route[1];
      const { senderName, text } = body;
      await prisma.liveChatMessage.create({
        data: {
          id: `msg-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
          sessionId,
          senderId: "1",
          senderName,
          text,
          timestamp: BigInt(Date.now()),
        },
      });
      return NextResponse.json({ success: true });
    }

    // 13. Create Business Page
    if (path === "business") {
      const { name, tagline, about, sector, logoUrl = "", coverUrl = "", website, location } = body;
      const pageId = BigInt(Date.now());

      const page = await prisma.businessPage.create({
        data: {
          id: pageId,
          name,
          tagline,
          about,
          sector,
          stage: "Early Stage",
          logoInitial: name.charAt(0).toUpperCase(),
          logoColor: "linear-gradient(135deg, #3B82F6, #8B5CF6)",
          coverGradient: "linear-gradient(135deg, #1E1B4B, #311042)",
          followerCount: 0n,
          isFollowing: false,
          isOwner: true,
          website,
          location,
          foundedYear: new Date().getFullYear(),
          teamSize: "1-10",
          funding: "Bootstrapped",
          mission: "Building tomorrow's solutions.",
          verified: false,
          createdAt: BigInt(Date.now()),
        },
      });

      // Create default analytics buckets for 7d, 30d, and all periods
      const periods = ["7d", "30d", "all"];
      for (const period of periods) {
        await prisma.businessAnalytics.create({
          data: {
            pageId,
            period,
            impressions: 0n,
            profileVisits: 0n,
            postReach: 0n,
            followerGrowth: 0n,
            topPosts: "[]",
          },
        });
      }

      return NextResponse.json(page);
    }

    // 14. Create Business Post
    if (route[0] === "business" && route[1] && route[2] === "posts") {
      const pageId = route[1];
      const { text } = body;

      const page = await prisma.businessPage.findUnique({
        where: { id: BigInt(pageId) },
      });
      if (!page) return NextResponse.json({ error: "Page not found" }, { status: 404 });

      const post = await prisma.businessPagePost.create({
        data: {
          pageId: BigInt(pageId),
          text,
          pageName: page.name,
          sector: page.sector,
          pageLogoUrl: page.logoInitial,
          timestamp: BigInt(Date.now()),
        },
      });

      return NextResponse.json(post);
    }

    // 15. Follow Business Page
    if (route[0] === "business" && route[1] && route[2] === "follow") {
      const pageId = route[1];
      const page = await prisma.businessPage.findUnique({ where: { id: BigInt(pageId) } });
      if (!page) return NextResponse.json({ error: "Page not found" }, { status: 404 });

      await prisma.businessPage.update({
        where: { id: BigInt(pageId) },
        data: {
          isFollowing: true,
          followerCount: page.followerCount + 1n,
        },
      });

      return NextResponse.json({ success: true });
    }

    // 16. Unfollow Business Page
    if (route[0] === "business" && route[1] && route[2] === "unfollow") {
      const pageId = route[1];
      const page = await prisma.businessPage.findUnique({ where: { id: BigInt(pageId) } });
      if (!page) return NextResponse.json({ error: "Page not found" }, { status: 404 });

      await prisma.businessPage.update({
        where: { id: BigInt(pageId) },
        data: {
          isFollowing: false,
          followerCount: page.followerCount > 0n ? page.followerCount - 1n : 0n,
        },
      });

      return NextResponse.json({ success: true });
    }

    // 17. Send Messaging Chat
    if (path === "messages") {
      const { conversationId, text } = body;
      const user = await prisma.user.findUnique({ where: { id: 1n } });
      if (!user) return NextResponse.json({ error: "Sender profile error" }, { status: 500 });

      const msg = await prisma.message.create({
        data: {
          conversationId: BigInt(conversationId),
          senderId: 1n,
          senderName: user.name,
          text,
          timestamp: BigInt(Date.now()),
          isOwn: true,
        },
      });

      await prisma.conversation.update({
        where: { id: BigInt(conversationId) },
        data: {
          lastMessage: text,
          lastMessageTime: BigInt(Date.now()),
        },
      });

      return NextResponse.json({ success: true, message: msg });
    }

    // 18. Create Advertising Promotion
    if (path === "promotions") {
      const { title, duration, description, targetAudience, adType, ctaUrl, budget } = body;

      const promo = await prisma.adPromotion.create({
        data: {
          id: BigInt(Date.now()),
          ownerId: 1n,
          title,
          description,
          adType,
          targetAudience,
          ctaUrl,
          duration: BigInt(duration),
          budget: BigInt(budget),
          status: "active",
          impressions: 0n,
          clicks: 0n,
          conversions: 0n,
          spent: 0n,
          createdAt: BigInt(Date.now()),
        },
      });

      return NextResponse.json(promo);
    }

    // 19. React to Feed Post
    if (path === "posts/react") {
      const { postId, reactionType } = body;

      const post = await prisma.post.findUnique({ where: { id: BigInt(postId) } });
      if (!post) return NextResponse.json({ error: "Post not found" }, { status: 404 });

      // Upsert a Reaction record
      let reaction = await prisma.postReaction.findUnique({ where: { postId } });
      if (!reaction) {
        reaction = await prisma.postReaction.create({
          data: {
            postId,
            love: 0n,
            celebrate: 0n,
            thoughtful: 0n,
            clap: 0n,
            support: 0n,
            voteUp: 0n,
            voteDown: 0n,
            ratingCount: 0n,
            rating: 0n,
            shareCount: 0n,
            userReaction: null,
          },
        });
      }

      const incrementFields: Record<string, bigint> = {
        love: reaction.love,
        celebrate: reaction.celebrate,
        thoughtful: reaction.thoughtful,
        clap: reaction.clap,
        support: reaction.support,
        voteUp: reaction.voteUp,
        voteDown: reaction.voteDown,
      };

      if (reactionType in incrementFields) {
        const updateData: any = {};
        updateData[reactionType] = incrementFields[reactionType] + 1n;
        updateData.userReaction = reactionType;

        const updated = await prisma.postReaction.update({
          where: { postId },
          data: updateData,
        });

        return NextResponse.json(updated);
      }

      return NextResponse.json(reaction);
    }

    // 20. Post Reactions (Add Comment)
    if (path === "posts/reactions") {
      const { postId, text, authorName = "Arjun Sharma" } = body;

      const comment = await prisma.comment.create({
        data: {
          postId: BigInt(postId),
          text,
          authorName,
          timestamp: BigInt(Date.now()),
        },
      });

      return NextResponse.json(comment);
    }

    // 21. Rate a Startup Page
    if (path === "startups/rate") {
      const { startupId, startupName, raterName, traction, team, market, product, funding, comment } = body;
      const t = Number(traction);
      const tm = Number(team);
      const m = Number(market);
      const p = Number(product);
      const f = Number(funding);
      const overallScore = (t + tm + m + p + f) / 5.0;

      const rating = await prisma.startupRating.create({
        data: {
          id: BigInt(Date.now()),
          startupId,
          startupName,
          raterId: "1",
          raterName,
          traction: BigInt(traction),
          team: BigInt(team),
          market: BigInt(market),
          product: BigInt(product),
          funding: BigInt(funding),
          overallScore,
          comment,
          createdAt: BigInt(Date.now()),
        },
      });

      return NextResponse.json(rating);
    }

    return NextResponse.json({ error: `Not Found: POST ${path}` }, { status: 404 });
  } catch (error: any) {
    console.error("API POST Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}

// ── PUT Request Handler ──
export async function PUT(
  request: NextRequest,
  props: { params: Promise<{ route: string[] }> }
) {
  try {
    const { route } = await props.params;
    const path = route.join("/");
    const body = await request.json().catch(() => ({}));

    // 1. Update Business Page
    if (route[0] === "business" && route[1] && route.length === 2) {
      const pageId = route[1];
      const { name, tagline, about, sector, website, location } = body;

      await prisma.businessPage.update({
        where: { id: BigInt(pageId) },
        data: { name, tagline, about, sector, website, location },
      });

      return NextResponse.json({ success: true });
    }

    // 2. Update Ad Campaign Status
    if (route[0] === "promotions" && route[1] && route[2] === "status") {
      const id = route[1];
      const { status } = body;

      await prisma.adPromotion.update({
        where: { id: BigInt(id) },
        data: { status },
      });

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: `Not Found: PUT ${path}` }, { status: 404 });
  } catch (error: any) {
    console.error("API PUT Error:", error);
    return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
  }
}
