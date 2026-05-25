import Link from 'next/link';
import { Globe, MessageCircle, Send, Play, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black/40 backdrop-blur-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="lg:col-span-1">
            <h3 className="font-serif text-3xl font-bold tracking-[0.3em] mb-4">Candle Mart</h3>
            <p className="text-white/50 text-sm leading-relaxed mb-6">
              Crafting moments of pure luxury. Every Candle Mart candle is a testament to the art of living beautifully.
            </p>
            <div className="flex gap-4">
              {[Globe, MessageCircle, Send, Play].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-9 h-9 glass border border-white/10 rounded-full flex items-center justify-center hover:bg-white/10 hover:border-white/30 transition-all duration-300 hover:scale-110"
                  aria-label="Social media"
                >
                  <Icon className="w-4 h-4 text-white/60" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-5 tracking-wider">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'Shop All', href: '/shop' },
                { label: 'About Us', href: '/about' },
                { label: 'Cart', href: '/cart' },
                { label: 'Checkout', href: '/checkout' },
              ].map(link => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-white/50 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-5 tracking-wider">Collections</h4>
            <ul className="space-y-3">
              {['Scented Candles', 'Luxury Candles', 'Aromatherapy', 'Decorative', 'Premium Gifts'].map(cat => (
                <li key={cat}>
                  <Link
                    href={`/shop?category=${encodeURIComponent(cat)}`}
                    className="text-white/50 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 inline-block"
                  >
                    {cat}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-5 tracking-wider">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/50 text-sm">
                <MapPin className="w-4 h-4 flex-shrink-0 mt-0.5 text-white/30" />
                <span>123 Luxury Lane, Dhaka, Bangladesh</span>
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <Phone className="w-4 h-4 flex-shrink-0 text-white/30" />
                <span>+880 1700-000000</span>
              </li>
              <li className="flex items-center gap-3 text-white/50 text-sm">
                <Mail className="w-4 h-4 flex-shrink-0 text-white/30" />
                <span>hello@candlemart.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/30 text-sm">
            © {currentYear} Candle Mart. All rights reserved. Crafted with ♥
          </p>
          <div className="flex gap-6">
            {['Privacy Policy', 'Terms of Service', 'Shipping Policy'].map(item => (
              <a key={item} href="#" className="text-white/30 text-xs hover:text-white/60 transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
