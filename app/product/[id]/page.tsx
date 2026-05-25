'use client';
import { useState } from 'react';
import CandleImage from '@/components/ui/CandleImage';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Star, ShoppingCart, Heart, ZoomIn, ChevronLeft, Minus, Plus, Package, Truck, Shield } from 'lucide-react';
import { products } from '@/data/products';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import ProductCard from '@/components/ui/ProductCard';

export default function ProductPage() {
  const params = useParams();
  const router = useRouter();
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();

  const product = products.find(p => p.id === params.id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen pt-28 flex items-center justify-center">
        <div className="text-center">
          <h1 className="font-serif text-3xl mb-4">Product Not Found</h1>
          <Link href="/shop" className="text-white/50 hover:text-white underline">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 1500);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push('/checkout');
  };

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-white/40 text-sm mb-8">
          <Link href="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-white transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-white">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative aspect-square rounded-2xl overflow-hidden glass border border-white/10 group mb-4">
              <div className="absolute inset-0 transition-transform duration-700 group-hover:scale-110">
                <CandleImage productId={product.id} alt={product.title} className="w-full h-full" />
              </div>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <ZoomIn className="w-8 h-8 text-white/70" />
              </div>
            </div>
            {product.images.length > 1 && (
              <div className="flex gap-3">
                {product.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedImage(i)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all duration-300 ${
                      selectedImage === i ? 'border-white' : 'border-white/10 hover:border-white/30'
                    }`}
                  >
                    <CandleImage productId={product.id} alt={`${product.title} ${i + 1}`} className="w-full h-full" />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col justify-center"
          >
            <span className="text-xs text-white/40 uppercase tracking-widest mb-2">{product.category}</span>
            <h1 className="font-serif text-4xl md:text-5xl font-bold mb-2">{product.title}</h1>
            <p className="text-white/50 text-lg italic mb-6">{product.slogan}</p>

            {/* Rating */}
            <div className="flex items-center gap-2 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-white text-white' : 'text-white/20'}`} />
              ))}
              <span className="text-white/50 text-sm">{product.rating} / 5.0</span>
            </div>

            <p className="text-white/60 leading-relaxed mb-8">{product.description}</p>

            <div className="flex items-center gap-4 mb-8">
              <span className="font-serif text-4xl font-bold">৳{product.price}</span>
              <span className={`text-sm px-3 py-1 rounded-full ${product.stock > 0 ? 'bg-white/10 text-white/60' : 'bg-red-900/30 text-red-400'}`}>
                {product.stock > 5 ? 'In Stock' : product.stock > 0 ? `Only ${product.stock} left` : 'Sold Out'}
              </span>
            </div>

            {/* Quantity */}
            <div className="flex items-center gap-4 mb-6">
              <span className="text-white/50 text-sm">Quantity</span>
              <div className="flex items-center glass border border-white/10 rounded-full">
                <button
                  onClick={() => setQuantity(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-l-full transition-colors"
                  aria-label="Decrease quantity"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold">{quantity}</span>
                <button
                  onClick={() => setQuantity(q => Math.min(product.stock, q + 1))}
                  className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-r-full transition-colors"
                  aria-label="Increase quantity"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleAddToCart}
                className={`flex-1 py-4 rounded-full text-sm font-semibold flex items-center justify-center gap-2 transition-all duration-300 ${
                  addedToCart ? 'bg-white text-black' : 'border border-white/20 hover:bg-white/10 hover:border-white/40'
                }`}
              >
                <ShoppingCart className="w-4 h-4" />
                {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
              </motion.button>
              <motion.button
                whileTap={{ scale: 0.97 }}
                onClick={handleBuyNow}
                className="flex-1 py-4 rounded-full text-sm font-semibold bg-white text-black hover:bg-white/90 transition-all duration-300"
              >
                Buy Now
              </motion.button>
              <button
                onClick={() => toggleWishlist(product)}
                className={`w-14 h-14 glass border rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 ${
                  wishlisted ? 'border-white/40 bg-white/10' : 'border-white/10 hover:border-white/30'
                }`}
                aria-label="Toggle wishlist"
              >
                <Heart className={`w-5 h-5 ${wishlisted ? 'fill-white text-white' : 'text-white/60'}`} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { icon: Truck, label: 'Free Shipping', sub: 'On orders over ৳500' },
                { icon: Shield, label: 'Secure Payment', sub: '100% protected' },
                { icon: Package, label: 'Luxury Packaging', sub: 'Gift-ready' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="glass border border-white/10 rounded-xl p-3 text-center">
                  <Icon className="w-5 h-5 text-white/40 mx-auto mb-1.5" />
                  <p className="text-xs font-medium">{label}</p>
                  <p className="text-white/30 text-xs">{sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <h2 className="font-serif text-3xl font-bold mb-8">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
