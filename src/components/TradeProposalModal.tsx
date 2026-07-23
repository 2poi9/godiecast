import React, { useState } from 'react';
import { ListingItem, CollectionItem, TradeOffer } from '../types';
import { X, Repeat, ShieldCheck, Check, Plus, Trash2, ArrowRightLeft, DollarSign } from 'lucide-react';

interface TradeProposalModalProps {
  targetListing: ListingItem;
  myGarageItems: CollectionItem[];
  onClose: () => void;
  onSubmitTradeOffer: (offer: TradeOffer) => void;
}

export const TradeProposalModal: React.FC<TradeProposalModalProps> = ({
  targetListing,
  myGarageItems,
  onClose,
  onSubmitTradeOffer,
}) => {
  const [selectedGarageItemIds, setSelectedGarageItemIds] = useState<string[]>([]);
  const [cashDifference, setCashDifference] = useState<number>(0);
  const [message, setMessage] = useState('');

  const toggleGarageItem = (id: string) => {
    if (selectedGarageItemIds.includes(id)) {
      setSelectedGarageItemIds(selectedGarageItemIds.filter((item) => item !== id));
    } else {
      setSelectedGarageItemIds([...selectedGarageItemIds, id]);
    }
  };

  const selectedItems = myGarageItems.filter((i) => selectedGarageItemIds.includes(i.id));
  const myTotalEstimatedValue = selectedItems.reduce((acc, curr) => acc + curr.estimatedCurrentValue, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const tradeOffer: TradeOffer = {
      id: `tr-${Date.now()}`,
      listingId: targetListing.id,
      listingTitle: targetListing.title,
      listingPhoto: targetListing.photos[0],
      targetSellerName: targetListing.seller.name,
      offeredItems: selectedItems.map((item) => ({
        title: item.title,
        brand: item.brand,
        condition: item.condition,
        estimatedValue: item.estimatedCurrentValue,
        photo: item.photo,
      })),
      cashDifference,
      message: message || 'Selam, ilanınız için garanti kapsamlı takas teklifi sunuyorum.',
      status: 'pending',
      date: 'Az önce',
    };

    onSubmitTradeOffer(tradeOffer);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-2xl shadow-2xl text-slate-100 overflow-hidden my-auto relative">
        {/* Header */}
        <div className="bg-slate-950 px-5 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400 font-bold">
              <Repeat className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-extrabold text-base text-slate-100">Takas Teklifi Oluştur</h3>
              <p className="text-[11px] text-slate-400">
                Hedef İlan: <strong className="text-slate-200">{targetListing.title}</strong> (₺{targetListing.price})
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

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 max-h-[80vh] overflow-y-auto">
          {/* Target Item Card */}
          <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex items-center gap-3">
            <img
              src={targetListing.photos[0]}
              alt={targetListing.title}
              referrerPolicy="no-referrer"
              className="w-14 h-14 rounded-lg object-cover border border-slate-800"
            />
            <div>
              <span className="text-[10px] text-slate-400 block font-mono">
                {targetListing.brand} • {targetListing.scale} • {targetListing.rarity}
              </span>
              <h4 className="font-bold text-xs text-slate-100">{targetListing.title}</h4>
              <span className="text-xs font-mono font-extrabold text-red-400">
                Değer: ₺{targetListing.price.toLocaleString('tr-TR')}
              </span>
            </div>
          </div>

          {/* Section 1: Choose cars from Garage */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-xs font-bold text-slate-200">
                Garajınızdan Takasa Ekleyeceğiniz Modeller
              </label>
              <span className="text-[10px] text-sky-400">
                {selectedGarageItemIds.length} model seçildi (Değer: ₺{myTotalEstimatedValue})
              </span>
            </div>

            {myGarageItems.length === 0 ? (
              <p className="text-xs text-slate-400 bg-slate-950 p-3 rounded-xl border border-slate-800">
                Garajınızda kayıtlı model bulunamadı. Lütfen önce profilinizden model ekleyiniz.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-48 overflow-y-auto pr-1">
                {myGarageItems.map((item) => {
                  const isSelected = selectedGarageItemIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      onClick={() => toggleGarageItem(item.id)}
                      className={`p-2.5 rounded-xl border transition cursor-pointer flex items-center gap-2.5 ${
                        isSelected
                          ? 'bg-sky-950/80 border-sky-500 shadow-md shadow-sky-500/10'
                          : 'bg-slate-950 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <img
                        src={item.photo}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-10 h-10 rounded-md object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-xs text-slate-200 truncate">{item.title}</div>
                        <div className="text-[10px] text-slate-400 font-mono">
                          {item.brand} • ₺{item.estimatedCurrentValue}
                        </div>
                      </div>
                      <div
                        className={`w-5 h-5 rounded-full flex items-center justify-center border ${
                          isSelected
                            ? 'bg-sky-500 border-sky-400 text-slate-950'
                            : 'border-slate-700 text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5 stroke-[3]" />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Section 2: Cash Difference (+ or -) */}
          <div className="p-3.5 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                Nakit Farkı Ekle / İste (₺ TRY)
              </label>
              <span className="text-[10px] text-slate-400">
                {cashDifference > 0
                  ? `Siz satıcıya ₺${cashDifference} ek ödeyeceksiniz`
                  : cashDifference < 0
                  ? `Satıcıdan ₺${Math.abs(cashDifference)} nakit talep ediyorsunuz`
                  : 'Nakit farkı yok (Kafa kafaya takas)'}
              </span>
            </div>

            <input
              type="number"
              placeholder="0 (Nakit farkı yoksa 0 bırakın)"
              value={cashDifference}
              onChange={(e) => setCashDifference(Number(e.target.value))}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3.5 py-2 text-sm text-emerald-400 font-mono font-bold focus:outline-none focus:border-emerald-500"
            />
          </div>

          {/* Section 3: Note for seller */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Satıcıya Takas Notu
            </label>
            <textarea
              rows={3}
              placeholder="Takas detayları, modellerin kondisyonu ve kargo planı hakkında mesajınız..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 rounded-xl p-3 text-xs text-slate-200 focus:outline-none focus:border-sky-500"
            />
          </div>

          {/* Guarantee Footer */}
          <div className="p-3 rounded-xl bg-sky-950/40 border border-sky-800/50 text-sky-300 text-xs flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-sky-400 flex-shrink-0" />
            <p className="text-[11px]">
              GoDiecast Takas Koruması: Takas kabul edilirse, iki taraf da kargoyu GoDiecast takip numarasıyla yollar. Ürünler ulaşınca karşılıklı onay alınır.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex items-center justify-end gap-3 border-t border-slate-800">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold"
            >
              İptal
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-blue-600 hover:from-sky-500 hover:to-blue-500 text-white font-extrabold text-xs shadow-lg shadow-sky-600/30 transition flex items-center gap-2 cursor-pointer"
            >
              <ArrowRightLeft className="w-4 h-4" />
              <span>Takas Teklifini Gönder</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
