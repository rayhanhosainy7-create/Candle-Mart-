'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, Package, ShoppingBag, Home } from 'lucide-react';

export default function ThankYouPage() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4 pt-20 relative overflow-hidden">
      <div className="text-center max-w-xl mx-auto relative z-10">
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15, delay: 0.2 }}
          className="w-28 h-28 mx-auto mb-8 relative"
        >
          <div className="absolute inset-0 bg-white/5 rounded-full animate-ping" />
          <div className="relative w-full h-full glass border border-white/20 rounded-full flex items-center justify-center">
            <CheckCircle className="w-14 h-14 text-white" />
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-3">Order Confirmed</p>
          <h1 className="font-serif text-5xl md:text-6xl font-bold mb-4">Thank You!</h1>
          <p className="text-white/50 text-lg mb-3">Your order has been placed successfully.</p>
          <p className="text-white/35 text-sm leading-relaxed mb-8 max-w-md mx-auto">
            We&apos;re carefully preparing your Candle Mart candles. A confirmation email will arrive shortly.
          </p>

          <div className="glass border border-white/10 rounded-2xl p-5 mb-8 inline-block">
            <div className="flex items-center gap-3">
              <Package className="w-5 h-5 text-white/40" />
              <div className="text-left">
                <p className="text-white/40 text-xs uppercase tracking-wider">Order Number</p>
                <p className="font-mono font-bold text-lg">MRW-{Math.floor(Math.random() * 900000 + 100000)}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-white/90 transition-all duration-300 hover:scale-105"
            >
              <ShoppingBag className="w-4 h-4" /> Continue Shopping
            </Link>
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 border border-white/20 px-8 py-4 rounded-full font-medium hover:bg-white/5 hover:border-white/40 transition-all duration-300"
            >
              <Home className="w-4 h-4" /> Back to Home
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
