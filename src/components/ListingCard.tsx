import React from 'react';
import { ListingItem } from '../types';
import { ShieldCheck, Heart, Flame, Crown, Star, Clock, MapPin, CheckCircle2, Repeat, MessageSquare } from 'lucide-react';

interface ListingCardProps {
  listing: ListingItem;
  onSelect: (listing: ListingItem) => void;
  onLikeToggle: (id: string, e: React.MouseEvent) => void;
  isLiked: boolean;
  onOpenChat?: (listing: ListingItem, e: React.MouseEvent) => void;
}

export const ListingCard: React.FC<ListingCardProps> = ({
  listing,
  onSelect,
  onLikeToggle,
  isLiked,
  onOpenChat,
}) => {
  // Helper for rarity styling
  const getRarityBadge = () => {
    switch (listing.rarity) {
      case 'Super Treasure Hunt (STH)':
        return (
          <span className="inline-flex items-center gap-1 bg-gradient-to-r from-amber-500 via-yellow-400 to-amber-600 text-slate-950 font-black text-[10px] px-2 py-0.5 rounded-full shadow-md shadow-amber-500/30 uppercase tracking-wider">
            <Flame className="w-3 h-3 fill-slate-950" />
            STH (Gold)
          </span>
        );
      case 'Red Line Club (RLC)':
        return (
          <span className="inline-flex items-center gap-1 bg-gradient-to-r from-red-600 to-rose-700 text-white font-black text-[10px] px-2 py-0.5 rounded-full shadow-md shadow-red-600/30 uppercase tracking-wider">
            <Crown className="w-3 h-3 fill-white" />
            RLC Exclusive
          </span>
        );
      case 'Treasure Hunt (TH)':
        return (
          <span className="inline-flex items-center gap-1 bg-teal-500 text-slate-950 font-bold text-[10px] px-2 py-0.5 rounded-full uppercase tracking-wider">
            <Flame className="w-3 h-3" />
            TH
          </span>
        );
      case 'Boulevard':
      case 'Car Culture':
      case 'Premium':
        return (
          <span className="inline-flex items-center gap-1 bg-slate-800 text-amber-400 border border-amber-500/40 font-bold text-[10px] px-2 py-0.5 rounded-full">
            <Star className="w-3 h-3 fill-amber-400" />
            {listing.rarity}
          </span>
        );
      case 'Custom':
        return (
          <span className="inline-flex items-center gap-1 bg-purple-900/80 text-purple-300 border border-purple-500/40 font-bold text-[10px] px-2 py-0.5 rounded-full">
            Custom Work
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded-full">
            {listing.rarity}
          </span>
        );
    }
  };

  return (
    <div
      onClick={() => onSelect(listing)}
      className="group bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col justify-between cursor-pointer relative"
    >
      {/* Top Image Box */}
      <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
        <img
          src={listing.photos[0]}
          alt={listing.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />

        {/* Top Badges Overlay */}
        <div className="absolute top-2 left-2 flex flex-wrap gap-1 z-10">
          {getRarityBadge()}
          {listing.listingType === 'auction' && (
            <span className="inline-flex items-center gap-1 bg-red-600 text-white font-bold text-[10px] px-2 py-0.5 rounded-full animate-pulse">
              <Clock className="w-3 h-3" />
              Açık Artırma
            </span>
          )}
          {listing.listingType === 'sale_or_trade' && (
            <span className="inline-flex items-center gap-1 bg-sky-950/90 text-sky-400 border border-sky-500/30 text-[10px] font-semibold px-2 py-0.5 rounded-full">
              <Repeat className="w-3 h-3" />
              Takaslık
            </span>
          )}
        </div>

        {/* Like Button */}
        <button
          onClick={(e) => onLikeToggle(listing.id, e)}
          className="absolute top-2 right-2 z-10 w-8 h-8 rounded-full bg-slate-950/70 backdrop-blur-md flex items-center justify-center text-slate-300 hover:text-red-500 transition-colors"
        >
          <Heart className={`w-4 h-4 ${isLiked ? 'fill-red-500 text-red-500' : ''}`} />
        </button>

        {/* Condition Rating Tag at bottom of photo */}
        <div className="absolute bottom-2 left-2 z-10 bg-slate-950/80 backdrop-blur-md text-slate-300 text-[10px] font-medium px-2 py-0.5 rounded-md border border-slate-800 flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
          {listing.condition}
        </div>
      </div>

      {/* Content Body */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-2">
        <div>
          {/* Brand & Scale */}
          <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1 font-mono">
            <span>{listing.brand} • {listing.scale}</span>
            <span className="text-slate-500">{listing.series}</span>
          </div>

          {/* Title */}
          <h3 className="font-bold text-sm text-slate-100 line-clamp-2 group-hover:text-red-400 transition-colors leading-tight">
            {listing.title}
          </h3>
        </div>

        {/* Price & Action Section */}
        <div className="pt-2 border-t border-slate-800/80 flex items-end justify-between gap-2 mt-1">
          <div>
            <div className="text-[10px] text-slate-400 font-medium">
              {listing.listingType === 'auction' ? 'Mevcut Teklif' : 'Fiyat'}
            </div>
            <div className="font-black text-base text-red-400 font-mono">
              ₺{listing.price.toLocaleString('tr-TR')}
            </div>
            {listing.estimatedMarketValue > listing.price && (
              <div className="text-[9px] text-emerald-400 font-medium">
                Piyasa: ₺{listing.estimatedMarketValue.toLocaleString('tr-TR')} (%{Math.round(((listing.estimatedMarketValue - listing.price) / listing.estimatedMarketValue) * 100)} Fırsat)
              </div>
            )}
          </div>

          {/* Seller Avatar & Badge */}
          <div className="flex items-center gap-1.5 bg-slate-950/50 p-1 rounded-lg border border-slate-800">
            <img
              src={listing.seller.avatar}
              alt={listing.seller.name}
              referrerPolicy="no-referrer"
              className="w-5 h-5 rounded-full object-cover"
            />
            <div className="text-left">
              <div className="flex items-center gap-0.5 text-[10px] font-bold text-slate-200">
                <span className="truncate max-w-[70px]">{listing.seller.name.split(' ')[0]}</span>
                {listing.seller.isVerified && (
                  <CheckCircle2 className="w-3 h-3 text-sky-400 fill-sky-400/20" />
                )}
              </div>
              <div className="text-[9px] text-slate-400 flex items-center gap-0.5">
                <Star className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                <span>{listing.seller.rating.toFixed(1)}</span>
              </div>
            </div>
          </div>
        </div>

        {/* City & Direct Send Message Action */}
        <div className="flex items-center justify-between text-[10px] text-slate-500 pt-2 border-t border-slate-800/40 mt-1">
          <span className="flex items-center gap-0.5 text-slate-300 font-medium">
            <MapPin className="w-3 h-3 text-red-400" />
            {listing.location}
          </span>

          {onOpenChat && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onOpenChat(listing, e);
              }}
              className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-sky-300 font-bold text-[10px] px-2.5 py-1 rounded-lg border border-sky-500/30 transition cursor-pointer"
            >
              <MessageSquare className="w-3 h-3 text-sky-400" />
              <span>Mesaj Gönder</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
