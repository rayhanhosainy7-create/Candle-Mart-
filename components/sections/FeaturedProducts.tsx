'use client';
import { motion } from 'framer-motion';
import { products } from '@/data/products';
import ProductCard from '@/components/ui/ProductCard';

export default function FeaturedProducts() {
  const featured = products.slice(0, 4);

  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <p className="text-white/40 text-xs tracking-[0.4em] uppercase mb-3">Handpicked for You</p>
        <h2 className="font-serif text-4xl md:text-5xl font-bold">Featured Products</h2>
        <div className="w-16 h-px bg-white/20 mx-auto mt-4" />
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featured.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
