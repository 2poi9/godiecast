import React from 'react';
import { X, ShieldCheck, Truck, Award, Lock, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';

interface TrustSafetyModalProps {
  onClose: () => void;
}

export const TrustSafetyModal: React.FC<TrustSafetyModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-3xl w-full max-w-2xl shadow-2xl text-slate-100 overflow-hidden my-auto relative">
        {/* Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-100">
                GoDiecast Koleksiyoner Güvenlik & İletişim Rehberi
              </h3>
              <p className="text-[11px] text-amber-400 font-semibold">
                Şeffaf, Güvenli ve Doğrudan Koleksiyoner Pazaryeri
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5 max-h-[75vh] overflow-y-auto text-xs text-slate-300 leading-relaxed">
          {/* Step 1: Direct Communication */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 font-bold flex-shrink-0">
              1
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-slate-100 flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-sky-400" />
                Doğrudan İletişim & Anlaşma
              </h4>
              <p>
                Beğendiğiniz Hot Wheels veya Diecast modelinin satıcısına platform içi sohbet veya takas teklif mekanizması ile doğrudan ulaşabilirsiniz.
              </p>
            </div>
          </div>

          {/* Step 2: Armored Packaging */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 font-bold flex-shrink-0">
              2
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-slate-100 flex items-center gap-1.5">
                <Truck className="w-4 h-4 text-amber-400" />
                Hasarsız Zırhlı Paketleme Şartı
              </h4>
              <p>
                Diecast koleksiyon kartonetlerinin ezilmemesi için ürünlerin sert mukavva kutuda ve baloncuklu ambalaj (patpat) ile gönderilmesi tavsiye edilir.
              </p>
            </div>
          </div>

          {/* Step 3: Photo Transparency */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-start gap-3.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-bold flex-shrink-0">
              3
            </div>
            <div className="space-y-1">
              <h4 className="font-bold text-sm text-slate-100 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-emerald-400" />
                Ayrıntılı Fotoğraf Kontrolü
              </h4>
              <p>
                Satıcılar cihaz galerilerinden ürünlerinin detaylı kartonet, blister şeffaflığı ve açı fotoğraflarını ilana yükler.
              </p>
            </div>
          </div>

          <div className="pt-2 text-center">
            <button
              onClick={onClose}
              className="bg-red-600 hover:bg-red-500 text-white font-extrabold text-xs px-8 py-3 rounded-xl transition shadow-lg shadow-red-600/30 cursor-pointer"
            >
              Anladım, İncelemeye Başla
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
