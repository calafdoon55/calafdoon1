import { create } from 'zustand';
import { ProfileDTO, FilterParams } from '@/models/types';

interface MatrimonyStats {
  total: number;
  males: number;
  females: number;
  verified: number;
}

interface MatrimonyState {
  profiles: ProfileDTO[];
  stats: MatrimonyStats | null;
  filters: FilterParams;
  loading: boolean;
  error: string | null;
  selectedProfile: ProfileDTO | null;

  // Actions
  fetchProfiles: (overrideFilters?: Partial<FilterParams>) => Promise<void>;
  setFilter: <K extends keyof FilterParams>(key: K, value: FilterParams[K]) => void;
  resetFilters: () => void;
  setSelectedProfile: (profile: ProfileDTO | null) => void;
}

const initialFilters: FilterParams = {};

export const useMatrimonyStore = create<MatrimonyState>((set, get) => ({
  profiles: [],
  stats: null,
  filters: initialFilters,
  loading: true,
  error: null,
  selectedProfile: null,

  fetchProfiles: async (overrideFilters) => {
    set({ loading: true, error: null });
    try {
      const currentFilters = { ...get().filters, ...(overrideFilters || {}) };
      const query = new URLSearchParams();

      if (currentFilters.gender) query.set('gender', currentFilters.gender);
      if (currentFilters.city) query.set('city', currentFilters.city);
      if (currentFilters.country) query.set('country', currentFilters.country);
      if (currentFilters.minAge) query.set('minAge', currentFilters.minAge.toString());
      if (currentFilters.maxAge) query.set('maxAge', currentFilters.maxAge.toString());
      if (currentFilters.religiousCommitment)
        query.set('religiousCommitment', currentFilters.religiousCommitment);
      if (currentFilters.maritalStatus)
        query.set('maritalStatus', currentFilters.maritalStatus);

      const res = await fetch(`/api/profiles?${query.toString()}`);
      const json = await res.json();
      if (json.ok && Array.isArray(json.data)) {
        set({
          profiles: json.data,
          stats: json.stats || null,
          loading: false,
        });
      } else {
        set({ loading: false, error: json.error || 'Failed to load profiles' });
      }
    } catch (err: unknown) {
      console.error('Error fetching matrimony profiles:', err);
      set({ loading: false, error: 'Network error loading profiles' });
    }
  },

  setFilter: (key, value) => {
    set((state) => {
      const newFilters = { ...state.filters, [key]: value };
      if (!value) delete newFilters[key];
      return { filters: newFilters };
    });
    get().fetchProfiles();
  },

  resetFilters: () => {
    set({ filters: {} });
    get().fetchProfiles({});
  },

  setSelectedProfile: (profile) => set({ selectedProfile: profile }),
}));
