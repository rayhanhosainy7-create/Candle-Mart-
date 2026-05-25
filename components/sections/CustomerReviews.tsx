'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const reviews = [
  {
    id: 1,
    name: 'Sophia Laurent',
    role: 'Interior Designer',
    text: 'Candle Mart candles have completely transformed how I think about ambiance. The Velvet Oud is indescribable — it fills my studio with warmth and elegance every single day.',
    rating: 5,
    avatar: 'SL',
  },
  {
    id: 2,
    name: 'James Whitmore',
    role: 'Hotel Director, The Grand',
    text: 'We feature Candle Mart exclusively in our penthouse suites. Our guests consistently mention the incredible scents. Truly a 5-star experience.',
    rating: 5,
    avatar: 'JW',
  },
  {
    id: 3,
    name: 'Aria Nakamura',
    role: 'Lifestyle Blogger',
    text: 'I have tried every luxury candle brand on the market. Nothing compares to Candle Mart. The packaging, the scent throw, the burn time — everything is simply perfect.',
    rating: 5,
    avatar: 'AN',
  },
  {
    id: 4,
    name: 'Marcus Reid',
    role: 'Chef & Restaurateur',
    text: 'The Eucalyptus Zen candle has become part of my morning ritual. It centers me before a long service. Absolutely divine.',
    rating: 5,
    avatar: 'MR',
  },
];

export default function CustomerReviews() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(i => (i - 1 + reviews.length) % reviews.length);
  const next = () => setCurrent(i => (i + 1) % reviews.length);

  return (
    <section className="py-24 px-4 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-3">What People Say</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold">Customer Reviews</h2>
          <div className="w-16 h-px bg-white/20 mx-auto mt-4" />
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.4 }}
              className="glass border border-white/10 rounded-3xl p-8 md:p-12 text-center relative"
            >
              <Quote className="w-10 h-10 text-white/10 mx-auto mb-6" />
              <p className="text-white/70 text-lg md:text-xl leading-relaxed mb-8 italic font-light">
                &ldquo;{reviews[current].text}&rdquo;
              </p>
              <div className="flex justify-center gap-1 mb-4">
                {[...Array(reviews[current].rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-white text-white" />
                ))}
              </div>
              <div className="flex items-center justify-center gap-3">
                <div className="w-10 h-10 glass border border-white/20 rounded-full flex items-center justify-center text-sm font-semibold">
                  {reviews[current].avatar}
                </div>
                <div className="text-left">
                  <p className="font-semibold text-sm">{reviews[current].name}</p>
                  <p className="text-white/40 text-xs">{reviews[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 glass border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 transition-all duration-300"
              aria-label="Previous review"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex gap-2">
              {reviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`rounded-full transition-all duration-300 ${i === current ? 'w-6 h-2 bg-white' : 'w-2 h-2 bg-white/20 hover:bg-white/40'}`}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              className="w-10 h-10 glass border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 transition-all duration-300"
              aria-label="Next review"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
