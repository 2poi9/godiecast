import React from 'react';
import { DiecastBrand, DiecastScale, RarityTier, ListingType, ConditionRating } from '../types';
import { TURKEY_CITIES, POPULAR_CITIES } from '../data/cities';
import { Filter, X, RefreshCw, Flame, Star, Check, MapPin } from 'lucide-react';

interface FilterDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  selectedBrand: DiecastBrand | 'Hepsi';
  setSelectedBrand: (b: DiecastBrand | 'Hepsi') => void;
  selectedScale: DiecastScale | 'Hepsi';
  setSelectedScale: (s: DiecastScale | 'Hepsi') => void;
  selectedRarity: RarityTier | 'Hepsi';
  setSelectedRarity: (r: RarityTier | 'Hepsi') => void;
  selectedListingType: ListingType | 'Hepsi';
  setSelectedListingType: (t: ListingType | 'Hepsi') => void;
  selectedCondition: ConditionRating | 'Hepsi';
  setSelectedCondition: (c: ConditionRating | 'Hepsi') => void;
  selectedCity: string | 'Hepsi';
  setSelectedCity: (city: string | 'Hepsi') => void;
  maxPrice: number;
  setMaxPrice: (val: number) => void;
  onResetFilters: () => void;
}

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  isOpen,
  onClose,
  selectedBrand,
  setSelectedBrand,
  selectedScale,
  setSelectedScale,
  selectedRarity,
  setSelectedRarity,
  selectedListingType,
  setSelectedListingType,
  selectedCondition,
  setSelectedCondition,
  selectedCity,
  setSelectedCity,
  maxPrice,
  setMaxPrice,
  onResetFilters,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex justify-end">
      <div className="bg-slate-900 border-l border-slate-800 w-full max-w-md h-full p-5 shadow-2xl text-slate-100 flex flex-col justify-between overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div className="flex items-center gap-2">
            <Filter className="w-5 h-5 text-red-500" />
            <h3 className="font-extrabold text-base">Filtrele & Sırala</h3>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Filters Body */}
        <div className="space-y-5 py-4 text-xs">
          {/* City / Location Filter (81 İlimiz) */}
          <div className="space-y-2 bg-slate-950/60 p-3 rounded-2xl border border-slate-800">
            <label className="block text-slate-200 font-bold flex items-center justify-between">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-red-500" />
                <span>Şehir / Konum (81 İl)</span>
              </span>
              {selectedCity !== 'Hepsi' && (
                <button
                  onClick={() => setSelectedCity('Hepsi')}
                  className="text-[10px] text-red-400 hover:underline font-bold"
                >
                  Tüm İllere Sıfırla
                </button>
              )}
            </label>

            {/* Select dropdown for all 81 Turkey cities */}
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white font-bold focus:outline-none focus:border-red-500"
            >
              <option value="Hepsi">Tüm 81 İlimiz (Türkiye Geneli)</option>
              {TURKEY_CITIES.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>

            {/* Quick popular city chips */}
            <div className="pt-1">
              <span className="text-[10px] text-slate-400 block mb-1">Popüler Şehirler:</span>
              <div className="flex flex-wrap gap-1">
                {POPULAR_CITIES.slice(0, 8).map((city) => (
                  <button
                    key={city}
                    onClick={() => setSelectedCity(city)}
                    className={`px-2.5 py-1 rounded-lg text-[10px] font-semibold transition cursor-pointer ${
                      selectedCity === city
                        ? 'bg-red-600 text-white font-extrabold shadow-sm'
                        : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                    }`}
                  >
                    {city}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Brand */}
          <div>
            <label className="block text-slate-300 font-bold mb-2">Marka</label>
            <div className="flex flex-wrap gap-1.5">
              {['Hepsi', 'Hot Wheels', 'Matchbox', 'Mini GT', 'Kaido House', 'Inno64', 'Majorette'].map((brand) => (
                <button
                  key={brand}
                  onClick={() => setSelectedBrand(brand as any)}
                  className={`px-3 py-1.5 rounded-xl transition ${
                    selectedBrand === brand
                      ? 'bg-red-600 text-white font-bold shadow-md shadow-red-600/30'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>

          {/* Scale */}
          <div>
            <label className="block text-slate-300 font-bold mb-2">Ölçek</label>
            <div className="flex flex-wrap gap-1.5">
              {['Hepsi', '1:64', '1:43', '1:24', '1:18'].map((scale) => (
                <button
                  key={scale}
                  onClick={() => setSelectedScale(scale as any)}
                  className={`px-3 py-1.5 rounded-xl transition ${
                    selectedScale === scale
                      ? 'bg-red-600 text-white font-bold'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {scale}
                </button>
              ))}
            </div>
          </div>

          {/* Rarity */}
          <div>
            <label className="block text-slate-300 font-bold mb-2">Nadirlik Derecesi</label>
            <div className="flex flex-wrap gap-1.5">
              {[
                'Hepsi',
                'Super Treasure Hunt (STH)',
                'Red Line Club (RLC)',
                'Treasure Hunt (TH)',
                'Premium',
                'Boulevard',
                'Mainline',
                'Custom'
              ].map((rarity) => (
                <button
                  key={rarity}
                  onClick={() => setSelectedRarity(rarity as any)}
                  className={`px-3 py-1.5 rounded-xl transition ${
                    selectedRarity === rarity
                      ? 'bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-500/20'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {rarity}
                </button>
              ))}
            </div>
          </div>

          {/* Listing Type */}
          <div>
            <label className="block text-slate-300 font-bold mb-2">İlan Türü</label>
            <div className="grid grid-cols-2 gap-2">
              {[
                { label: 'Tüm İlanlar', val: 'Hepsi' },
                { label: 'Satılık', val: 'sale' },
                { label: 'Takaslık', val: 'sale_or_trade' },
                { label: 'Açık Artırma', val: 'auction' },
              ].map((item) => (
                <button
                  key={item.val}
                  onClick={() => setSelectedListingType(item.val as any)}
                  className={`p-2.5 rounded-xl text-center font-bold transition ${
                    selectedListingType === item.val
                      ? 'bg-sky-600 text-white border border-sky-400'
                      : 'bg-slate-950 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Max Price Slider */}
          <div className="space-y-2 p-3 bg-slate-950 rounded-xl border border-slate-800">
            <div className="flex justify-between items-center text-slate-300 font-bold">
              <span>Maksimum Fiyat:</span>
              <span className="text-red-400 font-mono text-sm">₺{maxPrice.toLocaleString('tr-TR')}</span>
            </div>
            <input
              type="range"
              min="100"
              max="10000"
              step="100"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-red-500"
            />
          </div>
        </div>

        {/* Footer Actions */}
        <div className="pt-4 border-t border-slate-800 flex items-center gap-3">
          <button
            onClick={onResetFilters}
            className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold flex items-center justify-center gap-1.5"
          >
            <RefreshCw className="w-3.5 h-3.5" />
            <span>Sıfırla</span>
          </button>

          <button
            onClick={onClose}
            className="flex-1 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white font-extrabold flex items-center justify-center gap-1.5 shadow-lg shadow-red-600/30"
          >
            <Check className="w-4 h-4" />
            <span>Uygula</span>
          </button>
        </div>
      </div>
    </div>
  );
};
