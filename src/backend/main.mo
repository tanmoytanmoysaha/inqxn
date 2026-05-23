import MatchTypes "types/matchmaking";
import Common "types/common";
import MessagingTypes "types/messaging";
import PromotionTypes "types/promotions";
import LiveTypes "types/live";
import PollsTypes "types/polls";
import WalletTypes "types/wallet";
import BusinessTypes "types/business";
import StartupTypes "types/startup";
import FeedTypes "types/feed";
import List "mo:core/List";
import Map "mo:core/Map";
import Set "mo:core/Set";

import UserApi "mixins/user-api";
import FeedApi "mixins/feed-api";
import MatchmakingApi "mixins/matchmaking-api";
import MessagingApi "mixins/messaging-api";
import ModulesApi "mixins/modules-api";
import JobsApi "mixins/jobs-api";
import EventsApi "mixins/events-api";
import PromotionsApi "mixins/promotions-api";
import LiveApi "mixins/live-api";
import PollsApi "mixins/polls-api";
import WalletApi "mixins/wallet-api";
import BusinessApi "mixins/business-api";
import StartupApi "mixins/startup-api";
import WalletLib "lib/wallet";
import BusinessLib "lib/business";
import StartupLib "lib/startup";

actor {
  let acceptedMatches = List.empty<MatchTypes.Match>();
  let rejectedProfiles = Set.empty<Common.ProfileId>();
  let conversations = List.empty<MessagingTypes.Conversation>();
  var nextMsgIdValue : Nat = 1000;
  let nextMsgId = { var value = nextMsgIdValue };
  let appliedJobs = Set.empty<Text>();
  let rsvpedEvents = Set.empty<Text>();

  // Wallet state
  let walletBalances = Map.empty<Common.UserId, Nat>();
  let walletTxLog = List.empty<WalletTypes.WalletTransaction>();
  let nextWalletTxId = { var value : Nat = 0 };
  WalletLib.seedBalances(walletBalances);
  WalletLib.seedTransactions(walletTxLog, nextWalletTxId);

  // Promotions state
  let promotions = List.empty<PromotionTypes.AdPromotion>();
  let nextPromotionId = { var value : Nat = 4 };

  // Seed demo promotions
  promotions.add({
    id = 0;
    title = "INQXN Pro — Grow Your Startup Network";
    description = "Reach 50,000+ verified founders and investors on INQXN. Promote your startup profile and get matched with the right partners.";
    budget = 50000;
    spent = 32400;
    status = #active;
    targetAudience = "Founders, Investors, Age 22-40, India";
    duration = 30;
    impressions = 128500;
    clicks = 4320;
    conversions = 217;
    createdAt = 1_700_000_000_000_000_000;
    ownerId = 1;
    adType = #general;
    ctaUrl = "https://inqxn.app/pro";
  });

  promotions.add({
    id = 1;
    title = "TechHire — Senior React Developer Opening";
    description = "We're hiring a Senior React Developer to build the future of fintech. Remote-first, competitive equity.";
    budget = 20000;
    spent = 20000;
    status = #completed;
    targetAudience = "Software Engineers, React, 3+ years exp, India/Remote";
    duration = 14;
    impressions = 45200;
    clicks = 1870;
    conversions = 38;
    createdAt = 1_695_000_000_000_000_000;
    ownerId = 2;
    adType = #job;
    ctaUrl = "https://inqxn.app/jobs/senior-react";
  });

  promotions.add({
    id = 2;
    title = "Startup Summit Bangalore 2024 — Register Now";
    description = "India's biggest startup networking event. 200+ speakers, 5000+ attendees, pitch competitions, and investor meets.";
    budget = 75000;
    spent = 41200;
    status = #active;
    targetAudience = "Entrepreneurs, Investors, Students, Bangalore";
    duration = 45;
    impressions = 312000;
    clicks = 9840;
    conversions = 1456;
    createdAt = 1_701_000_000_000_000_000;
    ownerId = 3;
    adType = #event;
    ctaUrl = "https://inqxn.app/events/startup-summit-blr";
  });

  promotions.add({
    id = 3;
    title = "GreenTech Equity Round — Invest in Clean Energy";
    description = "We are raising a seed round for our solar micro-grid startup. Join 120+ early investors backing sustainable India.";
    budget = 30000;
    spent = 8500;
    status = #paused;
    targetAudience = "Angel Investors, ESG-focused, HNI, India";
    duration = 60;
    impressions = 22100;
    clicks = 680;
    conversions = 12;
    createdAt = 1_702_000_000_000_000_000;
    ownerId = 1;
    adType = #general;
    ctaUrl = "https://inqxn.app/exchange/greentech-seed";
  });

  // Live sessions state
  let liveSessions = List.empty<LiveTypes.LiveSession>();
  let nextLiveId = { var value : Nat = 2 };

  // Seed demo live sessions
  liveSessions.add({
    id = "live-0";
    hostId = "user-2";
    hostName = "Riya Kapoor";
    title = "Fundraising 101: How I Raised ₹2Cr Seed Round";
    status = "live";
    startTime = 1_700_000_000_000_000_000;
    viewerCount = 342;
    chatMessages = [
      {
        id = "msg-0";
        senderId = "user-3";
        senderName = "Arjun Mehta";
        text = "Amazing session! What was your biggest challenge?";
        timestamp = 1_700_000_060_000_000_000;
      },
      {
        id = "msg-1";
        senderId = "user-4";
        senderName = "Priya Shah";
        text = "Can you share the pitch deck template?";
        timestamp = 1_700_000_120_000_000_000;
      },
    ];
  });

  liveSessions.add({
    id = "live-1";
    hostId = "user-5";
    hostName = "Vikram Nair";
    title = "Product-Market Fit: Lessons from 3 Failed Startups";
    status = "ended";
    startTime = 1_699_000_000_000_000_000;
    viewerCount = 891;
    chatMessages = [
      {
        id = "msg-0";
        senderId = "user-6";
        senderName = "Sneha Das";
        text = "This is gold. Thanks Vikram!";
        timestamp = 1_699_000_300_000_000_000;
      },
    ];
  });

  // Polls state
  let polls = List.empty<PollsTypes.Poll>();
  let nextPollId = { var value : Nat = 3 };

  // Seed demo polls
  polls.add({
    id = "poll-0";
    creatorId = "user-1";
    creatorName = "INQXN Community";
    question = "What is the biggest challenge for early-stage startups in India?";
    options = [
      { id = "opt-0"; text = "Access to funding"; votes = 214 },
      { id = "opt-1"; text = "Finding co-founders"; votes = 98 },
      { id = "opt-2"; text = "Talent hiring"; votes = 143 },
      { id = "opt-3"; text = "Market validation"; votes = 77 },
    ];
    voters = [];
    status = "open";
    createdAt = 1_700_000_000_000_000_000;
  });

  polls.add({
    id = "poll-1";
    creatorId = "user-2";
    creatorName = "Riya Kapoor";
    question = "Which fundraising stage is most difficult to navigate?";
    options = [
      { id = "opt-0"; text = "Pre-seed / Friends & Family"; votes = 56 },
      { id = "opt-1"; text = "Seed round"; votes = 188 },
      { id = "opt-2"; text = "Series A"; votes = 134 },
      { id = "opt-3"; text = "Series B+"; votes = 42 },
    ];
    voters = [];
    status = "open";
    createdAt = 1_700_500_000_000_000_000;
  });

  polls.add({
    id = "poll-2";
    creatorId = "user-5";
    creatorName = "Vikram Nair";
    question = "Remote, hybrid, or in-office — what works best for startups?";
    options = [
      { id = "opt-0"; text = "Fully remote"; votes = 312 },
      { id = "opt-1"; text = "Hybrid (2-3 days)"; votes = 445 },
      { id = "opt-2"; text = "In-office"; votes = 89 },
    ];
    voters = [];
    status = "closed";
    createdAt = 1_699_000_000_000_000_000;
  });

  // Feed reactions state (per-post per-user reactions)
  let postReactions = Map.empty<Common.PostId, FeedTypes.PostReactionsInternal>();

  // Business pages state
  let businessPages = List.empty<BusinessTypes.BusinessPage>();
  let nextBusinessPageId = { var value : Nat = 0 };
  let businessPagePosts = List.empty<BusinessTypes.BusinessPagePost>();
  let nextBusinessPagePostId = { var value : Nat = 0 };
  let businessFollowers = Map.empty<Common.UserId, Set.Set<BusinessTypes.BusinessPageId>>();
  BusinessLib.seedPages(businessPages, nextBusinessPageId);
  BusinessLib.seedPagePosts(businessPagePosts, nextBusinessPagePostId);

  // Startup ratings state
  let startupRatings = List.empty<StartupTypes.StartupRating>();
  let startupRatingSummaries = Map.empty<StartupTypes.StartupId, StartupTypes.StartupRatingSummary>();
  let nextRatingId = { var value : Nat = 0 };
  StartupLib.seedRatings(startupRatings, nextRatingId);
  StartupLib.seedSummaries(startupRatingSummaries);

  include UserApi();
  include FeedApi(postReactions);
  include MatchmakingApi(acceptedMatches, rejectedProfiles);
  include MessagingApi(conversations, nextMsgId);
  include ModulesApi();
  include JobsApi(appliedJobs);
  include EventsApi(rsvpedEvents);
  include PromotionsApi(promotions, nextPromotionId);
  include LiveApi(liveSessions, nextLiveId);
  include PollsApi(polls, nextPollId);
  include WalletApi(walletBalances, walletTxLog, nextWalletTxId);
  include BusinessApi(businessPages, nextBusinessPageId, businessPagePosts, nextBusinessPagePostId, businessFollowers);
  include StartupApi(startupRatings, startupRatingSummaries, nextRatingId);
};
