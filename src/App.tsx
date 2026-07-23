import React, { useState, useMemo } from 'react';
import {
  ListingItem,
  CollectionItem,
  TradeOffer,
  DiecastBrand,
  DiecastScale,
  RarityTier,
  ListingType,
  ConditionRating
} from './types';
import { INITIAL_LISTINGS, MY_GARAGE_ITEMS, MOCK_TRADE_OFFERS, MOCK_SELLERS } from './data/mockData';
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { ListingCard } from './components/ListingCard';
import { ListingDetailModal } from './components/ListingDetailModal';
import { CreateListingModal } from './components/CreateListingModal';
import { TradeProposalModal } from './components/TradeProposalModal';
import { AiValuationTool } from './components/AiValuationTool';
import { GarageView } from './components/GarageView';
import { AuctionsAndTradesView } from './components/AuctionsAndTradesView';
import { TrustSafetyModal } from './components/TrustSafetyModal';
import { ChatModal } from './components/ChatModal';
import { FilterDrawer } from './components/FilterDrawer';
import { AuthModal, UserProfile } from './components/AuthModal';
import { EditProfileModal } from './components/EditProfileModal';
import { DownloadModal } from './components/DownloadModal';
import { MessagesInboxView, Conversation } from './components/MessagesInboxView';
import {
  Search,
  SlidersHorizontal,
  Flame,
  ShieldCheck,
  Sparkles,
  Repeat,
  Clock,
  Car,
  TrendingUp,
  Award,
  CheckCircle2,
  PlusCircle,
  HelpCircle,
  UserCheck,
  MapPin,
  MessageSquare
} from 'lucide-react';

export default function App() {
  // Navigation & Frame States
  const [activeTab, setActiveTab] = useState<'explore' | 'trades' | 'messages' | 'ai_eval' | 'garage'>('explore');
  const [isMobileFrame, setIsMobileFrame] = useState(false);

  // User Auth State
  const [currentUser, setCurrentUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem('godiecast_current_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  // Data Collections
  const [listings, setListings] = useState<ListingItem[]>(() => {
    try {
      const saved = localStorage.getItem('godiecast_listings');
      return saved ? JSON.parse(saved) : INITIAL_LISTINGS;
    } catch {
      return INITIAL_LISTINGS;
    }
  });

  const [myGarageItems, setMyGarageItems] = useState<CollectionItem[]>(() => {
    try {
      const saved = localStorage.getItem('godiecast_garage');
      return saved ? JSON.parse(saved) : MY_GARAGE_ITEMS;
    } catch {
      return MY_GARAGE_ITEMS;
    }
  });

  const [tradeOffers, setTradeOffers] = useState<TradeOffer[]>(() => {
    try {
      const saved = localStorage.getItem('godiecast_trade_offers');
      return saved ? JSON.parse(saved) : MOCK_TRADE_OFFERS;
    } catch {
      return MOCK_TRADE_OFFERS;
    }
  });

  const [likedListingIds, setLikedListingIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('godiecast_liked');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [notificationCount, setNotificationCount] = useState(0);

  // Initial Conversations State
  const [conversations, setConversations] = useState<Conversation[]>(() => {
    try {
      const saved = localStorage.getItem('godiecast_conversations');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // Sync state changes with localStorage
  React.useEffect(() => {
    if (currentUser) {
      localStorage.setItem('godiecast_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('godiecast_current_user');
    }
  }, [currentUser]);

  React.useEffect(() => {
    localStorage.setItem('godiecast_listings', JSON.stringify(listings));
  }, [listings]);

  React.useEffect(() => {
    localStorage.setItem('godiecast_garage', JSON.stringify(myGarageItems));
  }, [myGarageItems]);

  React.useEffect(() => {
    localStorage.setItem('godiecast_trade_offers', JSON.stringify(tradeOffers));
  }, [tradeOffers]);

  React.useEffect(() => {
    localStorage.setItem('godiecast_conversations', JSON.stringify(conversations));
  }, [conversations]);

  React.useEffect(() => {
    localStorage.setItem('godiecast_liked', JSON.stringify(likedListingIds));
  }, [likedListingIds]);

  // Modals & Drawers
  const [selectedListing, setSelectedListing] = useState<ListingItem | null>(null);
  const [showCreateListing, setShowCreateListing] = useState(false);
  const [listingToEdit, setListingToEdit] = useState<ListingItem | null>(null);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [tradeTargetListing, setTradeTargetListing] = useState<ListingItem | null>(null);
  const [chatListing, setChatListing] = useState<ListingItem | null>(null);
  const [showTrustSafety, setShowTrustSafety] = useState(false);
  const [showFilterDrawer, setShowFilterDrawer] = useState(false);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [showDownloadModal, setShowDownloadModal] = useState(false);

  // Search & Filter State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategoryPill, setSelectedCategoryPill] = useState<string>('Hepsi');

  // Filter Drawer State
  const [selectedBrand, setSelectedBrand] = useState<DiecastBrand | 'Hepsi'>('Hepsi');
  const [selectedScale, setSelectedScale] = useState<DiecastScale | 'Hepsi'>('Hepsi');
  const [selectedRarity, setSelectedRarity] = useState<RarityTier | 'Hepsi'>('Hepsi');
  const [selectedListingType, setSelectedListingType] = useState<ListingType | 'Hepsi'>('Hepsi');
  const [selectedCondition, setSelectedCondition] = useState<ConditionRating | 'Hepsi'>('Hepsi');
  const [selectedCity, setSelectedCity] = useState<string | 'Hepsi'>('Hepsi');
  const [maxPrice, setMaxPrice] = useState<number>(10000);

  // Total Unread Messages
  const unreadMessagesCount = useMemo(() => {
    return conversations.reduce((acc, c) => acc + c.unreadCount, 0);
  }, [conversations]);

  // Calculate Garage Total Value
  const totalGarageValue = useMemo(() => {
    return myGarageItems.reduce((acc, item) => acc + item.estimatedCurrentValue, 0);
  }, [myGarageItems]);

  // Current User Published Listings
  const userListings = useMemo(() => {
    if (!currentUser) return [];
    return listings.filter(
      (l) => l.seller.id === currentUser.id || l.seller.name.includes('(Siz)')
    );
  }, [listings, currentUser]);

  // Like Toggle
  const handleLikeToggle = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (likedListingIds.includes(id)) {
      setLikedListingIds(likedListingIds.filter((item) => item !== id));
    } else {
      setLikedListingIds([...likedListingIds, id]);
    }
  };

  // Open Chat / Direct Messaging from any listing
  const handleOpenListingChat = (item: ListingItem) => {
    if (!currentUser) {
      handleOpenAuth('login');
      return;
    }

    // Check if conversation already exists for this listing
    let existing = conversations.find((c) => c.listing.id === item.id);
    if (!existing) {
      const newConv: Conversation = {
        id: `conv-${Date.now()}`,
        listing: item,
        otherUser: {
          name: item.seller.name,
          avatar: item.seller.avatar,
          city: item.seller.city || item.location,
          isVerified: item.seller.isVerified,
          rating: item.seller.rating,
        },
        lastMessage: `Merhaba, "${item.title}" ilanınız hakkında mesaj göndermek istiyorum.`,
        lastTimestamp: 'Şimdi',
        unreadCount: 0,
        messages: [
          {
            id: `m-${Date.now()}`,
            conversationId: `conv-${Date.now()}`,
            senderId: 'me',
            text: `Merhaba ${item.seller.name}, "${item.title}" ilanınız ile ilgileniyorum. Durumu ve teslimat detaylarını görüşebilir miyiz?`,
            timestamp: 'Şimdi',
          },
        ],
      };
      setConversations([newConv, ...conversations]);
    }

    // Switch to messages tab
    setActiveTab('messages');
  };

  // Send message inside conversation
  const handleSendMessage = (conversationId: string, text: string, offerAmount?: number) => {
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id === conversationId) {
          const newMsg = {
            id: `m-${Date.now()}`,
            conversationId,
            senderId: 'me',
            text,
            timestamp: 'Şimdi',
            offerDetails: offerAmount
              ? { type: 'price' as const, amount: offerAmount, status: 'pending' as const }
              : undefined,
          };
          return {
            ...c,
            lastMessage: text,
            lastTimestamp: 'Şimdi',
            messages: [...c.messages, newMsg],
          };
        }
        return c;
      })
    );
  };

  // Filter Listings
  const filteredListings = useMemo(() => {
    return listings.filter((item) => {
      // Search term
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesTitle = item.title.toLowerCase().includes(query);
        const matchesBrand = item.brand.toLowerCase().includes(query);
        const matchesSeries = item.series.toLowerCase().includes(query);
        const matchesRarity = item.rarity.toLowerCase().includes(query);
        const matchesLocation = item.location.toLowerCase().includes(query);
        if (!matchesTitle && !matchesBrand && !matchesSeries && !matchesRarity && !matchesLocation)
          return false;
      }

      // Quick Pill filter
      if (selectedCategoryPill !== 'Hepsi') {
        if (selectedCategoryPill === 'STH' && !item.rarity.includes('STH')) return false;
        if (selectedCategoryPill === 'RLC' && !item.rarity.includes('RLC')) return false;
        if (selectedCategoryPill === 'Premium' && !['Premium', 'Boulevard', 'Car Culture'].includes(item.rarity))
          return false;
        if (selectedCategoryPill === 'Açık Artırma' && item.listingType !== 'auction') return false;
        if (selectedCategoryPill === 'Takaslık' && item.listingType !== 'sale_or_trade' && item.listingType !== 'trade')
          return false;
      }

      // City Filter
      if (selectedCity !== 'Hepsi') {
        const itemCity = item.location || item.seller?.city || '';
        if (!itemCity.toLowerCase().includes(selectedCity.toLowerCase())) return false;
      }

      // Drawer Filters
      if (selectedBrand !== 'Hepsi' && item.brand !== selectedBrand) return false;
      if (selectedScale !== 'Hepsi' && item.scale !== selectedScale) return false;
      if (selectedRarity !== 'Hepsi' && item.rarity !== selectedRarity) return false;
      if (selectedListingType !== 'Hepsi' && item.listingType !== selectedListingType) return false;
      if (selectedCondition !== 'Hepsi' && item.condition !== selectedCondition) return false;
      if (item.price > maxPrice) return false;

      return true;
    });
  }, [
    listings,
    searchQuery,
    selectedCategoryPill,
    selectedCity,
    selectedBrand,
    selectedScale,
    selectedRarity,
    selectedListingType,
    selectedCondition,
    maxPrice,
  ]);

  // Reset Filters
  const handleResetFilters = () => {
    setSelectedBrand('Hepsi');
    setSelectedScale('Hepsi');
    setSelectedRarity('Hepsi');
    setSelectedListingType('Hepsi');
    setSelectedCondition('Hepsi');
    setSelectedCity('Hepsi');
    setMaxPrice(10000);
    setSearchQuery('');
    setSelectedCategoryPill('Hepsi');
  };

  // Auth Handlers
  const handleOpenAuth = (mode: 'login' | 'register' = 'login') => {
    setAuthMode(mode);
    setShowAuthModal(true);
  };

  const handleLoginSuccess = (user: UserProfile) => {
    setCurrentUser(user);
    setShowAuthModal(false);
    alert(`Hoş geldiniz, ${user.name}! Giriş başarıyla yapıldı.`);
  };

  const handleLogout = () => {
    setCurrentUser(null);
    alert('Hesabınızdan çıkış yapıldı.');
  };

  // Profile Edit Handler
  const handleSaveProfile = (updatedProfile: UserProfile) => {
    setCurrentUser(updatedProfile);
    // Update listing sellers for this user
    setListings((prev) =>
      prev.map((l) => {
        if (l.seller.id === updatedProfile.id || l.seller.name.includes('(Siz)')) {
          return {
            ...l,
            seller: {
              ...l.seller,
              name: `${updatedProfile.name} (Siz)`,
              avatar: updatedProfile.avatar,
              city: updatedProfile.city,
            },
            location: l.location.includes('/')
              ? `${updatedProfile.city} / ${l.location.split(' / ')[1]}`
              : updatedProfile.city,
          };
        }
        return l;
      })
    );
    alert('Profil bilgileriniz başarıyla güncellendi.');
  };

  // Edit & Delete Listing Handlers
  const handleEditListing = (listing: ListingItem) => {
    setListingToEdit(listing);
    setShowCreateListing(true);
  };

  const handleDeleteListing = (listingId: string) => {
    setListings((prev) => prev.filter((item) => item.id !== listingId));
    if (selectedListing?.id === listingId) {
      setSelectedListing(null);
    }
    alert('İlanınız başarıyla kaldırıldı.');
  };

  // Create or Update listing
  const handleCreateListingSubmit = (listingItem: ListingItem) => {
    if (!currentUser) {
      handleOpenAuth('login');
      return;
    }

    if (listingToEdit) {
      setListings((prev) =>
        prev.map((item) => (item.id === listingItem.id ? listingItem : item))
      );
      setListingToEdit(null);
      setShowCreateListing(false);
      alert('İlanınız başarıyla güncellendi.');
    } else {
      setListings([listingItem, ...listings]);
      setShowCreateListing(false);
      alert('Tebrikler! İlanınız başarıyla yayına alındı.');
    }
  };

  // Add new trade offer
  const handleSubmitTradeOffer = (offer: TradeOffer) => {
    if (!currentUser) {
      handleOpenAuth('login');
      return;
    }
    setTradeOffers([offer, ...tradeOffers]);
    setTradeTargetListing(null);
    alert('Takas teklifiniz satıcıya başarıyla iletildi!');
  };

  // Place Bid on Auction
  const handlePlaceBid = (listingId: string, amount: number) => {
    if (!currentUser) {
      handleOpenAuth('login');
      return;
    }
    setListings((prev) =>
      prev.map((item) => {
        if (item.id === listingId && item.auctionData) {
          const newBidHistory = [
            { id: `b-${Date.now()}`, bidderName: `Siz (${currentUser.name})`, amount, timestamp: 'Şimdi' },
            ...item.auctionData.bidsHistory,
          ];
          return {
            ...item,
            price: amount,
            auctionData: {
              ...item.auctionData,
              currentBid: amount,
              bidsCount: item.auctionData.bidsCount + 1,
              bidsHistory: newBidHistory,
            },
          };
        }
        return item;
      })
    );
    alert(`Tebrikler! ₺${amount.toLocaleString('tr-TR')} teklifiniz kaydedildi.`);
  };

  // Buy with Escrow
  const handleBuyWithEscrow = (item: ListingItem) => {
    if (!currentUser) {
      handleOpenAuth('login');
      return;
    }
    alert(
      `Siparişiniz Alındı! ₺${item.price.toLocaleString('tr-TR')} tutarındaki ödeme GoDiecast Güvenli Havuzuna aktarıldı. Satıcı kargoladığında SMS bilgilendirmesi alacaksınız.`
    );
    setSelectedListing(null);
  };

  // Content Renderer
  const renderTabContent = () => {
    switch (activeTab) {
      case 'explore':
        return (
          <div className="space-y-6">
            {/* Search & Filter Bar */}
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Hot Wheels model, şehir (örn: İstanbul) veya STH ara..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-10 pr-4 py-2.5 text-xs text-slate-100 focus:outline-none focus:border-red-500 shadow-inner"
                />
              </div>

              <button
                onClick={() => setShowFilterDrawer(true)}
                className={`bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 p-2.5 rounded-2xl transition flex items-center gap-1.5 cursor-pointer ${
                  selectedCity !== 'Hepsi' ? 'border-red-500 text-red-400' : ''
                }`}
                title="Filtrele"
              >
                <SlidersHorizontal className="w-4 h-4 text-red-400" />
                <span className="text-xs font-bold hidden sm:inline">
                  {selectedCity !== 'Hepsi' ? selectedCity : 'Filtre'}
                </span>
              </button>
            </div>

            {/* Quick Filter Pills */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
              {[
                { label: 'Tümü', id: 'Hepsi' },
                { label: 'STH 🔥', id: 'STH' },
                { label: 'RLC 💎', id: 'RLC' },
                { label: 'Premium ⭐️', id: 'Premium' },
                { label: 'Açık Artırma ⏳', id: 'Açık Artırma' },
                { label: 'Takaslık 🔄', id: 'Takaslık' },
              ].map((pill) => (
                <button
                  key={pill.id}
                  onClick={() => setSelectedCategoryPill(pill.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    selectedCategoryPill === pill.id
                      ? 'bg-gradient-to-r from-red-600 to-orange-600 text-white shadow-md shadow-red-600/30'
                      : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-800'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            {/* Active City Filter Chip if selected */}
            {selectedCity !== 'Hepsi' && (
              <div className="flex items-center gap-2 bg-red-950/60 border border-red-500/40 p-2 rounded-xl text-xs text-red-300">
                <MapPin className="w-4 h-4 text-red-400" />
                <span>
                  Şehir Filtresi Aktif: <strong>{selectedCity}</strong>
                </span>
                <button
                  onClick={() => setSelectedCity('Hepsi')}
                  className="ml-auto text-[10px] bg-red-800/80 hover:bg-red-700 text-white font-bold px-2 py-0.5 rounded-lg"
                >
                  Kaldır
                </button>
              </div>
            )}

            {/* Hero / Banner Announcement */}
            {searchQuery === '' && selectedCategoryPill === 'Hepsi' && selectedCity === 'Hepsi' && (
              <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-slate-950 via-slate-900 to-red-950 border border-red-500/30 p-5 sm:p-6 shadow-xl flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="space-y-2 max-w-lg z-10">
                  <span className="bg-red-500/20 text-red-400 font-extrabold text-[10px] px-2.5 py-1 rounded-full border border-red-500/40 uppercase tracking-widest inline-flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-red-500" />
                    Koleksiyoner Pazar Yeri
                  </span>
                  <h2 className="font-extrabold text-xl sm:text-2xl text-white tracking-tight leading-tight">
                    Nadir Hot Wheels & Diecast Modelleri Güvenle Al, Sat ve Takas Et!
                  </h2>
                  <p className="text-xs text-slate-300">
                    Ödemeniz <strong>GoDiecast Güvenli Havuz</strong> koruması altındadır.
                  </p>
                </div>

                <div className="flex gap-2 z-10 w-full sm:w-auto">
                  {!currentUser ? (
                    <button
                      onClick={() => handleOpenAuth('register')}
                      className="flex-1 sm:flex-none bg-red-600 hover:bg-red-500 text-white font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Hemen Üye Ol</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setActiveTab('ai_eval')}
                      className="flex-1 sm:flex-none bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs px-4 py-2.5 rounded-xl shadow-md transition flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>AI Değerleme</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Listings Grid Header */}
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-base text-slate-100 flex items-center gap-2">
                <span>İlanlar</span>
                <span className="text-xs text-slate-400 font-normal">
                  ({filteredListings.length} model bulundu)
                </span>
              </h3>
            </div>

            {/* Listings Grid */}
            {listings.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-12 text-center text-slate-300 space-y-4 max-w-lg mx-auto shadow-2xl my-6">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-red-600 to-amber-500 p-0.5 mx-auto shadow-lg shadow-red-500/20">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                    <Car className="w-8 h-8 text-red-500 animate-bounce" />
                  </div>
                </div>
                <div className="space-y-1">
                  <h4 className="font-extrabold text-xl text-white">Henüz Yayınlanmış İlan Bulunmuyor</h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    GoDiecast topluluğunda ilan veren ilk koleksiyoner sen ol! Gerçek üyeler kayıt olduktan sonra kendi Diecast, Hot Wheels ve Mini GT ilanlarını saniyeler içinde ekleyebilir.
                  </p>
                </div>
                <div className="pt-2 flex flex-col sm:flex-row gap-2 justify-center">
                  {!currentUser ? (
                    <button
                      onClick={() => handleOpenAuth('register')}
                      className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-lg shadow-red-600/30 transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <UserCheck className="w-4 h-4" />
                      <span>Kayıt Ol ve İlk İlanı Ver</span>
                    </button>
                  ) : (
                    <button
                      onClick={() => setShowCreateListing(true)}
                      className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-lg shadow-red-600/30 transition flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <PlusCircle className="w-4 h-4" />
                      <span>+ İlk İlanı Hemen Ekle</span>
                    </button>
                  )}
                </div>
              </div>
            ) : filteredListings.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center text-slate-400 space-y-3">
                <Car className="w-12 h-12 text-slate-600 mx-auto" />
                <h4 className="font-bold text-slate-200">Aradığınız Kriterlerde İlan Bulunamadı</h4>
                <p className="text-xs max-w-sm mx-auto">
                  Arama teriminizi veya şehir filtrenizi değiştirerek tekrar deneyebilirsiniz.
                </p>
                <button
                  onClick={handleResetFilters}
                  className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold px-4 py-2 rounded-xl transition inline-block cursor-pointer"
                >
                  Filtreleri Sıfırla
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
                {filteredListings.map((listing) => (
                  <ListingCard
                    key={listing.id}
                    listing={listing}
                    onSelect={(item) => setSelectedListing(item)}
                    onLikeToggle={handleLikeToggle}
                    isLiked={likedListingIds.includes(listing.id)}
                    onOpenChat={(item) => handleOpenListingChat(item)}
                  />
                ))}
              </div>
            )}
          </div>
        );

      case 'trades':
        return (
          <AuctionsAndTradesView
            auctionListings={listings.filter((i) => i.listingType === 'auction')}
            tradeOffers={tradeOffers}
            onSelectListing={(item) => setSelectedListing(item)}
            onAcceptTradeOffer={(id) => {
              setTradeOffers(
                tradeOffers.map((o) => (o.id === id ? { ...o, status: 'accepted' } : o))
              );
              alert('Takas teklifini kabul ettiniz! Çift taraflı kargo kodları oluşturuldu.');
            }}
            onDeclineTradeOffer={(id) => {
              setTradeOffers(tradeOffers.filter((o) => o.id !== id));
            }}
            onPlaceBid={handlePlaceBid}
          />
        );

      case 'messages':
        return (
          <MessagesInboxView
            conversations={conversations}
            onSendMessage={handleSendMessage}
            onOpenListing={(item) => setSelectedListing(item)}
          />
        );

      case 'ai_eval':
        return <AiValuationTool />;

      case 'garage':
        return (
          <GarageView
            myGarageItems={myGarageItems}
            onAddGarageItem={(item) => setMyGarageItems([...myGarageItems, item])}
            onRemoveGarageItem={(id) => setMyGarageItems(myGarageItems.filter((i) => i.id !== id))}
            onListFromGarage={(item) => {
              if (!currentUser) handleOpenAuth('login');
              else {
                setListingToEdit(null);
                setShowCreateListing(true);
              }
            }}
            currentUser={currentUser}
            onOpenAuth={handleOpenAuth}
            onOpenEditProfile={() => setShowEditProfile(true)}
            userListings={userListings}
            onEditListing={handleEditListing}
            onDeleteListing={handleDeleteListing}
          />
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans antialiased selection:bg-red-500 selection:text-white pb-20">
      {/* Top Main Navigation Header */}
      <Header
        isMobileFrame={isMobileFrame}
        setIsMobileFrame={setIsMobileFrame}
        onOpenCreateListing={() => {
          if (!currentUser) handleOpenAuth('login');
          else {
            setListingToEdit(null);
            setShowCreateListing(true);
          }
        }}
        onOpenTrustSafety={() => setShowTrustSafety(true)}
        onOpenAiValuation={() => setActiveTab('ai_eval')}
        onOpenAuth={handleOpenAuth}
        onOpenDownload={() => setShowDownloadModal(true)}
        currentUser={currentUser}
        onLogout={handleLogout}
        notificationCount={notificationCount}
        totalGarageValue={totalGarageValue}
        onOpenEditProfile={() => setShowEditProfile(true)}
      />

      {/* Main Container Layer (With conditional Mobile Frame) */}
      <main className="py-4 px-2 sm:px-6 w-full max-w-7xl mx-auto">
        {isMobileFrame ? (
          /* Mobile App Phone Shell Frame */
          <div className="max-w-md mx-auto bg-slate-900 rounded-[40px] border-[8px] border-slate-800 shadow-2xl overflow-hidden relative min-h-[750px] mb-20 flex flex-col justify-between">
            {/* Phone Speaker Notch */}
            <div className="w-32 h-4 bg-slate-800 rounded-b-xl mx-auto flex items-center justify-center gap-2">
              <div className="w-10 h-1 bg-slate-900 rounded-full"></div>
            </div>

            {/* Mobile App Viewport Content */}
            <div className="p-4 flex-1 overflow-y-auto">
              {renderTabContent()}
            </div>

            {/* Mobile Home Bar Indicator */}
            <div className="w-32 h-1 bg-slate-700 rounded-full mx-auto my-2"></div>
          </div>
        ) : (
          /* Standard Full-width Responsive Layout */
          <div className="max-w-7xl mx-auto">{renderTabContent()}</div>
        )}
      </main>

      {/* Persistent Bottom Mobile Navigation Bar */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenCreateListing={() => {
          if (!currentUser) handleOpenAuth('login');
          else {
            setListingToEdit(null);
            setShowCreateListing(true);
          }
        }}
        pendingTradeOffersCount={tradeOffers.filter((t) => t.status === 'pending').length}
        unreadMessagesCount={unreadMessagesCount}
      />

      {/* Modals & Slide-overs */}
      {selectedListing && (
        <ListingDetailModal
          listing={selectedListing}
          onClose={() => setSelectedListing(null)}
          onOpenTradeProposal={(item) => {
            if (!currentUser) {
              handleOpenAuth('login');
              return;
            }
            setSelectedListing(null);
            setTradeTargetListing(item);
          }}
          onOpenChat={(item) => {
            setSelectedListing(null);
            handleOpenListingChat(item);
          }}
          onPlaceBid={handlePlaceBid}
          onBuyWithEscrow={handleBuyWithEscrow}
          isLiked={likedListingIds.includes(selectedListing.id)}
          onLikeToggle={handleLikeToggle}
          currentUser={currentUser}
          onEditListing={handleEditListing}
          onDeleteListing={handleDeleteListing}
        />
      )}

      {showCreateListing && (
        <CreateListingModal
          onClose={() => {
            setShowCreateListing(false);
            setListingToEdit(null);
          }}
          onSubmit={handleCreateListingSubmit}
          currentUser={currentUser}
          listingToEdit={listingToEdit}
        />
      )}

      {showEditProfile && (
        <EditProfileModal
          currentUser={currentUser}
          onClose={() => setShowEditProfile(false)}
          onSave={handleSaveProfile}
        />
      )}

      {tradeTargetListing && (
        <TradeProposalModal
          targetListing={tradeTargetListing}
          myGarageItems={myGarageItems}
          onClose={() => setTradeTargetListing(null)}
          onSubmitTradeOffer={handleSubmitTradeOffer}
        />
      )}

      {chatListing && (
        <ChatModal listing={chatListing} onClose={() => setChatListing(null)} />
      )}

      {showTrustSafety && (
        <TrustSafetyModal onClose={() => setShowTrustSafety(false)} />
      )}

      {showAuthModal && (
        <AuthModal
          initialMode={authMode}
          onClose={() => setShowAuthModal(false)}
          onLoginSuccess={handleLoginSuccess}
        />
      )}

      {showDownloadModal && (
        <DownloadModal onClose={() => setShowDownloadModal(false)} />
      )}

      <FilterDrawer
        isOpen={showFilterDrawer}
        onClose={() => setShowFilterDrawer(false)}
        selectedBrand={selectedBrand}
        setSelectedBrand={setSelectedBrand}
        selectedScale={selectedScale}
        setSelectedScale={setSelectedScale}
        selectedRarity={selectedRarity}
        setSelectedRarity={setSelectedRarity}
        selectedListingType={selectedListingType}
        setSelectedListingType={setSelectedListingType}
        selectedCondition={selectedCondition}
        setSelectedCondition={setSelectedCondition}
        selectedCity={selectedCity}
        setSelectedCity={setSelectedCity}
        maxPrice={maxPrice}
        setMaxPrice={setMaxPrice}
        onResetFilters={handleResetFilters}
      />
    </div>
  );
}
