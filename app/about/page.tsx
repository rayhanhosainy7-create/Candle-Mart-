'use client';
import { motion } from 'framer-motion';
import CandleImage from '@/components/ui/CandleImage';
import { Flame, Heart, Leaf, Award } from 'lucide-react';

const values = [
  { icon: Flame, title: 'Artisan Craft', desc: 'Every candle is hand-poured in small batches by our master chandlers, ensuring unparalleled quality in every jar.' },
  { icon: Leaf, title: 'Sustainable Luxury', desc: 'We source only the finest natural waxes, essential oils, and eco-friendly materials — luxury that respects the earth.' },
  { icon: Heart, title: 'Crafted with Love', desc: 'Each Candle Mart candle carries the passion of artisans who believe that light should be beautiful, not just functional.' },
  { icon: Award, title: 'Uncompromising Quality', desc: 'From raw material to finished product, every step passes our rigorous quality standards. Excellence is non-negotiable.' },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-24 pb-20">
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden mb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0d0020] via-[#0a0a0a] to-[#00101a] opacity-80" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-black" />
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 text-center px-4"
        >
          <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">Our Story</p>
          <h1 className="font-serif text-6xl md:text-8xl font-bold mb-4">About Candle Mart</h1>
          <p className="text-white/50 text-lg max-w-xl mx-auto">Where luxury meets light, and craft meets passion.</p>
        </motion.div>
      </section>

      <div className="max-w-6xl mx-auto px-4">
        {/* Brand Story */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-24"
        >
          <div>
            <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4">The Beginning</p>
            <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 leading-tight">Born from a Passion for Beautiful Light</h2>
            <p className="text-white/60 leading-relaxed mb-4">
              Candle Mart was founded on a simple yet powerful belief: that the candles you burn should be as extraordinary as the life you live. What began as a small atelier experiment grew into one of the most sought-after luxury candle brands in the world.
            </p>
            <p className="text-white/50 leading-relaxed">
              Our founder, inspired by the ancient art of perfumery and the meditative quality of candlelight, spent years traveling the world — sourcing the rarest ingredients, studying traditional wax-work techniques, and collaborating with master perfumers.
            </p>
          </div>
          <div className="relative aspect-square rounded-3xl overflow-hidden">
            <CandleImage productId="5" alt="Candle Mart atelier craftsmanship" className="w-full h-full" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>
        </motion.div>

        {/* Mission */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24 glass border border-white/10 rounded-3xl p-10 md:p-16 relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-pink-500/5" />
          <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-4 relative z-10">Our Mission</p>
          <h2 className="font-serif text-4xl md:text-5xl font-bold mb-6 relative z-10">To Transform Every Room Into a Sanctuary</h2>
          <p className="text-white/60 text-lg leading-relaxed max-w-3xl mx-auto relative z-10">
            We believe that your home is your most sacred space. Candle Mart exists to help you fill it with beauty, intention, and the quiet luxury of extraordinary fragrance. Every candle we create is designed to do more than just smell good — it is designed to make you feel something.
          </p>
        </motion.div>

        {/* Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <div className="text-center mb-12">
            <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-3">What We Stand For</p>
            <h2 className="font-serif text-4xl font-bold">Our Philosophy</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v, i) => {
              const Icon = v.icon;
              return (
                <motion.div
                  key={v.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ y: -4 }}
                  className="glass border border-white/10 rounded-2xl p-7 hover:border-white/25 transition-all duration-500"
                >
                  <div className="w-12 h-12 glass border border-white/10 rounded-xl flex items-center justify-center mb-4">
                    <Icon className="w-6 h-6 text-white/70" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold mb-3">{v.title}</h3>
                  <p className="text-white/50 text-sm leading-relaxed">{v.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass border border-white/10 rounded-3xl p-10 md:p-14"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '2018', label: 'Founded' },
              { number: '20+', label: 'Unique Fragrances' },
              { number: '10K+', label: 'Happy Customers' },
              { number: '15+', label: 'Countries Served' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="font-serif text-4xl md:text-5xl font-bold mb-2">{stat.number}</div>
                <div className="text-white/40 text-xs uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
