import React, { useState } from 'react';
import { ListingItem, TradeOffer } from '../types';
import { Clock, Flame, Repeat, Sparkles, Check, X, ShieldCheck, ArrowRightLeft, DollarSign } from 'lucide-react';

interface AuctionsAndTradesViewProps {
  auctionListings: ListingItem[];
  tradeOffers: TradeOffer[];
  onSelectListing: (listing: ListingItem) => void;
  onAcceptTradeOffer: (id: string) => void;
  onDeclineTradeOffer: (id: string) => void;
  onPlaceBid: (listingId: string, amount: number) => void;
}

export const AuctionsAndTradesView: React.FC<AuctionsAndTradesViewProps> = ({
  auctionListings,
  tradeOffers,
  onSelectListing,
  onAcceptTradeOffer,
  onDeclineTradeOffer,
  onPlaceBid,
}) => {
  const [activeSubTab, setActiveSubTab] = useState<'auctions' | 'trades'>('auctions');

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      {/* Tab Switcher Bar */}
      <div className="flex items-center justify-center p-1 bg-slate-900 border border-slate-800 rounded-2xl max-w-md mx-auto">
        <button
          onClick={() => setActiveSubTab('auctions')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
            activeSubTab === 'auctions'
              ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-md shadow-red-600/30'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Clock className="w-4 h-4" />
          <span>Canlı Açık Artırmalar ({auctionListings.length})</span>
        </button>

        <button
          onClick={() => setActiveSubTab('trades')}
          className={`flex-1 py-2.5 px-4 rounded-xl text-xs font-bold transition flex items-center justify-center gap-2 ${
            activeSubTab === 'trades'
              ? 'bg-gradient-to-r from-sky-600 to-blue-600 text-white shadow-md shadow-sky-600/30'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Repeat className="w-4 h-4" />
          <span>Takas Teklifleri ({tradeOffers.length})</span>
        </button>
      </div>

      {/* SubTab 1: Live Auctions */}
      {activeSubTab === 'auctions' && (
        <div className="space-y-4">
          <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-red-500 animate-ping" />
              <span className="font-bold text-slate-200">
                GoDiecast Canlı Müzayede Salonu
              </span>
            </div>
            <span className="text-slate-400">
              Tüm açık artırma teklifleri anlık olarak güncellenir.
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {auctionListings.map((auction) => (
              <div
                key={auction.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between gap-3 shadow-xl relative overflow-hidden"
              >
                <div className="flex gap-3">
                  <img
                    src={auction.photos[0]}
                    alt={auction.title}
                    referrerPolicy="no-referrer"
                    className="w-28 h-28 rounded-xl object-cover border border-slate-800 flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0 space-y-1">
                    <div className="flex items-center gap-1.5">
                      <span className="bg-red-600 text-white font-extrabold text-[9px] px-2 py-0.5 rounded-full flex items-center gap-1 animate-pulse">
                        <Clock className="w-3 h-3" />
                        CANLI MÜZAYEDE
                      </span>
                    </div>

                    <h4
                      onClick={() => onSelectListing(auction)}
                      className="font-extrabold text-sm text-slate-100 hover:text-red-400 cursor-pointer line-clamp-2"
                    >
                      {auction.title}
                    </h4>

                    <div className="text-xs pt-1">
                      <span className="text-slate-400">En Yüksek Teklif: </span>
                      <span className="font-black text-red-400 text-base font-mono">
                        ₺{auction.auctionData?.currentBid.toLocaleString('tr-TR')}
                      </span>
                    </div>

                    <span className="text-[10px] text-slate-500 block">
                      {auction.auctionData?.bidsCount || 0} Teklif Verildi • Son Dakikalar
                    </span>
                  </div>
                </div>

                {/* Bidding Quick Bar */}
                <div className="pt-2 border-t border-slate-800 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onSelectListing(auction)}
                    className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold py-2 rounded-xl transition"
                  >
                    Detaylar & Geçmiş
                  </button>

                  <button
                    onClick={() => {
                      const nextBid = (auction.auctionData?.currentBid || auction.price) + 50;
                      onPlaceBid(auction.id, nextBid);
                    }}
                    className="flex-1 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-extrabold text-xs py-2 rounded-xl shadow-md shadow-red-600/30 transition flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>+₺50 Teklif Ver</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* SubTab 2: Trade Proposals */}
      {activeSubTab === 'trades' && (
        <div className="space-y-4">
          {tradeOffers.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 space-y-2">
              <Repeat className="w-10 h-10 text-slate-600 mx-auto" />
              <h4 className="font-bold text-slate-200">Henüz Bekleyen Takas Teklifiniz Yok</h4>
              <p className="text-xs">
                Pazaryerindeki ilanlara 'Takas Teklifi Sun' butonunu kullanarak teklif iletebilirsiniz.
              </p>
            </div>
          ) : (
            tradeOffers.map((offer) => (
              <div
                key={offer.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-4 space-y-3 shadow-xl"
              >
                <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                    <span className="font-bold text-xs text-slate-200">
                      Takas Teklifi ({offer.targetSellerName} satıcısına)
                    </span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono">{offer.date}</span>
                </div>

                {/* Offer Comparison row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs">
                  {/* Offered items */}
                  <div>
                    <span className="text-[10px] text-sky-400 font-bold block uppercase mb-1">
                      Teklif Edilen Modeller:
                    </span>
                    {offer.offeredItems.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2 py-1">
                        <img
                          src={item.photo}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-8 h-8 rounded object-cover"
                        />
                        <div>
                          <span className="font-bold text-slate-200 block truncate max-w-[180px]">
                            {item.title}
                          </span>
                          <span className="text-[10px] text-slate-400">
                            {item.brand} • ₺{item.estimatedValue}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Cash diff & Target */}
                  <div className="border-t sm:border-t-0 sm:border-l border-slate-800 pt-2 sm:pt-0 sm:pl-3 space-y-1">
                    <span className="text-[10px] text-amber-400 font-bold block uppercase">
                      Nakit Farkı:
                    </span>
                    <span className="font-bold text-emerald-400 text-sm font-mono block">
                      {offer.cashDifference > 0
                        ? `+₺${offer.cashDifference} Nakit Ekleniyor`
                        : offer.cashDifference < 0
                        ? `-₺${Math.abs(offer.cashDifference)} Nakit Talep Ediliyor`
                        : 'Kafa Kafaya Takas'}
                    </span>
                    <p className="text-[11px] text-slate-300 italic pt-1">"{offer.message}"</p>
                  </div>
                </div>

                {/* Status or actions */}
                <div className="flex items-center justify-between text-xs pt-1">
                  <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px]">
                    <ShieldCheck className="w-4 h-4" />
                    <span>GoDiecast Çift Taraflı Güvenli Takas Koruması</span>
                  </div>

                  {offer.status === 'pending' ? (
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => onDeclineTradeOffer(offer.id)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition"
                        title="İptal Et / Reddet"
                      >
                        <X className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => onAcceptTradeOffer(offer.id)}
                        className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold px-3 py-1.5 rounded-lg transition"
                      >
                        Teklifi Kabul Et
                      </button>
                    </div>
                  ) : (
                    <span className="bg-emerald-950 text-emerald-400 px-2.5 py-1 rounded-lg font-bold border border-emerald-800">
                      Kabul Edildi
                    </span>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};
