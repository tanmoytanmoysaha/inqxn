import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Timestamp = bigint;
export interface BusinessPage {
    id: BusinessPageId;
    verified: boolean;
    about: string;
    ownerId: UserId;
    tagline: string;
    name: string;
    createdAt: Timestamp;
    sector: string;
    website: string;
    logoUrl: string;
    followerCount: bigint;
    coverUrl: string;
    location: string;
}
export type PostId = bigint;
export interface BusinessAnalytics {
    topPosts: Array<TopPost>;
    period: string;
    impressions: bigint;
    profileVisits: bigint;
    postReach: bigint;
    followerGrowth: bigint;
    pageId: BusinessPageId;
}
export type ProfileId = bigint;
export interface WalletTransaction {
    id: TransactionId;
    status: TransactionStatus;
    userId: UserId;
    description: string;
    timestamp: Timestamp;
    txType: TransactionType;
    amount: bigint;
}
export interface Profile {
    id: ProfileId;
    bio: string;
    name: string;
    role: string;
    lookingFor: string;
    sector: string;
    company: string;
    skills: Array<string>;
    location: string;
    avatar: string;
}
export interface StartupRating {
    id: bigint;
    startupId: StartupId;
    overallScore: bigint;
    createdAt: Timestamp;
    team: bigint;
    ratedBy: UserId;
    comment: string;
    traction: bigint;
    raterName: string;
    market: bigint;
    startupName: string;
    funding: bigint;
    product: bigint;
}
export interface Poll {
    id: string;
    status: string;
    question: string;
    createdAt: Timestamp;
    creatorId: string;
    voters: Array<string>;
    creatorName: string;
    options: Array<PollOption>;
}
export interface TopPost {
    text: string;
    reach: bigint;
    reactions: bigint;
    postId: BusinessPagePostId;
}
export type ConversationId = bigint;
export type TransactionId = bigint;
export interface Post {
    id: PostId;
    authorAvatar: string;
    authorId: UserId;
    tags: Array<string>;
    text: string;
    authorName: string;
    authorRole: string;
    likes: bigint;
    timestamp: Timestamp;
    comments: Array<Comment>;
    reactions: PostReactions;
}
export type StartupId = string;
export interface PollOption {
    id: string;
    votes: bigint;
    text: string;
}
export type PromotionId = bigint;
export interface ChatMessage {
    id: string;
    text: string;
    timestamp: Timestamp;
    senderName: string;
    senderId: string;
}
export interface PostReactions {
    voteDown: bigint;
    ratingCount: bigint;
    support: bigint;
    clap: bigint;
    love: bigint;
    voteUp: bigint;
    rating: bigint;
    celebrate: bigint;
    thoughtful: bigint;
}
export type ModuleId = bigint;
export interface Comment {
    id: bigint;
    text: string;
    authorName: string;
    timestamp: Timestamp;
}
export interface User {
    id: UserId;
    bio: string;
    name: string;
    role: string;
    sector: string;
    earnings: bigint;
    company: string;
    isVerified: boolean;
    skills: Array<string>;
    location: string;
    avatar: string;
}
export interface Event {
    id: string;
    organizer: string;
    title: string;
    maxAttendees: bigint;
    date: string;
    tags: Array<string>;
    time: string;
    organizerAvatar: string;
    isOnline: boolean;
    description: string;
    attendees: bigint;
    category: string;
    price: string;
    location: string;
    isRSVPed: boolean;
}
export type BusinessPagePostId = bigint;
export interface BusinessPagePost {
    id: BusinessPagePostId;
    text: string;
    pageName: string;
    sector: string;
    timestamp: Timestamp;
    pageId: BusinessPageId;
    reactions: ReactionCounts;
    pageLogoUrl: string;
}
export interface JobListing {
    id: string;
    title: string;
    postedAt: bigint;
    salary: string;
    jobType: string;
    isRemote: boolean;
    description: string;
    sector: string;
    company: string;
    companyLogo: string;
    skills: Array<string>;
    location: string;
    applicants: bigint;
}
export interface ReactionCounts {
    support: bigint;
    clap: bigint;
    love: bigint;
    celebrate: bigint;
    thoughtful: bigint;
}
export interface Match {
    matchedAt: Timestamp;
    name: string;
    role: string;
    profileId: ProfileId;
    sector: string;
    company: string;
    avatar: string;
}
export interface CreatePromotionArgs {
    title: string;
    duration: bigint;
    description: string;
    targetAudience: string;
    adType: AdType;
    ctaUrl: string;
    budget: bigint;
}
export type BusinessPageId = bigint;
export type UserId = bigint;
export type MessageId = bigint;
export interface StartupRatingSummary {
    totalRatings: bigint;
    startupId: StartupId;
    revenueMultiple?: bigint;
    valuation?: bigint;
    sector: string;
    avgTeam: bigint;
    stage: string;
    avgOverall: bigint;
    avgTraction: bigint;
    startupName: string;
    avgFunding: bigint;
    avgProduct: bigint;
    avgMarket: bigint;
}
export interface AppModule {
    id: ModuleId;
    icon: string;
    name: string;
    description: string;
    isActive: boolean;
    category: string;
    comingSoon: boolean;
}
export interface Message {
    id: MessageId;
    text: string;
    timestamp: Timestamp;
    senderName: string;
    isOwn: boolean;
    senderId: UserId;
}
export interface AdPromotion {
    id: PromotionId;
    status: AdStatus;
    clicks: bigint;
    title: string;
    duration: bigint;
    ownerId: UserId;
    createdAt: Timestamp;
    impressions: bigint;
    description: string;
    targetAudience: string;
    spent: bigint;
    adType: AdType;
    ctaUrl: string;
    conversions: bigint;
    budget: bigint;
}
export interface LiveSession {
    id: string;
    startTime: Timestamp;
    status: string;
    title: string;
    hostName: string;
    chatMessages: Array<ChatMessage>;
    hostId: string;
    viewerCount: bigint;
}
export interface Conversation {
    id: ConversationId;
    lastMessageTime: Timestamp;
    messages: Array<Message>;
    participantName: string;
    participantRole: string;
    lastMessage: string;
    unreadCount: bigint;
    participantAvatar: string;
}
export enum AdStatus {
    active = "active",
    completed = "completed",
    paused = "paused"
}
export enum AdType {
    job = "job",
    post = "post",
    event = "event",
    general = "general"
}
export enum TransactionStatus {
    pending = "pending",
    completed = "completed",
    failed = "failed"
}
export enum TransactionType {
    topup = "topup",
    earning = "earning",
    withdrawal = "withdrawal"
}
export enum Variant_ok_notFound {
    ok = "ok",
    notFound = "notFound"
}
export interface backendInterface {
    addFunds(userId: UserId, amount: bigint): Promise<{
        __kind__: "ok";
        ok: WalletTransaction;
    } | {
        __kind__: "err";
        err: string;
    }>;
    addMatch(profileId: ProfileId): Promise<void>;
    applyJob(jobId: string): Promise<void>;
    closePoll(pollId: string): Promise<boolean>;
    createBusinessPage(name: string, tagline: string, about: string, sector: string, logoUrl: string, coverUrl: string, website: string, location: string): Promise<BusinessPage>;
    createBusinessPagePost(pageId: BusinessPageId, text: string): Promise<BusinessPagePost>;
    createLiveSession(title: string): Promise<LiveSession>;
    createPoll(question: string, options: Array<string>): Promise<Poll>;
    createPromotion(args: CreatePromotionArgs): Promise<AdPromotion>;
    endLiveSession(sessionId: string): Promise<boolean>;
    followBusinessPage(pageId: BusinessPageId): Promise<boolean>;
    getAllStartupRatings(): Promise<Array<StartupRatingSummary>>;
    getBusinessAnalytics(pageId: BusinessPageId, period: string): Promise<BusinessAnalytics | null>;
    getBusinessPage(pageId: BusinessPageId): Promise<BusinessPage | null>;
    getBusinessPagePosts(pageId: BusinessPageId): Promise<Array<BusinessPagePost>>;
    getBusinessPages(sector: string | null): Promise<Array<BusinessPage>>;
    getConversations(): Promise<Array<Conversation>>;
    getDemoUser(): Promise<User>;
    getEvents(): Promise<Array<Event>>;
    getJobs(): Promise<Array<JobListing>>;
    getLiveChatMessages(sessionId: string): Promise<Array<ChatMessage>>;
    getLiveSessions(): Promise<Array<LiveSession>>;
    getMatchProfiles(): Promise<Array<Profile>>;
    getMatches(): Promise<Array<Match>>;
    getMessages(conversationId: bigint): Promise<Array<Message>>;
    getModules(): Promise<Array<AppModule>>;
    getMyPromotions(ownerId: UserId): Promise<Array<AdPromotion>>;
    getPolls(): Promise<Array<Poll>>;
    getPostReactions(postId: PostId): Promise<PostReactions>;
    getPosts(): Promise<Array<Post>>;
    getPromotions(): Promise<Array<AdPromotion>>;
    getStartupRating(startupId: StartupId): Promise<StartupRatingSummary | null>;
    getStartupRatings(startupId: StartupId): Promise<Array<StartupRating>>;
    getTransactionHistory(userId: UserId): Promise<Array<WalletTransaction>>;
    getWalletBalance(userId: UserId): Promise<bigint>;
    rateStartup(startupId: StartupId, startupName: string, raterName: string, traction: bigint, team: bigint, market: bigint, product: bigint, funding: bigint, comment: string): Promise<StartupRating>;
    reactToPost(postId: PostId, reactionType: string): Promise<PostReactions>;
    rejectProfile(profileId: ProfileId): Promise<void>;
    requestWithdrawal(userId: UserId, amount: bigint): Promise<{
        __kind__: "ok";
        ok: WalletTransaction;
    } | {
        __kind__: "err";
        err: string;
    }>;
    rsvpEvent(eventId: string): Promise<void>;
    sendLiveChat(sessionId: string, senderName: string, text: string): Promise<boolean>;
    sendMessage(conversationId: bigint, text: string): Promise<boolean>;
    unfollowBusinessPage(pageId: BusinessPageId): Promise<boolean>;
    updateBusinessPage(pageId: BusinessPageId, name: string, tagline: string, about: string, sector: string, website: string, location: string): Promise<boolean>;
    updatePromotionStatus(id: PromotionId, status: AdStatus): Promise<Variant_ok_notFound>;
    votePoll(pollId: string, optionId: string, voterName: string): Promise<boolean>;
}
