'use client';
import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { products } from '@/data/products';
import ProductCard from '@/components/ui/ProductCard';
import { useSearchParams } from 'next/navigation';
import { Suspense } from 'react';

const CATEGORIES = ['All', 'Scented', 'Luxury', 'Aromatherapy', 'Decorative', 'Premium Gift'];
const SORT_OPTIONS = ['Default', 'Price: Low to High', 'Price: High to Low', 'Rating'];

function ShopContent() {
  const searchParams = useSearchParams();
  const initialSearch = searchParams.get('search') || '';
  const initialCategory = searchParams.get('category') || 'All';

  const [search, setSearch] = useState(initialSearch);
  const [category, setCategory] = useState(initialCategory);
  const [sort, setSort] = useState('Default');
  const [showFilters, setShowFilters] = useState(false);

  const filtered = useMemo(() => {
    let result = [...products];
    if (search) result = result.filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.description.toLowerCase().includes(search.toLowerCase()));
    if (category !== 'All') result = result.filter(p => p.category === category);
    if (sort === 'Price: Low to High') result.sort((a, b) => a.price - b.price);
    else if (sort === 'Price: High to Low') result.sort((a, b) => b.price - a.price);
    else if (sort === 'Rating') result.sort((a, b) => b.rating - a.rating);
    return result;
  }, [search, category, sort]);

  return (
    <div className="min-h-screen pt-28 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-3">Our Collection</p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Shop All Candles</h1>
          <p className="text-white/40 text-sm">{filtered.length} products</p>
        </motion.div>

        {/* Search + Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="flex-1 flex items-center glass border border-white/10 rounded-full px-5 py-3 gap-3 focus-within:border-white/30 transition-colors">
            <Search className="w-4 h-4 text-white/30 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search candles..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="bg-transparent outline-none text-sm placeholder-white/30 flex-1"
            />
            {search && (
              <button onClick={() => setSearch('')}><X className="w-4 h-4 text-white/30 hover:text-white" /></button>
            )}
          </div>
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            className="glass border border-white/10 rounded-full px-5 py-3 text-sm bg-transparent outline-none text-white/70 hover:border-white/30 transition-colors cursor-pointer"
          >
            {SORT_OPTIONS.map(opt => <option key={opt} value={opt} className="bg-[#0A0A0A]">{opt}</option>)}
          </select>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="sm:hidden glass border border-white/10 rounded-full px-5 py-3 text-sm flex items-center gap-2"
          >
            <SlidersHorizontal className="w-4 h-4" /> Filters
          </button>
        </div>

        {/* Category Filters */}
        <div className={`flex flex-wrap gap-2 mb-10 ${showFilters ? 'block' : 'hidden sm:flex'}`}>
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm transition-all duration-300 ${
                category === cat
                  ? 'bg-white text-black font-medium'
                  : 'glass border border-white/10 text-white/60 hover:border-white/30 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Products Grid */}
        {filtered.length === 0 ? (
          <div className="text-center py-24 text-white/30">
            <Search className="w-12 h-12 mx-auto mb-4 opacity-30" />
            <p className="text-xl font-serif">No products found</p>
            <p className="text-sm mt-2">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-28 flex items-center justify-center text-white/40">Loading...</div>}>
      <ShopContent />
    </Suspense>
  );
}
