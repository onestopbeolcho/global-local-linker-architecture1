
export type SNSPlatform = 'YOUTUBE' | 'INSTAGRAM' | 'TIKTOK';
export type SNSConnectionStatus = 'CONNECTED' | 'DISCONNECTED' | 'EXPIRED';

export interface SNSAccount {
  platform: SNSPlatform;
  accountName: string;
  status: SNSConnectionStatus;
  followers: number;
  lastUpload?: string;
}

export interface MarketingCampaign {
  id: string;
  sourcePostId: string;
  platforms: SNSPlatform[];
  status: 'DRAFT' | 'PROCESSING' | 'PUBLISHED' | 'FAILED';
  videoUrl?: string;
  metrics?: {
    views: number;
    engagement: number;
  };
}

export type MissionStatus = 'OPEN' | 'ACCEPTED' | 'IN_PROGRESS' | 'COMPLETED' | 'VERIFIED' | 'EXPIRED';
export type MissionMode = 'SOCIAL' | 'PRO' | 'URGENT';

export interface VideoGenerationResult {
  uri: string;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  prompt: string;
}

export interface MissionType {
  id: string;
  title: string;
  mode: MissionMode;
  status: MissionStatus;
  type: 'PHOTO' | 'INFO' | 'ACTION' | 'RESEARCH';
  reward: number;
  location: string;
  lat: number;
  lng: number;
  description: string;
  timeLimit?: number; // minutes
  applicants: number;
}

export interface WalletTransaction {
  id: string;
  type: 'REWARD' | 'TIP' | 'WITHDRAWAL';
  amount: number;
  status: 'PENDING' | 'SUCCESS';
  timestamp: string;
  description: string;
}

export interface MasterStats {
  totalEarnings: number;
  completedMissions: number;
  trustScore: number;
  globalRank: number;
}

export interface GuardianResult {
  isSafe: boolean;
  score: number;
  reason: string;
  detectedFlags: string[];
  securityLevel: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  operationalAction?: 'APPROVE' | 'FLAG' | 'BLOCK';
}

export interface LocationContext {
  extractedLocation: string;
  coordinates?: { lat: number; lng: number };
  category: 'DINING' | 'TRANSPORT' | 'SIGHTSEEING' | 'SAFETY' | 'MISSION' | 'OTHER';
  urgency: 'LOW' | 'MEDIUM' | 'HIGH';
  targetGroup: string;
}

export interface FolderNode {
  name: string;
  type: 'folder' | 'file';
  description?: string;
  children?: FolderNode[];
}

export interface CollectionSchema {
  name: string;
  fields: { name: string; type: string; description: string }[];
}

export interface LocalAnswer {
  id: string;
  masterName: string;
  masterAvatar: string;
  content: string;
  mode: MissionMode;
  impactScore: number;
  distanceFromTarget: number;
}

export interface LocalInsight {
  id: string;
  masterName: string;
  masterAvatar: string;
  category: 'FOOD' | 'HIDDEN' | 'SAFETY';
  title: string;
  content: string;
  likes: number;
  location: string;
  timestamp: string;
}

export interface SeoMetadata {
  title: string;
  description: string;
  keywords: string[];
  slug: string;
  jsonLd: string;
}

export interface VideoScript {
  hook: string;
  visualPrompt: string;
  body: string;
}

export interface MonetizationAnalysis {
  viralPotential: number;
  estimatedAdRevenue: number;
  recommendation: 'PROCEED' | 'HOLD';
}

export type UserRole = 'EXPLORER' | 'MASTER' | 'ADMIN';

export interface UserProfile {
  uid: string;
  name: string;
  location: string;
  expertise: string[];
  role: UserRole;
  bio?: string;
}

export type MasterLevel = 'ROOKIE' | 'GUIDE' | 'MASTER' | 'LEGEND';

export interface UserMastery {
  level: MasterLevel;
  trustScore: number;
  socialCount: number;
  proCount: number;
  isProEligible: boolean;
  pointsToNextLevel: number;
  badges: string[];
}
