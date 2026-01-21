
export type ModuleType = 'AUTH' | 'PLATFORMS' | 'ASSETS' | 'INTELLIGENCE' | 'MONETIZATION' | 'SETTINGS';

export enum AssetStatus {
  PENDING = 'PENDING',
  PROCESSING = 'PROCESSING',
  READY = 'READY',
  FAILED = 'FAILED'
}

export enum ClipStatus {
  SUGGESTED = 'SUGGESTED',
  APPROVED = 'APPROVED',
  PUBLISHED = 'PUBLISHED',
  ARCHIVED = 'ARCHIVED'
}

export enum DistributionMode {
  OFF = 'OFF',
  SUGGEST = 'SUGGEST',
  REVIEW_PUBLISH = 'REVIEW_PUBLISH',
  AUTONOMOUS = 'AUTONOMOUS'
}

export interface RuleSet {
  minLength: number;
  maxLength: number;
  autoApproveScore: number;
  allowedPlatforms: string[];
  monetizationEnabled: boolean;
}

export interface MonetizationPolicy {
  source: string; // e.g., "Whop", "Amazon Affiliate"
  payoutModel: "FIXED" | "PERCENTAGE";
  rate: number;
  attributionId: string;
}

export type PlatformType = 'TIKTOK' | 'REELS' | 'SHORTS';

export interface Clip {
  id: string;
  parentId: string;
  startTime: number;
  endTime: number;
  title: string;
  logic: string; // The "Why" - Explainability
  confidence: number;
  status: ClipStatus;
  targetPlatforms: PlatformType[];
}

export interface ContentAsset {
  id: string;
  name: string;
  sourceUrl: string;
  type: 'YOUTUBE' | 'PODCAST' | 'WEBINAR';
  status: AssetStatus;
  duration: number;
  clips: Clip[];
  mode: DistributionMode;
  monetization: MonetizationPolicy;
  createdAt: number;
}

export interface AuditLog {
  id: string;
  timestamp: number;
  actor: string;
  action: string;
  details: string;
  assetId?: string;
}
