import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CampaignSettingsData } from './useCampaignStore';

export interface ReferralUserItem {
  id: string;
  phone: string;
  referralCode: string;
  referredBy: string | null;
  source: string | null;
  appDownloaded: boolean;
  facebookFollowed: boolean;
  clicksCount: number;
  uniqueClicksCount?: number;
  returningClicksCount?: number;
  registeredReferralsCount: number;
  luckyNumber?: number | null;
  isWinner?: boolean;
  payoutStatus: string;
  notes: string | null;
  createdAt: string;
}

export interface ReferralClickItem {
  id: string;
  referralCode: string;
  visitorIp: string | null;
  userAgent: string | null;
  isNewVisitor?: boolean;
  createdAt: string;
  referralUser?: { phone: string };
}

export interface CandidateItem extends ReferralUserItem {
  isExactMatch?: boolean;
  distanceFromWinning?: number;
}

export interface AdminData {
  users: ReferralUserItem[];
  clicks: ReferralClickItem[];
  settings: CampaignSettingsData;
  topReferrers?: ReferralUserItem[];
  sourceBreakdown?: Array<{ name: string; count: number; percent: number }>;
  stats?: {
    totalUsers: number;
    totalClicks: number;
    qualifiedCount: number;
    paidCount: number;
    conversionRate: string;
  };
}

interface AdminState {
  isAuthenticated: boolean;
  token: string | null;
  data: AdminData | null;
  candidates: CandidateItem[];
  loading: boolean;
  error: string | null;

  // Actions
  login: (pin: string) => Promise<{ ok: boolean; error?: string }>;
  logout: () => void;
  fetchDashboard: () => Promise<void>;
  fetchCandidates: (winningNumber: number) => Promise<void>;
  drawWinner: (winningNumber: number, rewardAmount: string) => Promise<boolean>;
  resetDraw: () => Promise<boolean>;
  updatePayout: (userId: string, payoutStatus: string, notes?: string) => Promise<boolean>;
  updateSettings: (payload: Partial<CampaignSettingsData>) => Promise<boolean>;
}

export const useAdminStore = create<AdminState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      token: null,
      data: null,
      candidates: [],
      loading: false,
      error: null,

      login: async (pin: string) => {
        set({ loading: true, error: null });
        try {
          const res = await fetch('/api/referral/admin-login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ pin }),
          });
          const json = await res.json();
          if (json.ok && json.token) {
            set({
              isAuthenticated: true,
              token: json.token,
              loading: false,
            });
            await get().fetchDashboard();
            return { ok: true };
          } else {
            set({ loading: false, error: json.error || 'PIN-ka ma saxna' });
            return { ok: false, error: json.error || 'PIN-ka ma saxna' };
          }
        } catch (err: unknown) {
          const msg = err instanceof Error ? err.message : 'Error logging in';
          set({ loading: false, error: msg });
          return { ok: false, error: msg };
        }
      },

      logout: () => {
        set({
          isAuthenticated: false,
          token: null,
          data: null,
          candidates: [],
        });
      },

      fetchDashboard: async () => {
        const token = get().token;
        if (!token) return;
        set({ loading: true });
        try {
          const res = await fetch('/api/referral?admin=true', {
            headers: { 'x-admin-key': token },
          });
          if (res.status === 401) {
            get().logout();
            return;
          }
          const json = await res.json();
          if (json.ok && json.data) {
            set({ data: json.data, isAuthenticated: true, loading: false });
          } else {
            set({ loading: false });
          }
        } catch (err: unknown) {
          console.error('Error fetching admin dashboard:', err);
          set({ loading: false });
        }
      },

      fetchCandidates: async (winningNumber: number) => {
        const token = get().token;
        if (!token) return;
        try {
          const res = await fetch(
            `/api/referral/lucky-draw/candidates?winningNumber=${winningNumber}`,
            { headers: { 'x-admin-key': token } }
          );
          const json = await res.json();
          if (json.ok && Array.isArray(json.data)) {
            set({ candidates: json.data });
          }
        } catch (err: unknown) {
          console.error('Error loading lucky candidates:', err);
        }
      },

      drawWinner: async (winningNumber: number, rewardAmount: string) => {
        const token = get().token;
        if (!token) return false;
        try {
          const res = await fetch('/api/referral/lucky-draw/draw', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-admin-key': token,
            },
            body: JSON.stringify({ winningNumber, rewardAmount }),
          });
          const json = await res.json();
          if (json.ok) {
            await get().fetchDashboard();
            return true;
          }
          return false;
        } catch (err: unknown) {
          console.error('Error drawing winner:', err);
          return false;
        }
      },

      resetDraw: async () => {
        const token = get().token;
        if (!token) return false;
        try {
          const res = await fetch('/api/referral/lucky-draw/reset', {
            method: 'POST',
            headers: { 'x-admin-key': token },
          });
          const json = await res.json();
          if (json.ok) {
            await get().fetchDashboard();
            return true;
          }
          return false;
        } catch (err: unknown) {
          console.error('Error resetting draw:', err);
          return false;
        }
      },

      updatePayout: async (userId: string, payoutStatus: string, notes?: string) => {
        const token = get().token;
        if (!token) return false;
        try {
          const res = await fetch('/api/referral', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-admin-key': token,
            },
            body: JSON.stringify({
              action: 'UPDATE_PAYOUT',
              userId,
              payoutStatus,
              notes,
            }),
          });
          const json = await res.json();
          if (json.ok) {
            await get().fetchDashboard();
            return true;
          }
          return false;
        } catch (err: unknown) {
          console.error('Error updating payout:', err);
          return false;
        }
      },

      updateSettings: async (payload: Partial<CampaignSettingsData>) => {
        const token = get().token;
        if (!token) return false;
        try {
          const res = await fetch('/api/referral/settings', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'x-admin-key': token,
            },
            body: JSON.stringify(payload),
          });
          const json = await res.json();
          if (json.ok) {
            await get().fetchDashboard();
            return true;
          }
          return false;
        } catch (err: unknown) {
          console.error('Error updating settings:', err);
          return false;
        }
      },
    }),
    {
      name: 'calafdoon_admin_session',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ token: state.token, isAuthenticated: state.isAuthenticated }),
    }
  )
);
