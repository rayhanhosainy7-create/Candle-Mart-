'use client';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Trash2 } from 'lucide-react';
import Link from 'next/link';
import CandleImage from '@/components/ui/CandleImage';
import { useWishlist } from '@/context/WishlistContext';
import { useCart } from '@/context/CartContext';

export default function WishlistPage() {
  const { wishlist, toggleWishlist } = useWishlist();
  const { addToCart } = useCart();

  return (
    <main className="min-h-screen pt-32 pb-24 px-4 max-w-7xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-14"
      >
        <div className="inline-flex items-center gap-2 glass border border-white/10 rounded-full px-4 py-1.5 text-xs text-white/50 tracking-widest uppercase mb-4">
          <Heart className="w-3.5 h-3.5" />
          Your Collection
        </div>
        <h1 className="font-serif text-4xl md:text-5xl font-bold">Favorites</h1>
        <div className="w-16 h-px bg-white/20 mx-auto mt-4" />
      </motion.div>

      {wishlist.length === 0 ? (
        /* Empty state */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex flex-col items-center justify-center py-32 gap-6 text-center"
        >
          <Heart className="w-16 h-16 text-white/10" />
          <p className="text-white/40 text-lg">Your favorites list is empty.</p>
          <Link
            href="/shop"
            className="px-8 py-3 bg-white text-black rounded-full text-sm font-medium hover:bg-white/90 transition-all duration-300"
          >
            Browse the Shop
          </Link>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ delay: i * 0.06 }}
              className="group glass border border-white/10 rounded-2xl overflow-hidden hover:border-white/25 transition-all duration-500"
            >
              {/* Image */}
              <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden">
                <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                  <CandleImage productId={product.id} alt={product.title} />
                </div>
              </Link>

              {/* Info */}
              <div className="p-4">
                <span className="text-xs text-white/40 uppercase tracking-widest">{product.category}</span>
                <Link href={`/product/${product.id}`}>
                  <h2 className="font-serif text-lg font-semibold mt-1 mb-1 hover:text-white/80 transition-colors">
                    {product.title}
                  </h2>
                </Link>
                <p className="text-white/40 text-xs mb-4 line-clamp-1">{product.slogan}</p>

                <div className="flex items-center justify-between mb-4">
                  <span className="font-serif text-xl font-bold">৳{product.price}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button
                    onClick={() => addToCart(product)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-medium border border-white/20 hover:bg-white/10 hover:border-white/40 transition-all duration-300"
                  >
                    <ShoppingCart className="w-4 h-4" />
                    Add to Cart
                  </button>
                  <button
                    onClick={() => toggleWishlist(product)}
                    className="w-10 h-10 flex items-center justify-center rounded-full border border-white/20 hover:bg-red-900/30 hover:border-red-400/40 transition-all duration-300"
                    aria-label="Remove from favorites"
                  >
                    <Trash2 className="w-4 h-4 text-white/60" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </main>
  );
}
