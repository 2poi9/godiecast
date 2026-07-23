import React, { useState } from 'react';
import { ValuationResult, DiecastBrand, DiecastScale, RarityTier, ConditionRating } from '../types';
import { requestAiValuation } from '../services/geminiService';
import { Sparkles, Loader2, Award, Flame, TrendingUp, CheckCircle2, ShieldCheck, Tag, HelpCircle } from 'lucide-react';

export const AiValuationTool: React.FC = () => {
  const [title, setTitle] = useState('');
  const [brand, setBrand] = useState<DiecastBrand>('Hot Wheels');
  const [scale, setScale] = useState<DiecastScale>('1:64');
  const [series, setSeries] = useState('Mainline 2024');
  const [rarity, setRarity] = useState<RarityTier>('Super Treasure Hunt (STH)');
  const [condition, setCondition] = useState<ConditionRating>('MOC (Mint on Card)');
  const [notes, setNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ValuationResult | null>(null);

  const handleEvaluate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    setLoading(true);
    try {
      const res = await requestAiValuation({
        title,
        brand,
        scale,
        series,
        rarity,
        condition,
        notes,
      });
      setResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 pb-20">
      {/* Hero Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-amber-950 via-slate-900 to-red-950 p-6 sm:p-8 border border-amber-500/30 shadow-2xl">
        <div className="relative z-10 max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/40 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            GoDiecast AI Ekspertiz & Değerleme
          </div>
          <h2 className="font-black text-2xl sm:text-3xl text-white tracking-tight leading-tight">
            Hot Wheels & Diecast Modelinizin Piyasa Değerini Öğrenin
          </h2>
          <p className="text-sm text-slate-300 leading-relaxed">
            Model bilgilerini girin, Gemini Yapay Zeka ikincil pazar fiyatlarını, koleksiyoner talebini ve MOC kondisyon çarpanını anında hesaplasın.
          </p>
        </div>

        {/* Ambient Decorative Glow */}
        <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-red-600/20 rounded-full blur-3xl pointer-events-none" />
      </div>

      {/* Main Grid: Form & Results */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Form (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="font-bold text-base text-slate-100 flex items-center gap-2">
            <Tag className="w-4 h-4 text-amber-400" />
            Model Detayları
          </h3>

          <form onSubmit={handleEvaluate} className="space-y-3.5">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Model / İlan İsmi <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                required
                placeholder="Örn: Hot Wheels Nissan Skyline GT-R BNR34 STH"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3.5 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-amber-500 font-medium"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Marka</label>
                <select
                  value={brand}
                  onChange={(e) => setBrand(e.target.value as DiecastBrand)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                >
                  <option value="Hot Wheels">Hot Wheels</option>
                  <option value="Matchbox">Matchbox</option>
                  <option value="Mini GT">Mini GT</option>
                  <option value="Kaido House">Kaido House</option>
                  <option value="Inno64">Inno64</option>
                  <option value="Majorette">Majorette</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Ölçek</label>
                <select
                  value={scale}
                  onChange={(e) => setScale(e.target.value as DiecastScale)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                >
                  <option value="1:64">1:64</option>
                  <option value="1:43">1:43</option>
                  <option value="1:24">1:24</option>
                  <option value="1:18">1:18</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Nadirlik</label>
                <select
                  value={rarity}
                  onChange={(e) => setRarity(e.target.value as RarityTier)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-amber-300 font-bold focus:outline-none focus:border-amber-500"
                >
                  <option value="Super Treasure Hunt (STH)">STH (Super Treasure Hunt 🔥)</option>
                  <option value="Red Line Club (RLC)">RLC (Red Line Club 💎)</option>
                  <option value="Treasure Hunt (TH)">TH (Treasure Hunt)</option>
                  <option value="Premium">Premium / Boulevard</option>
                  <option value="Mainline">Mainline (Standart)</option>
                  <option value="Custom">Custom Work</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">Kondisyon</label>
                <select
                  value={condition}
                  onChange={(e) => setCondition(e.target.value as ConditionRating)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
                >
                  <option value="MOC (Mint on Card)">MOC (Sıfır Kapalı)</option>
                  <option value="Kartonet Hasarlı">Kartonet Hasarlı</option>
                  <option value="Loose (Kutusuz/Açık)">Loose (Kutusuz)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Ek Detaylar (Açılır Kaput, Kauçuk Teker vb.)
              </label>
              <input
                type="text"
                placeholder="Örn: 2020 Case Q, Spectraflame Mavi boya, koruma kutusunda"
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-amber-500"
              />
            </div>

            {/* Quick preset examples */}
            <div className="pt-1 flex items-center gap-2 overflow-x-auto">
              <span className="text-[10px] text-slate-400 whitespace-nowrap">Örnekler:</span>
              <button
                type="button"
                onClick={() => {
                  setTitle('Hot Wheels 1971 Datsun 510 Wagon RLC');
                  setRarity('Red Line Club (RLC)');
                }}
                className="text-[10px] bg-slate-800 hover:bg-slate-700 text-amber-300 px-2 py-1 rounded whitespace-nowrap"
              >
                Datsun 510 RLC
              </button>
              <button
                type="button"
                onClick={() => {
                  setTitle('Hot Wheels Nissan Skyline GT-R BNR34 STH');
                  setRarity('Super Treasure Hunt (STH)');
                }}
                className="text-[10px] bg-slate-800 hover:bg-slate-700 text-amber-300 px-2 py-1 rounded whitespace-nowrap"
              >
                Skyline R34 STH
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-amber-500 via-orange-500 to-red-600 hover:from-amber-400 hover:to-red-500 text-slate-950 font-black text-sm py-3 rounded-xl shadow-lg shadow-amber-500/20 transition flex items-center justify-center gap-2 cursor-pointer mt-2"
            >
              {loading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Ekspertiz Hesaplanıyor...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span>Anında Piyasa Değerini Hesapla</span>
                </>
              )}
            </button>
          </form>
        </div>

        {/* Right Results Box (6 cols) */}
        <div className="lg:col-span-6 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          {!result && !loading && (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3 my-auto text-slate-400">
              <div className="w-16 h-16 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <Sparkles className="w-8 h-8" />
              </div>
              <h4 className="font-bold text-slate-200">Henüz Analiz Yapılmadı</h4>
              <p className="text-xs max-w-xs">
                Sol taraftaki formdan Hot Wheels veya Diecast model bilgilerini girerek AI Ekspertiz raporunu oluşturabilirsiniz.
              </p>
            </div>
          )}

          {loading && (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-3 my-auto text-amber-400">
              <Loader2 className="w-10 h-10 animate-spin" />
              <p className="font-bold text-sm text-slate-200">
                Gemini Yapay Zeka Türkiye İkincil Pazarı Verilerini Analiz Ediyor...
              </p>
            </div>
          )}

          {result && !loading && (
            <div className="space-y-4 animate-fadeIn">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <span className="text-[10px] text-slate-400 uppercase font-mono block">
                    AI Değerleme Raporu
                  </span>
                  <h3 className="font-black text-lg text-slate-100">{result.modelName}</h3>
                </div>
                <span className="bg-emerald-950 text-emerald-400 border border-emerald-800 text-xs font-bold px-2.5 py-1 rounded-lg">
                  {result.marketDemand}
                </span>
              </div>

              {/* Price Range Box */}
              <div className="p-4 rounded-xl bg-gradient-to-r from-slate-950 via-amber-950/20 to-slate-950 border border-amber-500/30 text-center space-y-1">
                <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider block">
                  Tahmini İkincil Piyasa Değeri
                </span>
                <div className="text-3xl font-black text-amber-400 font-mono">
                  ₺{result.estimatedValueMin.toLocaleString('tr-TR')} - ₺{result.estimatedValueMax.toLocaleString('tr-TR')}
                </div>
                <div className="text-xs text-emerald-400 font-bold">
                  Hızlı Satış İçin Önerilen Fiyat: ₺{result.recommendedPrice.toLocaleString('tr-TR')}
                </div>
              </div>

              {/* Details Breakdown */}
              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <span className="font-bold text-slate-300 block flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-amber-400" />
                    Kondisyon Etkisi:
                  </span>
                  <p className="text-slate-400">{result.conditionImpact}</p>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <span className="font-bold text-slate-300 block flex items-center gap-1">
                    <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                    Koleksiyoner & Piyasa Yorumu:
                  </span>
                  <p className="text-slate-400 leading-relaxed">{result.collectorNotes}</p>
                </div>
              </div>

              {/* Suggested Hashtags */}
              {result.suggestedTags && (
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {result.suggestedTags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="bg-slate-800 text-amber-300/80 text-[10px] font-mono px-2 py-0.5 rounded-md"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
