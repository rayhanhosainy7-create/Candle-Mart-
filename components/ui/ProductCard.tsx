'use client';
import { useState } from 'react';
import Link from 'next/link';
import CandleImage from '@/components/ui/CandleImage';
import { motion } from 'framer-motion';
import { Heart, ShoppingCart, Star, Eye } from 'lucide-react';
import { Product } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [added, setAdded] = useState(false);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  const wishlisted = isWishlisted(product.id);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -8 }}
      className="group relative glass border border-white/10 rounded-2xl overflow-hidden hover:border-white/25 transition-all duration-500"
    >
      {/* Image */}
      <Link href={`/product/${product.id}`} className="block relative aspect-square overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
          <CandleImage productId={product.id} alt={product.title} className="w-full h-full" />
        </div>
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <span className="flex items-center gap-2 text-white text-sm font-medium glass px-4 py-2 rounded-full border border-white/20">
            <Eye className="w-4 h-4" /> Quick View
          </span>
        </div>
        {/* Stock badge */}
        {product.stock <= 5 && (
          <span className="absolute top-3 left-3 text-xs px-2 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full">
            Only {product.stock} left
          </span>
        )}
      </Link>

      {/* Wishlist */}
      <button
        onClick={() => toggleWishlist(product)}
        className={`absolute top-3 right-3 w-9 h-9 glass border border-white/10 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${
          wishlisted ? 'bg-white/20 border-white/30' : 'hover:bg-white/10'
        }`}
        aria-label="Toggle wishlist"
      >
        <Heart className={`w-4 h-4 transition-colors ${wishlisted ? 'fill-white text-white' : 'text-white/60'}`} />
      </button>

      {/* Content */}
      <div className="p-4">
        <span className="text-xs text-white/40 uppercase tracking-widest">{product.category}</span>
        <Link href={`/product/${product.id}`}>
          <h3 className="font-serif text-lg font-semibold mt-1 mb-1 hover:text-white/80 transition-colors">{product.title}</h3>
        </Link>
        <p className="text-white/40 text-xs mb-3 line-clamp-1">{product.slogan}</p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${i < Math.floor(product.rating) ? 'fill-white text-white' : 'text-white/20'}`}
            />
          ))}
          <span className="text-white/40 text-xs ml-1">({product.rating})</span>
        </div>

        <div className="flex items-center justify-between mb-3">
          <span className="font-serif text-xl font-bold">৳{product.price}</span>
          <span className={`text-xs px-2 py-0.5 rounded-full ${product.stock > 0 ? 'bg-white/10 text-white/60' : 'bg-red-900/30 text-red-400'}`}>
            {product.stock > 0 ? 'In Stock' : 'Sold Out'}
          </span>
        </div>

        {/* Buttons */}
        <div className="flex gap-2">
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              added
                ? 'bg-white text-black'
                : 'border border-white/20 hover:bg-white/10 hover:border-white/40'
            }`}
          >
            <ShoppingCart className="w-4 h-4" />
            {added ? 'Added!' : 'Add to Cart'}
          </motion.button>
          <Link
            href={`/product/${product.id}`}
            className="flex-1 text-center py-2.5 rounded-full text-sm font-medium bg-white text-black hover:bg-white/90 transition-all duration-300"
          >
            Buy Now
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
