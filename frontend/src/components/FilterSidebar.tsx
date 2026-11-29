'use client';

import React from 'react';
import { FilterParams } from '@/models/types';
import { Filter, RotateCcw, Search } from 'lucide-react';

interface FilterSidebarProps {
  filters: FilterParams;
  onChange: (filters: FilterParams) => void;
  onReset: () => void;
  totalCount: number;
}

export const FilterSidebar: React.FC<FilterSidebarProps> = ({
  filters,
  onChange,
  onReset,
  totalCount,
}) => {
  const update = (key: keyof FilterParams, value: unknown) => {
    onChange({ ...filters, [key]: value || undefined });
  };

  return (
    <aside className="bg-white rounded-2xl border border-rose-100 p-5 shadow-sm space-y-6">
      <div className="flex items-center justify-between pb-3 border-b border-gray-100">
        <div className="flex items-center gap-2 font-bold text-gray-800">
          <Filter className="w-4 h-4 text-rose-500" />
          <span>Kala Saarid (Filters)</span>
        </div>
        <button
          onClick={onReset}
          className="text-xs text-rose-600 hover:text-rose-700 flex items-center gap-1 font-semibold"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Nadiifi</span>
        </button>
      </div>

      {/* Raadinta Guud (Search) */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
          Raadi (Magac, Magaalo, Shaqo)
        </label>
        <div className="relative">
          <Search className="w-4 h-4 absolute left-3 top-2.5 text-gray-400" />
          <input
            type="text"
            placeholder="Muqdisho, Dhaqtar, Injineer..."
            value={filters.search || ''}
            onChange={(e) => update('search', e.target.value)}
            className="w-full pl-9 pr-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>
      </div>

      {/* Jinsiga (Gender) */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
          Jinsiga la doonayo
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          <button
            onClick={() => update('gender', undefined)}
            className={`py-1.5 text-xs rounded-lg font-medium border ${
              !filters.gender
                ? 'bg-rose-500 text-white border-rose-500'
                : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
            }`}
          >
            Dhammaan
          </button>
          <button
            onClick={() => update('gender', 'FEMALE')}
            className={`py-1.5 text-xs rounded-lg font-medium border ${
              filters.gender === 'FEMALE'
                ? 'bg-rose-500 text-white border-rose-500'
                : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
            }`}
          >
            Hablo (Dumar)
          </button>
          <button
            onClick={() => update('gender', 'MALE')}
            className={`py-1.5 text-xs rounded-lg font-medium border ${
              filters.gender === 'MALE'
                ? 'bg-blue-600 text-white border-blue-600'
                : 'bg-gray-50 text-gray-600 border-gray-200 hover:bg-gray-100'
            }`}
          >
            Rag (Wiilal)
          </button>
        </div>
      </div>

      {/* Da'da (Age Range) */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
          Da&apos;da (Min - Max)
        </label>
        <div className="grid grid-cols-2 gap-2">
          <input
            type="number"
            min={18}
            max={70}
            placeholder="Min: 20"
            value={filters.minAge || ''}
            onChange={(e) => update('minAge', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full px-3 py-1.5 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
          <input
            type="number"
            min={18}
            max={70}
            placeholder="Max: 40"
            value={filters.maxAge || ''}
            onChange={(e) => update('maxAge', e.target.value ? Number(e.target.value) : undefined)}
            className="w-full px-3 py-1.5 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-400"
          />
        </div>
      </div>

      {/* Magaalada (City) */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
          Magaalada ku nool yahay
        </label>
        <select
          value={filters.city || ''}
          onChange={(e) => update('city', e.target.value)}
          className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white"
        >
          <option value="">Dhammaan Magaalooyinka</option>
          <option value="Muqdisho">Muqdisho</option>
          <option value="Hargeysa">Hargeysa</option>
          <option value="Garowe">Garowe</option>
          <option value="Kismaayo">Kismaayo</option>
          <option value="Borama">Borama</option>
          <option value="Jigjiga">Jigjiga</option>
          <option value="Nairobi">Nairobi</option>
          <option value="London">London (Qurbaha)</option>
        </select>
      </div>

      {/* Xaaladda Guurka (Marital Status) */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
          Xaaladda Guurka
        </label>
        <select
          value={filters.maritalStatus || ''}
          onChange={(e) => update('maritalStatus', e.target.value)}
          className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white"
        >
          <option value="">Dhammaan</option>
          <option value="SINGLE">Keli (Abaas / Gashaanti)</option>
          <option value="DIVORCED">Kala tegay (Furiin soo maray)</option>
          <option value="WIDOWED">Garoob / Aas-maray</option>
        </select>
      </div>

      {/* Ku dhaqanka Diinta (Religious Level) */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
          Ilaalinta Diinta (Halal Matching)
        </label>
        <select
          value={filters.religiousCommitment || ''}
          onChange={(e) => update('religiousCommitment', e.target.value)}
          className="w-full px-3 py-2 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-400 bg-white"
        >
          <option value="">Dhammaan heerarka</option>
          <option value="VERY_PRACTICING">Aad ugu dadaala (Xaafid/Sunno/Xijaab buuxa)</option>
          <option value="PRACTICING">Ku dhaqma (Salaadaha dhowra)</option>
          <option value="MODERATE">Dhexdhexaad</option>
        </select>
      </div>

      {/* Dhaqanka / Beesha (Optional cultural background) */}
      <div>
        <label className="block text-xs font-semibold text-gray-700 mb-1.5">
          Asalka / Beesha (Ikhtiyaari)
        </label>
        <input
          type="text"
          placeholder="Tusaale: Isaaq, Daarood, Hawiye, Dir..."
          value={filters.clanHeritage || ''}
          onChange={(e) => update('clanHeritage', e.target.value)}
          className="w-full px-3 py-1.5 text-xs rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-rose-400"
        />
        <p className="text-[10px] text-gray-400 mt-1">
          Xogtaan waxaa loo isticmaalaa u fududaynta dadka qoysaskoodu doonayaan is-fahan qaraabonimo.
        </p>
      </div>

      <div className="pt-3 border-t border-gray-100 text-xs text-gray-500 flex justify-between items-center">
        <span>Musharixiinta la helay:</span>
        <span className="font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
          {totalCount}
        </span>
      </div>
    </aside>
  );
};
