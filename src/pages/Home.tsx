import React, { useEffect, useState } from 'react';
import { adService, Ad } from '../services/adService';
import CarCard from '../components/CarCard';
import { Search, Filter, SlidersHorizontal } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const Home: React.FC = () => {
  const [ads, setAds] = useState<Ad[]>([]);
  const [filteredAds, setFilteredAds] = useState<Ad[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [filters, setFilters] = useState({
    brand: '',
    minPrice: '',
    maxPrice: '',
    year: '',
  });

  useEffect(() => {
    loadAds();
  }, []);

  useEffect(() => {
    const filtered = ads.filter(ad => {
      const matchSearch = ad.title.toLowerCase().includes(search.toLowerCase()) || 
                          ad.brand.toLowerCase().includes(search.toLowerCase()) ||
                          ad.model.toLowerCase().includes(search.toLowerCase());
      const matchBrand = !filters.brand || ad.brand === filters.brand;
      const matchMinPrice = !filters.minPrice || ad.price >= Number(filters.minPrice);
      const matchMaxPrice = !filters.maxPrice || ad.price <= Number(filters.maxPrice);
      const matchYear = !filters.year || ad.year === Number(filters.year);
      
      return matchSearch && matchBrand && matchMinPrice && matchMaxPrice && matchYear;
    });
    setFilteredAds(filtered);
  }, [search, filters, ads]);

  const loadAds = async () => {
    setLoading(true);
    const data = await adService.getAds();
    setAds(data);
    setFilteredAds(data);
    setLoading(false);
  };

  const brands = Array.from(new Set(ads.map(ad => ad.brand))).sort();

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="text-2xl font-light tracking-tight text-text-primary">Inventaire Haute Performance</h1>
          <div className="mt-1 text-[10px] font-bold tracking-[2px] text-text-secondary uppercase">
            {ads.length} Annonces Disponibles — Mis à jour en temps réel
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-4">
        {/* Filters Sidebar */}
        <aside className="space-y-6 rounded-sm border border-border bg-bg-card p-6 shadow-sm">
          <div className="flex items-center gap-2 text-[10px] font-bold tracking-[2px] text-brand uppercase">
            <SlidersHorizontal className="h-4 w-4" />
            Selection Multicritères
          </div>

          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Recherche Directe</label>
              <div className="relative">
                <Search className="absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-text-secondary" />
                <input
                  type="text"
                  placeholder="MARQUE, MODÈLE..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-sm border border-border bg-bg-main py-2 pr-4 pl-10 text-[10px] tracking-widest text-text-primary placeholder:text-text-secondary/50 focus:border-brand focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Manufacturier</label>
              <select
                value={filters.brand}
                onChange={(e) => setFilters(prev => ({ ...prev, brand: e.target.value }))}
                className="w-full rounded-sm border border-border bg-bg-main px-3 py-2 text-[10px] tracking-widest text-text-primary focus:border-brand focus:outline-none"
              >
                <option value="">TOUTES LES MARQUES</option>
                {brands.map(b => (
                  <option key={b} value={b}>{b.toUpperCase()}</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="mb-2 block text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Budget Min</label>
                <input
                  type="number"
                  placeholder="0 €"
                  value={filters.minPrice}
                  onChange={(e) => setFilters(prev => ({ ...prev, minPrice: e.target.value }))}
                  className="w-full rounded-sm border border-border bg-bg-main px-3 py-2 text-[10px] tracking-widest text-text-primary focus:border-brand focus:outline-none"
                />
              </div>
              <div>
                <label className="mb-2 block text-[10px] font-bold tracking-[1.5px] text-text-secondary uppercase">Budget Max</label>
                <input
                  type="number"
                  placeholder="∞"
                  value={filters.maxPrice}
                  onChange={(e) => setFilters(prev => ({ ...prev, maxPrice: e.target.value }))}
                  className="w-full rounded-sm border border-border bg-bg-main px-3 py-2 text-[10px] tracking-widest text-text-primary focus:border-brand focus:outline-none"
                />
              </div>
            </div>

            <button
              onClick={() => {
                setSearch('');
                setFilters({ brand: '', minPrice: '', maxPrice: '', year: '' });
              }}
              className="w-full border border-border py-3 text-[10px] font-bold tracking-[2px] text-text-secondary uppercase transition-all hover:border-brand hover:text-text-primary"
            >
              Reset Filters
            </button>
          </div>
        </aside>

        {/* Ads Grid */}
        <div className="lg:col-span-3">
          {loading ? (
            <div className="flex h-64 items-center justify-center">
              <div className="h-6 w-6 animate-spin rounded-sm border-2 border-brand border-t-transparent"></div>
            </div>
          ) : filteredAds.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
              <AnimatePresence>
                {filteredAds.map(ad => (
                  <CarCard key={ad.id} ad={ad} />
                ))}
              </AnimatePresence>
            </div>
          ) : (
            <div className="flex h-64 flex-col items-center justify-center rounded-sm border border-border bg-bg-card/50 text-text-secondary">
              <Search className="mb-4 h-8 w-8 opacity-20" />
              <p className="text-[10px] font-bold tracking-[2px] uppercase">Aucun résultat trouvé dans l'inventaire actuel</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Home;
