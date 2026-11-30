import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { translations, Language } from '@/lib/translations';

interface LanguageState {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

export const useLanguageStore = create<LanguageState>()(
  persist(
    (set, get) => ({
      language: 'so',
      setLanguage: (lang: Language) => set({ language: lang }),
      toggleLanguage: () =>
        set((state) => ({ language: state.language === 'so' ? 'en' : 'so' })),
      t: (key: string) => {
        const lang = get().language;
        return translations[key]?.[lang] || translations[key]?.['so'] || key;
      },
    }),
    {
      name: 'calafdoon_lang',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
