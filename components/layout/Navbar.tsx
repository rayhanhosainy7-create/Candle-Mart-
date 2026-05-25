'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Search, Menu, X, Heart, ChevronLeft, Package, ArrowRight } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import AuthModal from '@/components/ui/AuthModal';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [authModal, setAuthModal] = useState<'login' | 'signup' | null>(null);
  const { totalItems } = useCart();
  const { wishlist } = useWishlist();
  const router = useRouter();
  const pathname = usePathname();
  const showBack = pathname !== '/';

  const [trackOpen, setTrackOpen] = useState(false);
  const [orderId, setOrderId] = useState('');
  const [trackingStatus, setTrackingStatus] = useState<string | null>(null);

  const handleTrack = () => {
    if (!orderId.trim()) return;
    if (orderId.trim().toUpperCase().startsWith('MRW-')) {
      setTrackingStatus('Order Confirmed & Preparing');
    } else {
      setTrackingStatus('Invalid Order Number. Try MRW-123456');
    }
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { label: 'Shop', href: '/shop' },
    { label: 'Favorites', href: '/wishlist' },
    { label: 'Track Order', action: () => { setTrackOpen(!trackOpen); setSearchOpen(false); } },
    { label: 'About Us', href: '/about' },
    { label: 'Cart', href: '/cart' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'bg-black/80 backdrop-blur-xl border-b border-white/10 py-3' : 'py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center gap-4">
          {/* Back Button */}
          {showBack && (
            <button
              onClick={() => router.back()}
              aria-label="Go back"
              className="flex-shrink-0 flex items-center gap-1 text-white/60 hover:text-white transition-colors duration-200 group"
            >
              <ChevronLeft className="w-5 h-5 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span className="text-sm hidden sm:inline">Back</span>
            </button>
          )}

          {/* Logo */}
          <Link href="/" className="flex-shrink-0">
            <span className="font-serif text-2xl md:text-3xl font-bold tracking-[0.3em] text-white hover:opacity-80 transition-opacity">
              Candle Mart
            </span>
          </Link>

          {/* Search Bar - Center */}
          <div className="flex-1 max-w-xl mx-4 hidden md:flex items-center glass border border-white/10 rounded-full px-4 py-2 gap-2 focus-within:border-white/30 transition-all duration-300">
            <Search className="w-4 h-4 text-white/40 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search candles..."
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter' && searchQuery.trim()) {
                  window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`;
                }
              }}
              className="bg-transparent outline-none text-sm text-white placeholder-white/30 w-full"
            />
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map(link => 
              link.action ? (
                <button
                  key={link.label}
                  onClick={link.action}
                  className={`relative text-sm transition-colors duration-200 group flex items-center gap-1.5 ${
                    trackOpen ? 'text-white font-medium' : 'text-white/70 hover:text-white'
                  }`}
                >
                  <Package className="w-4 h-4 text-white/50" />
                  {link.label}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
                </button>
              ) : (
                <Link
                  key={link.label}
                  href={link.href!}
                  className="relative text-sm text-white/70 hover:text-white transition-colors duration-200 group"
                >
                  {link.label === 'Cart' ? (
                    <span className="flex items-center gap-1">
                      <ShoppingCart className="w-4 h-4" />
                      {totalItems > 0 && (
                        <span className="absolute -top-2 -right-2 w-4 h-4 bg-white text-black text-xs rounded-full flex items-center justify-center font-bold">
                          {totalItems}
                        </span>
                      )}
                    </span>
                  ) : link.label === 'Favorites' ? (
                    <span className="flex items-center gap-1.5">
                      <Heart className="w-4 h-4 animate-pulse" />
                      Favorites
                      {wishlist.length > 0 && (
                        <span className="absolute -top-2 -right-2 w-4 h-4 bg-white text-black text-xs rounded-full flex items-center justify-center font-bold">
                          {wishlist.length}
                        </span>
                      )}
                    </span>
                  ) : (
                    <>
                      {link.label}
                      <span className="absolute -bottom-1 left-0 w-0 h-px bg-white group-hover:w-full transition-all duration-300" />
                    </>
                  )}
                </Link>
              )
            )}
          </div>

          {/* Auth Buttons */}
          <div className="hidden md:flex items-center gap-3 ml-2">
            <button
              onClick={() => setAuthModal('login')}
              className="text-sm text-white/70 hover:text-white transition-colors px-4 py-2 border border-white/10 rounded-full hover:border-white/30"
            >
              Login
            </button>
            <button
              onClick={() => setAuthModal('signup')}
              className="text-sm font-medium px-5 py-2 rounded-full gradient-button transition-all duration-300 hover:scale-105"
            >
              Sign Up
            </button>
          </div>

          {/* Mobile Right */}
          <div className="flex md:hidden items-center gap-3 ml-auto">
            <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search">
              <Search className="w-5 h-5 text-white/70" />
            </button>
            <Link href="/cart" className="relative" aria-label="Cart">
              <ShoppingCart className="w-5 h-5 text-white/70" />
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-white text-black text-xs rounded-full flex items-center justify-center font-bold">
                  {totalItems}
                </span>
              )}
            </Link>
            <button onClick={() => setMobileOpen(!mobileOpen)} aria-label="Menu">
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden"
            >
              <div className="px-4 py-3 flex items-center glass border-t border-white/10 gap-2">
                <Search className="w-4 h-4 text-white/40" />
                <input
                  type="text"
                  placeholder="Search candles..."
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter' && searchQuery.trim()) {
                      window.location.href = `/shop?search=${encodeURIComponent(searchQuery)}`;
                      setSearchOpen(false);
                    }
                  }}
                  className="bg-transparent outline-none text-sm text-white placeholder-white/30 flex-1"
                  autoFocus
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden overflow-hidden glass border-t border-white/10"
            >
              <div className="px-4 py-4 flex flex-col gap-4">
                {navLinks.map(link => 
                  link.action ? (
                    <button
                      key={link.label}
                      onClick={() => { link.action(); setMobileOpen(false); }}
                      className="text-white/70 hover:text-white transition-colors py-2 border-b border-white/5 text-left w-full flex items-center gap-2 text-sm"
                    >
                      <Package className="w-4 h-4 text-white/50" />
                      {link.label}
                    </button>
                  ) : (
                    <Link
                      key={link.label}
                      href={link.href!}
                      className="text-white/70 hover:text-white transition-colors py-2 border-b border-white/5 text-sm"
                      onClick={() => setMobileOpen(false)}
                    >
                      {link.label}
                    </Link>
                  )
                )}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => { setAuthModal('login'); setMobileOpen(false); }}
                    className="flex-1 text-sm py-2 border border-white/20 rounded-full hover:bg-white/5 transition-colors"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => { setAuthModal('signup'); setMobileOpen(false); }}
                    className="flex-1 text-sm py-2 gradient-button rounded-full font-medium"
                  >
                    Sign Up
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Sliding Order Tracking Box ("the order box") */}
        <AnimatePresence>
          {trackOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="border-t border-white/10 bg-black/95 backdrop-blur-2xl overflow-hidden"
            >
              <div className="max-w-md mx-auto px-4 py-8 text-center">
                <h3 className="font-serif text-xl font-semibold mb-2">Track Your Order</h3>
                <p className="text-white/40 text-xs mb-6">Enter your MRW-xxxxxx order number below</p>
                <div className="flex gap-2 max-w-sm mx-auto mb-6">
                  <input
                    type="text"
                    placeholder="e.g. MRW-123456"
                    value={orderId}
                    onChange={e => {
                      setOrderId(e.target.value.toUpperCase());
                      setTrackingStatus(null);
                    }}
                    onKeyDown={e => {
                      if (e.key === 'Enter') handleTrack();
                    }}
                    className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 text-sm text-white placeholder-white/25 outline-none focus:border-white/30 transition-colors"
                  />
                  <button
                    onClick={handleTrack}
                    className="bg-white text-black text-sm px-6 py-2.5 rounded-full font-medium hover:bg-white/90 transition-all duration-300 flex items-center gap-1.5"
                  >
                    Track <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                {trackingStatus && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`glass border rounded-2xl p-5 text-left ${
                      trackingStatus.includes('Invalid') ? 'border-red-500/20 bg-red-950/10' : 'border-white/10'
                    }`}
                  >
                    <div className="flex justify-between items-center mb-4">
                      <div>
                        <p className="text-xs text-white/40 uppercase tracking-wider">Status</p>
                        <p className={`text-sm font-semibold ${trackingStatus.includes('Invalid') ? 'text-red-400' : 'text-white'}`}>{trackingStatus}</p>
                      </div>
                      {!trackingStatus.includes('Invalid') && (
                        <div className="text-right">
                          <p className="text-xs text-white/40 uppercase tracking-wider">Estimated Delivery</p>
                          <p className="text-sm font-semibold text-white">2-3 Days</p>
                        </div>
                      )}
                    </div>
                    
                    {!trackingStatus.includes('Invalid') && (
                      <>
                        {/* Progress Bar */}
                        <div className="relative w-full h-1 bg-white/10 rounded-full overflow-hidden mb-4">
                          <div className="absolute top-0 left-0 h-full bg-white rounded-full w-2/3 animate-pulse" />
                        </div>
                        <div className="grid grid-cols-4 text-center text-[10px] text-white/40 font-medium">
                          <span className="text-white/80">Ordered</span>
                          <span className="text-white/80">Preparing</span>
                          <span>Shipped</span>
                          <span>Delivered</span>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Auth Modal */}
      <AnimatePresence>
        {authModal && (
          <AuthModal
            initialTab={authModal}
            onClose={() => setAuthModal(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}
