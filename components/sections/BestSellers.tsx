'use client';
import { motion } from 'framer-motion';
import CandleImage from '@/components/ui/CandleImage';
import Link from 'next/link';
import { Star, TrendingUp } from 'lucide-react';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';

export default function BestSellers() {
  const bestSellers = products.filter(p => p.rating >= 4.9).slice(0, 4);
  const { addToCart } = useCart();

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 glass border border-white/10 rounded-full px-4 py-1.5 text-xs text-white/50 tracking-widest uppercase mb-4">
          <TrendingUp className="w-3.5 h-3.5" />
          Top Rated
        </div>
        <h2 className="font-serif text-4xl md:text-5xl font-bold">Best Sellers</h2>
        <div className="w-16 h-px bg-white/20 mx-auto mt-4" />
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {bestSellers.map((product, i) => (
          <motion.div
            key={product.id}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            whileHover={{ scale: 1.02 }}
            className="group glass border border-white/10 rounded-2xl overflow-hidden hover:border-white/25 transition-all duration-500 flex"
          >
            <div className="relative w-40 h-40 flex-shrink-0 overflow-hidden rounded-l-2xl">
              <CandleImage productId={product.id} alt={product.title} />
            </div>
            <div className="p-5 flex flex-col justify-between flex-1">
              <div>
                <span className="text-xs text-white/40 uppercase tracking-widest">{product.category}</span>
                <h3 className="font-serif text-xl font-semibold mt-1">{product.title}</h3>
                <p className="text-white/40 text-xs mt-1">{product.slogan}</p>
                <div className="flex items-center gap-1 mt-2">
                  {[...Array(5)].map((_, j) => (
                    <Star key={j} className={`w-3 h-3 ${j < Math.floor(product.rating) ? 'fill-white text-white' : 'text-white/20'}`} />
                  ))}
                  <span className="text-white/40 text-xs ml-1">{product.rating}</span>
                </div>
              </div>
              <div className="flex items-center justify-between mt-3">
                <span className="font-serif text-2xl font-bold">৳{product.price}</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => addToCart(product)}
                    className="text-xs px-3 py-2 border border-white/20 rounded-full hover:bg-white/10 transition-all duration-300"
                  >
                    Add to Cart
                  </button>
                  <Link
                    href={`/product/${product.id}`}
                    className="text-xs px-4 py-2 bg-white text-black rounded-full hover:bg-white/90 transition-all duration-300 font-medium"
                  >
                    Buy
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
