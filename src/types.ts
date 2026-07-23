export type ListingType = 'sale' | 'trade' | 'auction' | 'sale_or_trade';

export type DiecastBrand = 
  | 'Hot Wheels'
  | 'Matchbox'
  | 'Mini GT'
  | 'Kaido House'
  | 'Inno64'
  | 'Majorette'
  | 'Greenlight'
  | 'Auto World'
  | 'Tarmac Works'
  | 'Diğer';

export type DiecastScale = '1:64' | '1:43' | '1:24' | '1:18' | '1:32';

export type RarityTier = 
  | 'Mainline'
  | 'Treasure Hunt (TH)'
  | 'Super Treasure Hunt (STH)'
  | 'Premium'
  | 'Red Line Club (RLC)'
  | 'Boulevard'
  | 'Car Culture'
  | 'Chase / Limited'
  | 'Custom';

export type ConditionRating = 
  | 'MOC (Mint on Card)'
  | 'Kartonet Hasarlı'
  | 'Blister Hasarlı'
  | 'Loose (Kutusuz/Açık)'
  | 'Açılmış Kutulu';

export type SellerTrustBadge = 
  | 'Güvenilir Satıcı'
  | 'Eksper Onaylı'
  | 'Hızlı Kargo'
  | 'Doğrulanmış Kimlik'
  | 'Topluluk Lideri'
  | '100+ Başarılı İşlem';

export interface Seller {
  id: string;
  name: string;
  avatar: string;
  rating: number; // e.g. 4.9
  reviewCount: number;
  isVerified: boolean;
  badges: SellerTrustBadge[];
  completedSalesCount: number;
  joinedYear: string;
  city: string;
}

export interface Bid {
  id: string;
  bidderName: string;
  amount: number;
  timestamp: string;
}

export interface AuctionDetails {
  endTime: string; // ISO string or relative time
  currentBid: number;
  startingBid: number;
  bidsCount: number;
  bidsHistory: Bid[];
  minIncrement: number;
}

export interface ListingItem {
  id: string;
  title: string;
  description: string;
  brand: DiecastBrand;
  scale: DiecastScale;
  series: string; // e.g. "Mainline 2023 - Case Q", "Car Culture Boulevard #72"
  modelYear?: string;
  price: number; // in TRY ₺
  estimatedMarketValue: number; // in TRY ₺
  listingType: ListingType;
  tradeWishlist?: string; // e.g. "Aranan: Nissan Skyline R34 STH veya Porsche 911 GT3"
  rarity: RarityTier;
  condition: ConditionRating;
  photos: string[];
  seller: Seller;
  location: string;
  likesCount: number;
  isFeatured?: boolean;
  dateAdded: string;
  status: 'active' | 'reserved' | 'sold';
  auctionData?: AuctionDetails;
  viewsCount: number;
  escrowProtected: boolean;
  cardConditionRating?: number; // 1-10 scale
  blisterConditionRating?: number; // 1-10 scale
}

export interface TradeOffer {
  id: string;
  listingId: string;
  listingTitle: string;
  listingPhoto: string;
  targetSellerName: string;
  offeredItems: {
    title: string;
    brand: string;
    condition: string;
    estimatedValue: number;
    photo: string;
  }[];
  cashDifference: number; // positive = offerer pays extra, negative = requests extra
  message: string;
  status: 'pending' | 'accepted' | 'declined' | 'countered';
  date: string;
}

export interface Review {
  id: string;
  sellerId: string;
  buyerName: string;
  buyerAvatar: string;
  rating: number;
  comment: string;
  date: string;
  purchasedItemTitle: string;
}

export interface ChatMessage {
  id: string;
  conversationId: string;
  senderId: string; // 'me' or 'seller'
  text: string;
  timestamp: string;
  offerDetails?: {
    type: 'price' | 'trade';
    amount?: number;
    items?: string[];
    status: 'pending' | 'accepted' | 'declined';
  };
}

export interface CollectionItem {
  id: string;
  title: string;
  brand: DiecastBrand;
  series: string;
  rarity: RarityTier;
  condition: ConditionRating;
  purchasePrice: number;
  estimatedCurrentValue: number;
  photo: string;
  acquiredDate: string;
  notes?: string;
}

export interface ValuationResult {
  modelName: string;
  series: string;
  rarity: RarityTier;
  estimatedValueMin: number;
  estimatedValueMax: number;
  recommendedPrice: number;
  conditionImpact: string;
  marketDemand: 'Çok Yüksek 🔥' | 'Yüksek' | 'Orta' | 'Nadir Kolleksiyonluk 💎';
  collectorNotes: string;
  suggestedTags: string[];
}
