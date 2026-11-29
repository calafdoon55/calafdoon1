'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { translations, Language } from '@/lib/translations';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string, fallback?: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const STORAGE_KEY = 'calafdoon_lang';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('so');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    try {
      const saved = localStorage.getItem(STORAGE_KEY) as Language | null;
      if (saved === 'so' || saved === 'en') {
        setLanguageState(saved);
      }
    } catch {
      // ignore localStorage errors (e.g. private browsing)
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // ignore
    }
  };

  const toggleLanguage = () => {
    const nextLang = language === 'so' ? 'en' : 'so';
    setLanguage(nextLang);
  };

  const t = (key: string, fallback?: string): string => {
    const entry = translations[key];
    if (entry && entry[language]) {
      return entry[language];
    }
    if (fallback !== undefined) {
      return fallback;
    }
    // Fallback to Somali if English key is missing, or return key
    if (entry && entry['so']) {
      return entry['so'];
    }
    return key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    // Provide a safe fallback if used outside Provider
    return {
      language: 'so' as Language,
      setLanguage: () => {},
      toggleLanguage: () => {},
      t: (key: string, fallback?: string) => {
        const entry = translations[key];
        return (entry && entry['so']) || fallback || key;
      },
    };
  }
  return context;
}

/**
 * Modern, responsive Language Switcher component
 */
export function LanguageSwitcher({
  className = '',
  minimal = false,
}: {
  className?: string;
  minimal?: boolean;
}) {
  const { language, setLanguage } = useLanguage();

  if (minimal) {
    return (
      <button
        onClick={() => setLanguage(language === 'so' ? 'en' : 'so')}
        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border transition-all duration-200 shadow-sm ${
          language === 'so'
            ? 'bg-emerald-50 text-emerald-800 border-emerald-300 hover:bg-emerald-100'
            : 'bg-blue-50 text-blue-800 border-blue-300 hover:bg-blue-100'
        } ${className}`}
        title={language === 'so' ? 'Switch to English' : 'U beddel Soomaali'}
      >
        <span>{language === 'so' ? '🇸🇴 SO' : '🇬🇧 EN'}</span>
        <span className="text-[10px] opacity-75">
          ({language === 'so' ? 'English' : 'Soomaali'})
        </span>
      </button>
    );
  }

  return (
    <div
      className={`inline-flex items-center bg-slate-100/90 dark:bg-slate-800/80 p-0.5 rounded-full border border-slate-200 dark:border-slate-700 shadow-inner ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage('so')}
        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all duration-150 ${
          language === 'so'
            ? 'bg-emerald-600 text-white shadow-sm'
            : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
        }`}
      >
        <span className="text-sm">🇸🇴</span>
        <span>Soomaali</span>
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all duration-150 ${
          language === 'en'
            ? 'bg-emerald-600 text-white shadow-sm'
            : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
        }`}
      >
        <span className="text-sm">🇬🇧</span>
        <span>English</span>
      </button>
    </div>
  );
}
