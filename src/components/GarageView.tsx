import React, { useState } from 'react';
import { CollectionItem, ListingItem } from '../types';
import { UserProfile } from './AuthModal';
import {
  Car,
  TrendingUp,
  Plus,
  Trash2,
  DollarSign,
  ShieldCheck,
  Award,
  Sparkles,
  Heart,
  Share2,
  CheckCircle2,
  UserCheck,
  Lock,
  Edit3,
  Tag,
  Eye,
  MapPin
} from 'lucide-react';

interface GarageViewProps {
  myGarageItems: CollectionItem[];
  onAddGarageItem: (item: CollectionItem) => void;
  onRemoveGarageItem: (id: string) => void;
  onListFromGarage: (item: CollectionItem) => void;
  currentUser: UserProfile | null;
  onOpenAuth: (mode?: 'login' | 'register') => void;
  onOpenEditProfile: () => void;
  userListings: ListingItem[];
  onEditListing: (listing: ListingItem) => void;
  onDeleteListing: (listingId: string) => void;
}

export const GarageView: React.FC<GarageViewProps> = ({
  myGarageItems,
  onAddGarageItem,
  onRemoveGarageItem,
  onListFromGarage,
  currentUser,
  onOpenAuth,
  onOpenEditProfile,
  userListings,
  onEditListing,
  onDeleteListing,
}) => {
  const [activeTab, setActiveTab] = useState<'garage' | 'listings'>('garage');
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [series, setSeries] = useState('Mainline 2024');
  const [purchasePrice, setPurchasePrice] = useState(150);
  const [estimatedValue, setEstimatedValue] = useState(300);
  const [photo, setPhoto] = useState(
    'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=400&q=80'
  );

  const totalPurchase = myGarageItems.reduce((acc, curr) => acc + curr.purchasePrice, 0);
  const totalValue = myGarageItems.reduce((acc, curr) => acc + curr.estimatedCurrentValue, 0);
  const totalProfit = totalValue - totalPurchase;
  const profitPercentage = totalPurchase > 0 ? Math.round((totalProfit / totalPurchase) * 100) : 0;

  const handleAddNewCar = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;

    const newItem: CollectionItem = {
      id: `gar-${Date.now()}`,
      title,
      brand: 'Hot Wheels',
      series,
      rarity: 'Mainline',
      condition: 'MOC (Mint on Card)',
      purchasePrice: Number(purchasePrice),
      estimatedCurrentValue: Number(estimatedValue),
      photo,
      acquiredDate: 'Bugün',
    };

    onAddGarageItem(newItem);
    setShowAddModal(false);
    setTitle('');
  };

  if (!currentUser) {
    return (
      <div className="max-w-xl mx-auto my-8 bg-slate-900 border border-slate-800 rounded-3xl p-8 sm:p-10 text-center space-y-5 shadow-2xl">
        <div className="w-16 h-16 rounded-2xl bg-red-600/20 border border-red-500/30 flex items-center justify-center mx-auto text-red-500">
          <Lock className="w-8 h-8" />
        </div>
        <div className="space-y-2">
          <h2 className="font-extrabold text-2xl text-white">Kişisel Garajınız ve Portföyünüz</h2>
          <p className="text-xs text-slate-300 leading-relaxed max-w-md mx-auto">
            Koleksiyonunuzdaki araçları ekleyip toplam garaj değerinizi ve kar/zarar durumunuzu takip etmek için lütfen giriş yapın veya ücretsiz hesap oluşturun.
          </p>
        </div>
        <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => onOpenAuth('login')}
            className="bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs px-5 py-3 rounded-xl transition cursor-pointer"
          >
            Giriş Yap
          </button>
          <button
            onClick={() => onOpenAuth('register')}
            className="bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-extrabold text-xs px-5 py-3 rounded-xl shadow-lg shadow-red-600/30 transition flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <UserCheck className="w-4 h-4" />
            <span>Ücretsiz Kayıt Ol</span>
          </button>
        </div>
      </div>
    );
  }

  const userAvatar = currentUser.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200';
  const userName = currentUser.name || 'Koleksiyoner';
  const userHandle = currentUser.username || '@diecast_uye';
  const userCity = currentUser.city || 'İstanbul';

  return (
    <div className="max-w-5xl mx-auto space-y-6 pb-20">
      {/* Profile Header & Stats */}
      <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 sm:p-7 shadow-xl space-y-6 relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 z-10 relative">
          <div className="flex items-center gap-4">
            <img
              src={userAvatar}
              alt={userName}
              referrerPolicy="no-referrer"
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover border-2 border-red-500 shadow-lg shadow-red-500/20"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="font-extrabold text-xl sm:text-2xl text-slate-100">
                  {userName}
                </h2>
                <CheckCircle2 className="w-5 h-5 text-sky-400 fill-sky-400/20" />
              </div>
              <span className="text-xs text-slate-400 font-mono">{userHandle} • {userCity}</span>

              {/* Badges */}
              <div className="flex flex-wrap gap-1.5 mt-2">
                <span className="bg-slate-800 text-emerald-400 border border-emerald-500/30 text-[10px] font-bold px-2 py-0.5 rounded-md">
                  Güvenilir Satıcı
                </span>
                <span className="bg-slate-800 text-amber-400 border border-amber-500/30 text-[10px] font-bold px-2 py-0.5 rounded-md">
                  Skor: %{currentUser.trustScore || 100}
                </span>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onOpenEditProfile}
              className="flex-1 sm:flex-initial bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs px-3.5 py-2.5 rounded-xl border border-slate-700 transition flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-amber-400" />
              <span>Profili Düzenle</span>
            </button>

            <button
              onClick={() => setShowAddModal(true)}
              className="flex-1 sm:flex-initial bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-lg shadow-red-600/25 transition flex items-center justify-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Garaja Araç Ekle</span>
            </button>
          </div>
        </div>

        {/* Portfolio Valuation Cards Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
              Garaj Toplam Değeri
            </span>
            <div className="text-lg sm:text-2xl font-black text-amber-400 font-mono mt-1">
              ₺{totalValue.toLocaleString('tr-TR')}
            </div>
            <span className="text-[10px] text-slate-500">{myGarageItems.length} Model Kayıtlı</span>
          </div>

          <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
              Alış Maliyeti
            </span>
            <div className="text-lg sm:text-2xl font-black text-slate-200 font-mono mt-1">
              ₺{totalPurchase.toLocaleString('tr-TR')}
            </div>
            <span className="text-[10px] text-slate-500">Koleksiyon Yatırımı</span>
          </div>

          <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
              Tahmini Kar / Artış
            </span>
            <div className="text-lg sm:text-2xl font-black text-emerald-400 font-mono mt-1 flex items-center gap-1">
              <TrendingUp className="w-4 h-4 text-emerald-400" />
              +₺{totalProfit.toLocaleString('tr-TR')}
            </div>
            <span className="text-[10px] text-emerald-400 font-bold">
              +{profitPercentage}% Değer Kazanımı
            </span>
          </div>

          <div className="bg-slate-950/80 p-3.5 rounded-2xl border border-slate-800/80">
            <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block">
              Yayındaki İlanlar
            </span>
            <div className="text-lg sm:text-2xl font-black text-sky-400 font-mono mt-1">
              {userListings.length}
            </div>
            <span className="text-[10px] text-sky-400 font-semibold">Aktif Satışta / Takasta</span>
          </div>
        </div>
      </div>

      {/* Tabs Navigation */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
        <button
          onClick={() => setActiveTab('garage')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-extrabold text-xs transition cursor-pointer ${
            activeTab === 'garage'
              ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Car className="w-4 h-4" />
          <span>Sanal Garajımdaki Modeller ({myGarageItems.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('listings')}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-extrabold text-xs transition cursor-pointer ${
            activeTab === 'listings'
              ? 'bg-red-600 text-white shadow-lg shadow-red-600/30'
              : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>Yayınladığım İlanlar ({userListings.length})</span>
        </button>
      </div>

      {/* Tab 1: Collection Grid */}
      {activeTab === 'garage' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {myGarageItems.map((item) => (
              <div
                key={item.id}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-3.5 flex flex-col justify-between gap-3 shadow-lg hover:border-slate-700 transition"
              >
                <div className="flex gap-3">
                  <img
                    src={item.photo}
                    alt={item.title}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-xl object-cover border border-slate-800 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1">
                    <span className="text-[10px] text-amber-400 font-mono font-bold block">
                      {item.brand} • {item.series}
                    </span>
                    <h4 className="font-bold text-xs text-slate-100 line-clamp-2 leading-snug">
                      {item.title}
                    </h4>
                    <div className="text-[11px] font-mono">
                      <span className="text-slate-400">Değer: </span>
                      <span className="font-bold text-emerald-400">₺{item.estimatedCurrentValue}</span>
                      <span className="text-[10px] text-slate-500 ml-1">
                        (Alış: ₺{item.purchasePrice})
                      </span>
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    onClick={() => onListFromGarage(item)}
                    className="flex-1 bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-500 hover:to-orange-500 text-white font-bold text-xs py-1.5 rounded-lg transition shadow-md shadow-red-600/20 cursor-pointer"
                  >
                    GoDiecast'ta İlana Çıkar
                  </button>

                  <button
                    onClick={() => onRemoveGarageItem(item.id)}
                    className="p-1.5 text-slate-500 hover:text-red-400 rounded-lg hover:bg-slate-800 transition"
                    title="Garajdan Kaldır"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: User Published Listings */}
      {activeTab === 'listings' && (
        <div className="space-y-4">
          {userListings.length === 0 ? (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center text-slate-400 space-y-3">
              <Tag className="w-10 h-10 text-slate-600 mx-auto" />
              <h4 className="font-bold text-slate-200">Henüz Yayınlanmış İlanınız Yok</h4>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Sanal garajınızdaki diecast araçlarınızı tek tıkla ilana çıkarabilir veya üst menüden yeni ilan oluşturabilirsiniz.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {userListings.map((listing) => (
                <div
                  key={listing.id}
                  className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-lg hover:border-slate-700 transition flex flex-col justify-between"
                >
                  <div className="relative aspect-[4/3] bg-slate-950 overflow-hidden">
                    <img
                      src={listing.photos[0]}
                      alt={listing.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-2 left-2 bg-slate-950/80 backdrop-blur-md px-2 py-0.5 rounded text-[10px] font-bold text-red-400 border border-slate-800">
                      {listing.brand}
                    </div>
                    <div className="absolute top-2 right-2 bg-emerald-500/90 text-slate-950 font-black text-xs px-2.5 py-0.5 rounded-full shadow">
                      ₺{listing.price}
                    </div>
                  </div>

                  <div className="p-3.5 space-y-2 flex-1 flex flex-col justify-between">
                    <div className="space-y-1">
                      <h4 className="font-bold text-xs text-slate-100 line-clamp-2">
                        {listing.title}
                      </h4>
                      <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3 h-3 text-red-400" />
                          {listing.location}
                        </span>
                        <span>• {listing.condition}</span>
                      </div>
                    </div>

                    <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2">
                      <button
                        onClick={() => onEditListing(listing)}
                        className="flex-1 bg-slate-800 hover:bg-slate-700 text-amber-400 border border-amber-500/30 font-bold text-xs py-1.5 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>İlanı Düzenle</span>
                      </button>

                      <button
                        onClick={() => {
                          if (confirm('Bu ilanı silmek istediğinizden emin misiniz?')) {
                            onDeleteListing(listing.id);
                          }
                        }}
                        className="p-2 text-slate-400 hover:text-red-400 bg-slate-950/80 hover:bg-slate-800 border border-slate-800 rounded-xl transition cursor-pointer"
                        title="İlanı Sil"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Add New Garage Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl w-full max-w-md p-5 shadow-2xl text-slate-100 space-y-4">
            <h3 className="font-extrabold text-base text-slate-100">Garaja Yeni Diecast Ekle</h3>

            <form onSubmit={handleAddNewCar} className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Model Adı</label>
                <input
                  type="text"
                  required
                  placeholder="Örn: Hot Wheels Nissan Skyline R32 Godzilla"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-100 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-slate-300 font-bold mb-1">Alış Fiyatı (₺)</label>
                  <input
                    type="number"
                    value={purchasePrice}
                    onChange={(e) => setPurchasePrice(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-slate-100 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-slate-300 font-bold mb-1">Tahmini Değer (₺)</label>
                  <input
                    type="number"
                    value={estimatedValue}
                    onChange={(e) => setEstimatedValue(Number(e.target.value))}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2 text-emerald-400 font-bold focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-3 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold"
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold"
                >
                  Kaydet
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
