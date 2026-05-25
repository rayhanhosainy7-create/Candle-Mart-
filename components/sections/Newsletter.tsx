'use client';
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, ArrowRight, CheckCircle } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-24 px-4">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-3xl mx-auto glass border border-white/10 rounded-3xl p-10 md:p-16 text-center relative overflow-hidden"
      >
        {/* Glow */}
        <div className="absolute inset-0 bg-gradient-to-r from-purple-500/5 via-transparent to-pink-500/5 pointer-events-none" />

        <Mail className="w-10 h-10 text-white/30 mx-auto mb-5" />
        <h2 className="font-serif text-3xl md:text-4xl font-bold mb-3">Stay in the Light</h2>
        <p className="text-white/40 text-sm md:text-base mb-8 leading-relaxed">
          Subscribe to receive exclusive offers, new arrivals, and luxury lifestyle inspiration from Candle Mart.
        </p>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-5 py-3.5 text-sm placeholder-white/30 outline-none focus:border-white/30 transition-colors"
            />
            <motion.button
              whileTap={{ scale: 0.95 }}
              whileHover={{ scale: 1.05 }}
              type="submit"
              className="gradient-button rounded-full px-7 py-3.5 text-sm font-semibold flex items-center justify-center gap-2 flex-shrink-0"
            >
              Subscribe <ArrowRight className="w-4 h-4" />
            </motion.button>
          </form>
        ) : (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center gap-3"
          >
            <CheckCircle className="w-12 h-12 text-white" />
            <p className="text-white font-semibold text-lg">Thank you for subscribing!</p>
            <p className="text-white/40 text-sm">Expect luxury in your inbox.</p>
          </motion.div>
        )}

        <p className="text-white/25 text-xs mt-5">No spam. Unsubscribe anytime.</p>
      </motion.div>
    </section>
  );
}
