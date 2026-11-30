'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { Language } from '@/lib/translations';
import { useLanguageStore } from '@/store/useLanguageStore';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  toggleLanguage: () => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const { language, setLanguage, toggleLanguage, t } = useLanguageStore();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <LanguageContext.Provider value={{ language, setLanguage, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const store = useLanguageStore();
  const context = useContext(LanguageContext);
  return context || store;
}

export function LanguageSwitcher({
  className = '',
  minimal = false,
}: {
  className?: string;
  minimal?: boolean;
}) {
  const { language, setLanguage } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return (
      <div
        className={`flex items-center space-x-1 bg-white/10 backdrop-blur-md rounded-xl p-1 border border-white/20 ${className}`}
      >
        <span className="px-2.5 py-1 text-xs font-bold rounded-lg bg-white text-emerald-800 shadow-sm">
          🇸🇴 SO
        </span>
      </div>
    );
  }

  if (minimal) {
    return (
      <div
        className={`inline-flex items-center space-x-1 bg-gray-100 rounded-lg p-0.5 border border-gray-200 ${className}`}
      >
        <button
          type="button"
          onClick={() => setLanguage('so')}
          className={`px-2 py-0.5 text-xs font-bold rounded transition-all ${
            language === 'so'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          🇸🇴 SO
        </button>
        <button
          type="button"
          onClick={() => setLanguage('en')}
          className={`px-2 py-0.5 text-xs font-bold rounded transition-all ${
            language === 'en'
              ? 'bg-emerald-600 text-white shadow-sm'
              : 'text-gray-500 hover:text-gray-800'
          }`}
        >
          🇬🇧 EN
        </button>
      </div>
    );
  }

  return (
    <div
      className={`inline-flex items-center space-x-1 bg-emerald-950/40 backdrop-blur-md rounded-xl p-1 border border-emerald-500/30 shadow-sm ${className}`}
    >
      <button
        type="button"
        onClick={() => setLanguage('so')}
        className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center space-x-1 ${
          language === 'so'
            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-900/30 scale-105'
            : 'text-emerald-100 hover:text-white hover:bg-white/10'
        }`}
      >
        <span>🇸🇴</span>
        <span>SO</span>
      </button>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all flex items-center space-x-1 ${
          language === 'en'
            ? 'bg-gradient-to-r from-emerald-500 to-teal-500 text-white shadow-md shadow-emerald-900/30 scale-105'
            : 'text-emerald-100 hover:text-white hover:bg-white/10'
        }`}
      >
        <span>🇬🇧</span>
        <span>EN</span>
      </button>
    </div>
  );
}
