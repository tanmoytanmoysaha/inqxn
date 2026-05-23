export type UserId = bigint;
export type PostId = bigint;
export type ProfileId = bigint;
export type ConversationId = bigint;
export type MessageId = bigint;
export type ModuleId = bigint;
export type Timestamp = bigint;

// ── Reaction Types ────────────────────────────────────────────────────────────

export type ReactionType =
  | "love"
  | "celebrate"
  | "thoughtful"
  | "clap"
  | "support"
  | "voteUp"
  | "voteDown"
  | "rating"
  | "share";

export interface PostReactions {
  love: number;
  celebrate: number;
  thoughtful: number;
  clap: number;
  support: number;
  voteUp: number;
  voteDown: number;
  avgRating: number;
  ratingCount: number;
  shareCount: number;
  userReaction?: ReactionType | null;
}

// ── Business Pages ─────────────────────────────────────────────────────────────

export interface BusinessPage {
  id: string;
  name: string;
  tagline: string;
  about: string;
  sector: string;
  stage: string;
  logoInitial: string;
  logoColor: string;
  coverGradient: string;
  followerCount: number;
  isFollowing: boolean;
  isOwner: boolean;
  website?: string;
  location: string;
  foundedYear: number;
  teamSize: string;
  funding: string;
  mission: string;
  verified: boolean;
  createdAt: number;
}

export interface BusinessPagePost {
  id: string;
  businessPageId: string;
  text: string;
  timestamp: number;
  reactions: PostReactions;
  authorName: string;
  authorRole: string;
}

// ── Analytics ─────────────────────────────────────────────────────────────────

export interface AnalyticsDataPoint {
  day: string;
  impressions: number;
  followerGrowth: number;
  engagement: number;
  clicks: number;
}

export interface BusinessAnalytics {
  pageId: string;
  period: 7 | 30 | 90;
  totalImpressions: number;
  impressionsDelta: number;
  followerCount: number;
  followerDelta: number;
  engagementRate: number;
  engagementDelta: number;
  totalClicks: number;
  clicksDelta: number;
  dataPoints: AnalyticsDataPoint[];
  topPosts: {
    id: string;
    text: string;
    impressions: number;
    engagement: number;
  }[];
}

// ── Startup Rating ─────────────────────────────────────────────────────────────

export interface StartupRating {
  id: string;
  startupId: string;
  startupName: string;
  raterId: string;
  raterName: string;
  traction: number;
  team: number;
  market: number;
  product: number;
  funding: number;
  overallScore: number;
  comment: string;
  createdAt: number;
}

export interface StartupRatingSummary {
  startupId: string;
  startupName: string;
  avgTraction: number;
  avgTeam: number;
  avgMarket: number;
  avgProduct: number;
  avgFunding: number;
  avgOverall: number;
  totalRatings: number;
}

// ── Core Entities ─────────────────────────────────────────────────────────────

export interface Comment {
  id: bigint;
  text: string;
  authorName: string;
  timestamp: Timestamp;
}

export interface User {
  id: UserId;
  name: string;
  bio: string;
  avatar: string;
  skills: string[];
  earnings: bigint;
  isVerified: boolean;
  role: string;
  company: string;
  sector: string;
  location: string;
}

export interface Post {
  id: PostId;
  authorId: UserId;
  authorName: string;
  authorAvatar: string;
  authorRole: string;
  text: string;
  timestamp: Timestamp;
  likes: bigint;
  comments: Comment[];
  tags: string[];
  reactions?: PostReactions;
}

export interface Profile {
  id: ProfileId;
  name: string;
  role: string;
  company: string;
  sector: string;
  location: string;
  avatar: string;
  bio: string;
  skills: string[];
  lookingFor: string;
}

export interface Match {
  profileId: ProfileId;
  name: string;
  role: string;
  company: string;
  sector: string;
  avatar: string;
  matchedAt: Timestamp;
}

export interface Conversation {
  id: ConversationId;
  participantName: string;
  participantAvatar: string;
  participantRole: string;
  lastMessage: string;
  lastMessageTime: Timestamp;
  unreadCount: bigint;
  messages: Message[];
}

export interface Message {
  id: MessageId;
  senderId: UserId;
  senderName: string;
  text: string;
  timestamp: Timestamp;
  isOwn: boolean;
}

export interface AppModule {
  id: ModuleId;
  name: string;
  icon: string;
  description: string;
  category: string;
  isActive: boolean;
  comingSoon: boolean;
}

export type NavItem = {
  label: string;
  path: string;
  icon: string;
};

export interface Course {
  id: string;
  title: string;
  instructor: string;
  instructorInitials: string;
  category: "FinTech" | "SaaS" | "DeepTech" | "Marketing" | "Product";
  duration: string;
  level: "Beginner" | "Intermediate" | "Advanced";
  rating: number;
  price: number | "Free";
  enrolled: string;
  gradientFrom: string;
  gradientTo: string;
}

export interface AdvisorySession {
  id: string;
  advisorName: string;
  advisorInitials: string;
  advisorTitle: string;
  advisorCompany: string;
  domains: string[];
  hourlyRate: number;
  rating: number;
  sessions: number;
  availability: "Available" | "Busy";
  bio: string;
  gradientFrom: string;
  gradientTo: string;
  responseTime: string;
}

export interface FundraiserCampaign {
  id: string;
  name: string;
  tagline: string;
  sector: string;
  stage: string;
  founderName: string;
  founderAvatar: string;
  raised: number;
  target: number;
  currency: string;
  daysRemaining: number;
  investors: number;
  minInvestment: string;
  logoInitial: string;
  logoColor: string;
  description: string;
}

export interface BoardroomSession {
  id: string;
  name: string;
  host: string;
  hostAvatar: string;
  topic: string;
  participants: number;
  maxParticipants: number;
  avatarStack: string[];
  status: "Live" | "Scheduled";
  category: string;
  scheduledAt: string | null;
  duration: string;
}

export interface CollabProject {
  id: string;
  name: string;
  description: string;
  leadName: string;
  leadAvatar: string;
  techStack: string[];
  openRoles: number;
  collaborators: { name: string; avatar: string }[];
  status: "Active" | "Recruiting" | "Completed";
  type: "Product" | "Research" | "Open Source";
}

export interface InsightReport {
  id: string;
  sector: string;
  deals: number;
  amount: string;
  trend: "up" | "down";
  trendPct: string;
  period: string;
}

export interface JobListing {
  id: string;
  title: string;
  company: string;
  companyLogo: string;
  location: string;
  jobType: string;
  salary: string;
  skills: string[];
  description: string;
  postedAt: bigint;
  applicants: bigint;
  isRemote: boolean;
  sector: string;
}

export interface Event {
  id: string;
  title: string;
  organizer: string;
  organizerAvatar: string;
  date: string;
  time: string;
  location: string;
  isOnline: boolean;
  isHybrid: boolean;
  category: "Networking" | "Hackathon" | "Pitch" | "Workshop" | "Summit";
  description: string;
  attendees: number;
  maxAttendees: number;
  price: number;
  isFree: boolean;
  isRSVPed: boolean;
  tags: string[];
  isFeatured: boolean;
}

export interface MarketplaceListing {
  id: string;
  sellerName: string;
  sellerInitials: string;
  sellerColor: string;
  title: string;
  description: string;
  category:
    | "Development"
    | "Design"
    | "Marketing"
    | "Legal"
    | "Finance"
    | "Data";
  deliveryTime: string;
  price: string;
  priceNote?: string;
  rating: number;
  orders: number;
}

export interface EquityListing {
  id: string;
  name: string;
  initials: string;
  sectorColor: string;
  sector: string;
  valuation: string;
  equityPct: number;
  askPrice: string;
  change24h: number;
  volume: string;
  marketCap: string;
  isTop?: boolean;
}

// ── Live Sessions ─────────────────────────────────────────────────────────────

export interface LiveSession {
  id: string;
  title: string;
  hostName: string;
  startedAt: number;
  viewerCount: number;
  status: "live" | "ended";
}

export interface LiveChatMessage {
  id: string;
  senderName: string;
  text: string;
  sentAt: number;
}

// ── Polls ─────────────────────────────────────────────────────────────────────

export interface PollOption {
  id: string;
  text: string;
  votes: number;
}

export interface Poll {
  id: string;
  question: string;
  options: PollOption[];
  totalVotes: number;
  createdBy: string;
  createdAt: number;
  isClosed: boolean;
}

// ── Wallet ────────────────────────────────────────────────────────────────────

export interface WalletTransaction {
  id: bigint;
  txType: "topup" | "withdrawal" | "earning";
  amount: bigint;
  status: "pending" | "completed" | "failed";
  timestamp: bigint;
  description: string;
}
