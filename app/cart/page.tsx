'use client';
import CandleImage from '@/components/ui/CandleImage';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, ShoppingCart } from 'lucide-react';
import { useCart } from '@/context/CartContext';

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, subtotal, clearCart } = useCart();
  const shipping = subtotal > 500 ? 0 : 60;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen pt-28 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-sm"
        >
          <ShoppingCart className="w-16 h-16 text-white/20 mx-auto mb-6" />
          <h1 className="font-serif text-3xl font-bold mb-3">Your Cart is Empty</h1>
          <p className="text-white/40 text-sm mb-8">Looks like you haven&apos;t added any candles yet.</p>
          <Link
            href="/shop"
            className="inline-flex items-center gap-2 bg-white text-black px-8 py-3.5 rounded-full font-semibold hover:bg-white/90 transition-all duration-300"
          >
            <ShoppingBag className="w-4 h-4" /> Start Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <Link href="/shop" className="inline-flex items-center gap-2 text-white/40 hover:text-white transition-colors text-sm mb-6">
            <ArrowLeft className="w-4 h-4" /> Continue Shopping
          </Link>
          <h1 className="font-serif text-5xl font-bold">Your Cart</h1>
          <p className="text-white/40 mt-2">{items.length} item{items.length !== 1 ? 's' : ''}</p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                exit={{ opacity: 0, x: -20 }}
                className="glass border border-white/10 rounded-2xl p-4 flex gap-4 hover:border-white/20 transition-colors"
              >
                <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                  <CandleImage productId={item.id} alt={item.title} className="w-full h-full" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="font-serif font-semibold truncate pr-2">{item.title}</h3>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="flex-shrink-0 w-8 h-8 flex items-center justify-center text-white/30 hover:text-white hover:bg-white/10 rounded-full transition-all duration-300"
                      aria-label={`Remove ${item.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <p className="text-white/40 text-xs mb-3">{item.category}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center glass border border-white/10 rounded-full">
                      <button
                        onClick={() => item.quantity === 1 ? removeFromCart(item.id) : updateQuantity(item.id, item.quantity - 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-l-full transition-colors"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-8 h-8 flex items-center justify-center hover:bg-white/10 rounded-r-full transition-colors"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                    <span className="font-serif font-bold text-lg">৳{item.price * item.quantity}</span>
                  </div>
                </div>
              </motion.div>
            ))}

            <button
              onClick={clearCart}
              className="text-white/30 text-xs hover:text-white/60 transition-colors mt-2 underline"
            >
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass border border-white/10 rounded-2xl p-6 h-fit sticky top-28"
          >
            <h2 className="font-serif text-2xl font-bold mb-6">Order Summary</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-white/50">Subtotal</span>
                <span>৳{subtotal}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-white/50">Shipping</span>
                <span>{shipping === 0 ? <span className="text-green-400">Free</span> : `৳${shipping}`}</span>
              </div>
              {shipping > 0 && (
                <p className="text-white/30 text-xs">Add ৳{500 - subtotal} more for free shipping</p>
              )}
              <div className="border-t border-white/10 pt-3 flex justify-between font-bold">
                <span>Total</span>
                <span className="font-serif text-2xl">৳{total}</span>
              </div>
            </div>
            <Link
              href="/checkout"
              className="w-full bg-white text-black py-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 hover:bg-white/90 transition-all duration-300 hover:scale-[1.02]"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/shop"
              className="w-full mt-3 border border-white/10 py-3.5 rounded-full font-medium text-sm flex items-center justify-center hover:bg-white/5 hover:border-white/30 transition-all duration-300"
            >
              Continue Shopping
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
