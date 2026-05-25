'use client';
import { useRef } from 'react';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { products } from '@/data/products';
import ProductCard from '@/components/ui/ProductCard';

export default function NewArrivals() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const newArrivals = products.slice(15, 20);

  const scroll = (dir: 'left' | 'right') => {
    if (sliderRef.current) {
      sliderRef.current.scrollBy({ left: dir === 'right' ? 320 : -320, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex items-end justify-between mb-10"
        >
          <div>
            <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-3">Fresh Arrivals</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold">New Arrivals</h2>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => scroll('left')}
              className="w-10 h-10 glass border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-white/30 transition-all duration-300"
              aria-label="Scroll left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => scroll('right')}
              className="w-10 h-10 glass border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-white/30 transition-all duration-300"
              aria-label="Scroll right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </div>

      <div
        ref={sliderRef}
        className="flex gap-6 overflow-x-auto scrollbar-hide px-4 md:px-[max(1rem,calc((100vw-80rem)/2))]"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {newArrivals.map(product => (
          <div key={product.id} className="flex-shrink-0 w-72">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
