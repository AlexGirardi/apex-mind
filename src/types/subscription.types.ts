export type SubscriptionTier = 'free' | 'pro' | 'elite';

export interface TierConfig {
  id: SubscriptionTier;
  name: string;
  dailySessionLimit: number | null;
  features: string[];
  monthlyPrice: number | null;
  yearlyPrice: number | null;
}

export interface Entitlement {
  id: string;
  isActive: boolean;
  expiresAt: string | null;
}
