import { create } from 'zustand';

export interface CampaignSettingsData {
  id: string;
  appDownloadUrl: string;
  facebookUrl: string;
  telegramUrl?: string | null;
  rewardAmount: string;
  targetCount: number;
  totalLikes: number;
  totalShares: number;
  campaignStartTime?: string | null;
  campaignEndTime?: string | null;
  countdownHours?: number;
  countdownMinutes?: number;
  timerEndIso?: string | null;
  winningLuckyNumber?: number | null;
  luckyDrawStatus?: string;
  luckyDrawWinnerPhone?: string | null;
  luckyDrawAnnounced?: boolean;
  drawStartDate?: string | null;
  drawEndDate?: string | null;
  isExpired?: boolean;
  isCampaignActive?: boolean;
}

export interface ReferralUserData {
  id?: string;
  phone: string;
  referralCode: string;
  referredBy?: string | null;
  clicksCount: number;
  uniqueClicksCount: number;
  returningClicksCount: number;
  registeredReferralsCount: number;
  appDownloaded: boolean;
  facebookFollowed: boolean;
  luckyNumber?: number | null;
  isLuckyNumberLocked?: boolean;
  isWinner?: boolean;
  payoutStatus?: string;
  notes?: string | null;
  recentClicks?: Array<{ id: string; isNewVisitor: boolean; createdAt: string }>;
  recentReferrals?: Array<{ id: string; phone: string; createdAt: string }>;
}

export interface CampaignCommentItem {
  id: string;
  name: string;
  comment: string;
  likes: number;
  createdAt: string;
  userLiked?: boolean;
}

interface CampaignState {
  settings: CampaignSettingsData | null;
  user: ReferralUserData | null;
  comments: CampaignCommentItem[];
  loading: boolean;
  error: string | null;
  hasLiked: boolean;
  hasShared: boolean;

  // Actions
  fetchSettings: () => Promise<void>;
  fetchComments: () => Promise<void>;
  setUser: (user: ReferralUserData | null) => void;
  checkUserStatus: (phone: string) => Promise<ReferralUserData | null>;
  pickLuckyNumber: (phone: string, number: number) => Promise<boolean>;
  likeCampaign: () => Promise<void>;
  shareCampaign: () => Promise<void>;
  addComment: (name: string, comment: string) => Promise<boolean>;
  likeComment: (commentId: string) => Promise<void>;
  completeTask: (phone: string, action: 'TASK_APP' | 'TASK_FB') => Promise<void>;
}

export const useCampaignStore = create<CampaignState>((set, get) => ({
  settings: null,
  user: null,
  comments: [],
  loading: false,
  error: null,
  hasLiked: false,
  hasShared: false,

  fetchSettings: async () => {
    try {
      const res = await fetch('/api/referral/settings');
      const json = await res.json();
      if (json.ok && json.data) {
        set({ settings: json.data });
      }
    } catch (err: unknown) {
      console.error('Error loading campaign settings:', err);
    }
  },

  fetchComments: async () => {
    try {
      const res = await fetch('/api/referral/comments');
      const json = await res.json();
      if (json.ok && Array.isArray(json.data)) {
        set({ comments: json.data });
      }
    } catch (err: unknown) {
      console.error('Error loading comments:', err);
    }
  },

  setUser: (user) => set({ user }),

  checkUserStatus: async (phone: string) => {
    try {
      const res = await fetch(`/api/referral?phone=${encodeURIComponent(phone)}`);
      const json = await res.json();
      if (json.ok && json.data) {
        set({ user: json.data });
        return json.data;
      }
      return null;
    } catch (err: unknown) {
      console.error('Error fetching user status:', err);
      return null;
    }
  },

  pickLuckyNumber: async (phone: string, number: number) => {
    try {
      const res = await fetch('/api/referral/lucky-draw/pick-number', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, luckyNumber: number }),
      });
      const json = await res.json();
      if (json.ok && json.data) {
        set({ user: json.data });
        return true;
      }
      return false;
    } catch (err: unknown) {
      console.error('Error picking lucky number:', err);
      return false;
    }
  },

  likeCampaign: async () => {
    if (get().hasLiked) return;
    set({ hasLiked: true });
    try {
      const res = await fetch('/api/referral/like', { method: 'POST' });
      const json = await res.json();
      if (json.ok && json.data && get().settings) {
        set((state) => ({
          settings: state.settings
            ? { ...state.settings, totalLikes: json.data.totalLikes }
            : null,
        }));
      }
    } catch (err: unknown) {
      console.error('Error liking campaign:', err);
    }
  },

  shareCampaign: async () => {
    if (get().hasShared) return;
    set({ hasShared: true });
    try {
      const res = await fetch('/api/referral/share', { method: 'POST' });
      const json = await res.json();
      if (json.ok && json.data && get().settings) {
        set((state) => ({
          settings: state.settings
            ? { ...state.settings, totalShares: json.data.totalShares }
            : null,
        }));
      }
    } catch (err: unknown) {
      console.error('Error sharing campaign:', err);
    }
  },

  addComment: async (name: string, comment: string) => {
    try {
      const res = await fetch('/api/referral/comments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, comment }),
      });
      const json = await res.json();
      if (json.ok && json.data) {
        set((state) => ({
          comments: [json.data, ...state.comments],
        }));
        return true;
      }
      return false;
    } catch (err: unknown) {
      console.error('Error posting comment:', err);
      return false;
    }
  },

  likeComment: async (commentId: string) => {
    set((state) => ({
      comments: state.comments.map((c) =>
        c.id === commentId && !c.userLiked
          ? { ...c, likes: c.likes + 1, userLiked: true }
          : c
      ),
    }));
    try {
      await fetch(`/api/referral/comments/${commentId}/like`, { method: 'POST' });
    } catch (err: unknown) {
      console.error('Error liking comment:', err);
    }
  },

  completeTask: async (phone: string, action: 'TASK_APP' | 'TASK_FB') => {
    try {
      const res = await fetch('/api/referral', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, action }),
      });
      const json = await res.json();
      if (json.ok && json.data) {
        set({ user: json.data });
      }
    } catch (err: unknown) {
      console.error('Error completing task:', err);
    }
  },
}));
