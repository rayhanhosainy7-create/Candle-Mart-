'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';
import CandleImage from '@/components/ui/CandleImage';

const floatingCards = [
  {
    productId: '1',
    title: 'Midnight Jasmine',
    price: '৳350',
    style: 'top-1/4 -left-8 md:left-8 rotate-[-8deg]',
    delay: 0,
  },
  {
    productId: '2',
    title: 'Velvet Oud',
    price: '৳450',
    style: 'bottom-1/4 -right-8 md:right-8 rotate-[8deg]',
    delay: 0.3,
  },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d0020] via-[#0a0a0a] to-[#00101a]" />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
      </div>

      {/* Radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-white/5 rounded-full blur-3xl pointer-events-none" />

      {/* Floating Cards */}
      {floatingCards.map((card, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: card.delay + 1, duration: 0.8 }}
          className={`absolute hidden lg:block ${card.style} z-10`}
        >
          <motion.div
            animate={{ y: [0, -16, 0] }}
            transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: i * 0.5 }}
            className="glass border border-white/15 rounded-2xl p-3 w-44 shadow-2xl"
          >
            <div className="relative w-full aspect-square rounded-xl overflow-hidden mb-2">
              <CandleImage productId={card.productId} alt={card.title} />
            </div>
            <p className="font-serif text-sm font-semibold">{card.title}</p>
            <p className="text-white/50 text-xs">{card.price}</p>
          </motion.div>
        </motion.div>
      ))}

      {/* Center Content */}
      <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass border border-white/10 rounded-full px-5 py-2 text-xs text-white/60 tracking-widest uppercase mb-8"
        >
          <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
          Luxury Candle Brand
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-serif text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight mb-6 leading-none"
        >
          Candle Mart
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-white/50 text-lg md:text-2xl font-light tracking-[0.2em] uppercase mb-4"
        >
          Where Luxury Meets Light
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-white/35 text-sm md:text-base max-w-xl mx-auto mb-10 leading-relaxed"
        >
          Hand-poured from the world's finest ingredients. Each candle is a masterpiece crafted to transform your space into a sanctuary of luxury.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link
            href="/shop"
            className="luxury-button luxury-button-primary font-semibold text-sm tracking-wider"
          >
            Shop Now
          </Link>
          <Link
            href="/shop"
            className="luxury-button luxury-button-outline text-sm tracking-wider"
          >
            Explore Collection
          </Link>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="flex justify-center gap-10 mt-16 pt-10 border-t border-white/10"
        >
          {[
            { number: '20+', label: 'Unique Scents' },
            { number: '10K+', label: 'Happy Customers' },
            { number: '5★', label: 'Average Rating' },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="font-serif text-2xl md:text-3xl font-bold">{stat.number}</div>
              <div className="text-white/40 text-xs mt-1 tracking-wider uppercase">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
