'use client';

import React from 'react';
import { Heart, ShieldCheck, UserPlus, BookOpen } from 'lucide-react';
import { useLanguage, LanguageSwitcher } from '@/context/LanguageContext';

interface NavbarProps {
  onOpenCreate: () => void;
  stats?: { total: number; males: number; females: number };
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenCreate, stats }) => {
  const { language, t } = useLanguage();

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-rose-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-rose-500 to-amber-500 flex items-center justify-center text-white shadow-md shadow-rose-200">
              <Heart className="w-6 h-6 fill-white" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-rose-600 via-rose-500 to-amber-600 bg-clip-text text-transparent">
                  Calafdoon
                </span>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700 border border-emerald-200">
                  HALAL
                </span>
              </div>
              <p className="text-xs text-gray-500 font-medium">
                {language === 'en'
                  ? 'Halal matrimony platform for Somalis worldwide'
                  : 'Madal Halal ah oo loogu talagalay guurka Soomaalida'}
              </p>
            </div>
          </div>

          {/* Quick Stats & Values */}
          <div className="hidden md:flex items-center space-x-6 text-sm text-gray-600">
            <div className="flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-rose-50 text-rose-700 border border-rose-100">
              <ShieldCheck className="w-4 h-4 text-rose-500" />
              <span>{language === 'en' ? 'Private & Modest' : 'Dhowrsan & Xijaaban'}</span>
            </div>
            <div className="flex items-center space-x-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-amber-50 text-amber-700 border border-amber-100">
              <BookOpen className="w-4 h-4 text-amber-500" />
              <span>{language === 'en' ? 'Wali Guardian System' : "Xiriirka Mas'uulka (Wali)"}</span>
            </div>
            {stats && (
              <div className="text-xs text-gray-500">
                <span className="font-bold text-gray-800">{stats.total}</span>{' '}
                {language === 'en' ? 'Candidates available' : 'Musharax oo diyaar ah'}
              </div>
            )}
          </div>

          {/* Action Button & Language Switcher */}
          <div className="flex items-center space-x-3">
            <LanguageSwitcher />
            <button
              onClick={onOpenCreate}
              className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-rose-600 to-rose-500 hover:from-rose-700 hover:to-rose-600 shadow-md shadow-rose-200 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <UserPlus className="w-4 h-4" />
              <span>{language === 'en' ? 'Register Profile' : 'Diiwaangeli Profile'}</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
