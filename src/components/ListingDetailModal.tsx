import React, { useState } from 'react';
import { ListingItem } from '../types';
import { UserProfile } from './AuthModal';
import {
  X,
  ShieldCheck,
  Star,
  MapPin,
  CheckCircle2,
  Heart,
  Share2,
  Repeat,
  MessageSquare,
  Clock,
  Sparkles,
  AlertCircle,
  Truck,
  Flame,
  Award,
  Edit3,
  Trash2
} from 'lucide-react';

interface ListingDetailModalProps {
  listing: ListingItem | null;
  onClose: () => void;
  onOpenTradeProposal: (listing: ListingItem) => void;
  onOpenChat: (listing: ListingItem) => void;
  onPlaceBid?: (listingId: string, bidAmount: number) => void;
  onBuyWithEscrow?: (listing: ListingItem) => void;
  isLiked: boolean;
  onLikeToggle: (id: string, e: React.MouseEvent) => void;
  currentUser?: UserProfile | null;
  onEditListing?: (listing: ListingItem) => void;
  onDeleteListing?: (listingId: string) => void;
}

export const ListingDetailModal: React.FC<ListingDetailModalProps> = ({
  listing,
  onClose,
  onOpenTradeProposal,
  onOpenChat,
  onPlaceBid,
  onBuyWithEscrow,
  isLiked,
  onLikeToggle,
  currentUser,
  onEditListing,
  onDeleteListing,
}) => {
  if (!listing) return null;

  const isOwner = currentUser && (listing.seller.id === currentUser.id || listing.seller.name.includes('(Siz)'));

  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [bidInput, setBidInput] = useState<number>(
    listing.auctionData ? listing.auctionData.currentBid + listing.auctionData.minIncrement : listing.price + 50
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl text-slate-100 flex flex-col my-auto relative">
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 bg-slate-900/95 backdrop-blur-md px-4 py-3 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-red-500/20 text-red-400 font-bold text-xs px-2 py-0.5 rounded border border-red-500/30 uppercase tracking-wider">
              {listing.brand}
            </span>
            <span className="text-slate-400 text-xs font-mono">{listing.scale}</span>
            <span className="text-slate-500 text-xs hidden sm:inline">• {listing.series}</span>
          </div>

          <div className="flex items-center gap-2">
            {isOwner && onEditListing && (
              <button
                onClick={() => {
                  onClose();
                  onEditListing(listing);
                }}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-400 border border-amber-500/30 hover:bg-amber-500/30 font-bold text-xs transition cursor-pointer"
              >
                <Edit3 className="w-3.5 h-3.5" />
                <span>İlanı Düzenle</span>
              </button>
            )}

            {isOwner && onDeleteListing && (
              <button
                onClick={() => {
                  if (confirm('Bu ilanı silmek istediğinizden emin misiniz?')) {
                    onClose();
                    onDeleteListing(listing.id);
                  }
                }}
                className="p-2 rounded-lg bg-slate-800 hover:bg-red-600/30 text-slate-400 hover:text-red-400 border border-slate-700 transition cursor-pointer"
                title="İlanı Sil"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}

            <button
              onClick={(e) => onLikeToggle(listing.id, e)}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              title="Favorilere Ekle"
            >
              <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
            </button>
            <button
              onClick={() => {
                navigator.clipboard?.writeText(window.location.href);
                alert('İlan bağlantısı kopyalandı!');
              }}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition"
              title="Paylaş"
            >
              <Share2 className="w-4 h-4" />
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left Column: Photo Gallery (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="relative aspect-[4/3] sm:aspect-square bg-slate-950 rounded-xl overflow-hidden border border-slate-800 shadow-inner">
              <img
                src={listing.photos[activePhotoIdx]}
                alt={listing.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />

              {/* Rarity & Escrow Overlays */}
              <div className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md px-2.5 py-1 rounded-lg border border-slate-800 text-amber-400 font-extrabold text-xs flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                {listing.rarity}
              </div>

              <div className="absolute bottom-3 right-3 bg-emerald-950/90 text-emerald-400 border border-emerald-500/40 px-2.5 py-1 rounded-lg text-xs font-bold flex items-center gap-1">
                <ShieldCheck className="w-4 h-4" />
                Güvenli Havuz Korumalı
              </div>
            </div>

            {/* Photo Thumbnails */}
            {listing.photos.length > 1 && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {listing.photos.map((photo, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActivePhotoIdx(idx)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activePhotoIdx === idx
                        ? 'border-red-500 scale-95'
                        : 'border-slate-800 hover:border-slate-600'
                    }`}
                  >
                    <img
                      src={photo}
                      alt={`Thumbnail ${idx}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Condition Rating Breakdown Checklist */}
            <div className="bg-slate-950/60 p-3.5 rounded-xl border border-slate-800/80 text-xs space-y-2">
              <h4 className="font-bold text-slate-200 flex items-center gap-1.5">
                <Award className="w-4 h-4 text-amber-400" />
                Kondisyon & Ekspertiz Durumu
              </h4>

              <div className="grid grid-cols-2 gap-2 text-slate-300">
                <div className="bg-slate-900 p-2 rounded border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Kartonet (Card)</span>
                  <span className="font-bold text-emerald-400">
                    {listing.cardConditionRating ? `${listing.cardConditionRating}/10` : '10/10 MOC'}
                  </span>
                </div>
                <div className="bg-slate-900 p-2 rounded border border-slate-800">
                  <span className="text-slate-400 block text-[10px]">Blister (Plastik)</span>
                  <span className="font-bold text-emerald-400">
                    {listing.blisterConditionRating ? `${listing.blisterConditionRating}/10` : '10/10 Sağlam'}
                  </span>
                </div>
              </div>

              <p className="text-[11px] text-slate-400 leading-relaxed italic">
                "{listing.condition}" — Satıcı bu ürünün tüm detaylı açılarını fotoğraflayarak şeffaf beyanda bulunmuştur.
              </p>
            </div>
          </div>

          {/* Right Column: Listing Info & Seller Actions (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div>
              {/* Title & Series */}
              <h2 className="font-extrabold text-lg sm:text-xl text-slate-100 leading-snug">
                {listing.title}
              </h2>

              <div className="flex flex-wrap items-center gap-3 mt-2 text-xs text-slate-400">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  {listing.location}
                </span>
                <span>•</span>
                <span>Yayınlanma: {listing.dateAdded}</span>
                <span>•</span>
                <span>Görüntülenme: {listing.viewsCount}</span>
              </div>

              {/* Price Banner */}
              <div className="mt-4 p-4 rounded-xl bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <span className="text-xs text-slate-400 font-medium block">
                    {listing.listingType === 'auction' ? 'Güncel Açık Artırma Bidi' : 'Satış Fiyatı'}
                  </span>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl sm:text-3xl font-black text-red-400 font-mono">
                      ₺{listing.price.toLocaleString('tr-TR')}
                    </span>
                    {listing.estimatedMarketValue > 0 && (
                      <span className="text-xs text-slate-400 line-through">
                        Piyasa: ₺{listing.estimatedMarketValue.toLocaleString('tr-TR')}
                      </span>
                    )}
                  </div>
                </div>

                {listing.listingType === 'auction' && (
                  <div className="text-right">
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-red-400 animate-pulse">
                      <Clock className="w-3.5 h-3.5" />
                      Son Saate Girildi
                    </span>
                    <span className="block text-[11px] text-slate-400">
                      {listing.auctionData?.bidsCount || 0} Teklif Verildi
                    </span>
                  </div>
                )}
              </div>

              {/* Trade Wishlist Notice if tradeable */}
              {listing.tradeWishlist && (
                <div className="mt-3 p-3 rounded-xl bg-sky-950/60 border border-sky-800/80 text-sky-200 text-xs flex items-start gap-2.5">
                  <Repeat className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-sky-300 block">Satıcının Takas İsteği:</span>
                    <span>{listing.tradeWishlist}</span>
                  </div>
                </div>
              )}

              {/* Description */}
              <div className="mt-4 space-y-1">
                <h4 className="font-bold text-xs uppercase tracking-wider text-slate-400">
                  İlan Açıklaması
                </h4>
                <p className="text-sm text-slate-300 leading-relaxed whitespace-pre-line bg-slate-950/40 p-3 rounded-xl border border-slate-800/50">
                  {listing.description}
                </p>
              </div>

              {/* Seller Profile Card */}
              <div className="mt-4 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={listing.seller.avatar}
                    alt={listing.seller.name}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-full object-cover border-2 border-slate-700"
                  />
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-sm text-slate-100">{listing.seller.name}</h4>
                      {listing.seller.isVerified && (
                        <CheckCircle2 className="w-4 h-4 text-sky-400 fill-sky-400/20" />
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
                      <span className="flex items-center gap-1 text-amber-400 font-bold">
                        <Star className="w-3.5 h-3.5 fill-amber-400" />
                        {listing.seller.rating.toFixed(1)}
                      </span>
                      <span>•</span>
                      <span>{listing.seller.completedSalesCount} Başarılı İşlem</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => onOpenChat(listing)}
                  className="flex items-center gap-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs px-3 py-2 rounded-lg font-semibold transition"
                >
                  <MessageSquare className="w-4 h-4 text-sky-400" />
                  <span>Mesaj Gönder</span>
                </button>
              </div>

              {/* Direct Collector Contact Safety Notice */}
              <div className="mt-3 p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs flex items-start gap-2.5">
                <CheckCircle2 className="w-5 h-5 text-sky-400 flex-shrink-0 mt-0.5" />
                <div className="text-[11px]">
                  <strong className="text-slate-200 block text-xs font-bold mb-0.5">
                    Koleksiyoner Doğrudan İletişim
                  </strong>
                  Satıcı ile direkt mesajlaşarak elden teslim veya kargo şartlarında anlaşabilir, sorularınızı sorabilirsiniz.
                </div>
              </div>
            </div>

            {/* Action Buttons Section */}
            <div className="pt-4 border-t border-slate-800 space-y-2">
              {listing.listingType === 'auction' ? (
                /* Auction Bidding Controls */
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <input
                      type="number"
                      value={bidInput}
                      onChange={(e) => setBidInput(Number(e.target.value))}
                      step={listing.auctionData?.minIncrement || 50}
                      className="bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-slate-100 font-mono font-bold text-sm w-36 focus:outline-none focus:border-red-500"
                    />
                    <button
                      onClick={() => onPlaceBid && onPlaceBid(listing.id, bidInput)}
                      className="flex-1 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-extrabold text-sm py-2.5 rounded-lg shadow-lg shadow-red-600/30 transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>₺{bidInput.toLocaleString('tr-TR')} Teklif Ver</span>
                    </button>
                  </div>
                  <p className="text-[10px] text-slate-400 text-center">
                    Minimum artış ₺{listing.auctionData?.minIncrement || 50}TL.
                  </p>
                </div>
              ) : (
                /* Standard Purchase & Trade Buttons */
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    onClick={() => onOpenChat(listing)}
                    className="w-full bg-gradient-to-r from-red-600 via-orange-600 to-red-500 hover:from-red-500 hover:to-orange-500 text-white font-extrabold text-sm py-3 px-4 rounded-xl shadow-lg shadow-red-600/25 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <MessageSquare className="w-5 h-5" />
                    <span>Satıcı ile İletişime Geç (₺{listing.price.toLocaleString('tr-TR')})</span>
                  </button>

                  <button
                    onClick={() => onOpenTradeProposal(listing)}
                    className="w-full bg-slate-800 hover:bg-slate-700 text-sky-300 font-bold text-sm py-3 px-4 rounded-xl border border-sky-500/30 transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Repeat className="w-5 h-5 text-sky-400" />
                    <span>Takas Teklifi Sun</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
