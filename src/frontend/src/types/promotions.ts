export type AdStatus = "active" | "paused" | "completed";
export type AdType = "job" | "event" | "post" | "product" | "general";
export type Platform =
  | "meta"
  | "google"
  | "linkedin"
  | "x"
  | "youtube"
  | "inqxn";

export interface PlatformSchedule {
  startTime: string; // "HH:MM" 24h
  endTime: string;
  days: string[]; // ["Mon","Tue",...] or ["Daily","Weekdays","Weekends"]
  startDate: string; // ISO date
  endDate: string;
}

export interface PlatformMetrics {
  impressions: number;
  clicks: number;
  ctr: number;
  conversions: number;
}

export interface AdPromotion {
  id: string;
  title: string;
  description: string;
  budget: number; // INR total
  spent: number; // INR
  status: AdStatus;
  targetAudience: string;
  duration: number; // days
  daysRemaining: number;
  impressions: number; // aggregate
  clicks: number;
  conversions: number;
  createdAt: string; // ISO date string
  adType: AdType;
  ctaUrl: string;
  // Multi-platform fields
  platforms: Platform[];
  platformSchedules: Partial<Record<Platform, PlatformSchedule>>;
  platformBudgets: Partial<Record<Platform, number>>;
  platformMetrics: Partial<Record<Platform, PlatformMetrics>>;
}

export interface CreateCampaignForm {
  title: string;
  adType: AdType;
  description: string;
  imageUrl: string;
  ctaText: string;
  ctaUrl: string;
  targetAudience: string;
  budget: number;
  duration: number;
  platforms: Platform[];
  platformBudgets: Partial<Record<Platform, number>>;
  platformSchedules: Partial<Record<Platform, PlatformSchedule>>;
  // Platform-specific targeting
  metaAgeMin: number;
  metaAgeMax: number;
  metaInterests: string;
  metaLocation: string;
  metaPlacement: string;
  googleKeywords: string;
  googleAdFormat: string;
  googleMaxCpc: number;
  linkedinJobTitle: string;
  linkedinIndustry: string;
  linkedinCompanySize: string;
  xHashtags: string;
  xEngagementTargeting: string;
  youtubeVideoUrl: string;
  youtubeSkipAfter5s: boolean;
  youtubeDemographics: string;
  // INQXN in-app targeting
  inqxnPlacement: string;
  inqxnAudienceType: string;
  inqxnBoostType: string;
}
