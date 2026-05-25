'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { CreditCard, Smartphone, Banknote, Package, ChevronDown } from 'lucide-react';
import { useCart } from '@/context/CartContext';
import CandleImage from '@/components/ui/CandleImage';

const PAYMENT_METHODS = [
  { id: 'cod', label: 'Cash on Delivery', icon: Banknote, desc: 'Pay when your order arrives' },
  { id: 'bkash', label: 'bKash', icon: Smartphone, desc: 'Fast & secure mobile payment' },
  { id: 'nagad', label: 'Nagad', icon: Smartphone, desc: 'Mobile financial service' },
  { id: 'card', label: 'Card Payment', icon: CreditCard, desc: 'Visa, Mastercard, Amex' },
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const shipping = subtotal > 500 ? 0 : 60;
  const total = subtotal + shipping;

  const [form, setForm] = useState({
    fullName: '', phone: '', address: '', email: '', payment: 'cod',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validate = () => {
    const e: Record<string, string> = {};
    if (!form.fullName.trim()) e.fullName = 'Full name is required';
    if (!form.phone.trim()) e.phone = 'Phone number is required';
    if (!form.address.trim()) e.address = 'Address is required';
    if (!form.email.trim()) e.email = 'Email is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      clearCart();
      router.push('/thank-you');
    }
  };

  const update = (field: string, value: string) => setForm(f => ({ ...f, [field]: value }));

  return (
    <div className="min-h-screen pt-24 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-serif text-5xl font-bold mb-10"
        >
          Checkout
        </motion.h1>

        <form onSubmit={handlePlaceOrder}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-2 space-y-6">
              {/* Delivery */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass border border-white/10 rounded-2xl p-6"
              >
                <h2 className="font-serif text-xl font-semibold mb-5 flex items-center gap-2">
                  <Package className="w-5 h-5 text-white/40" /> Delivery Information
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {[
                    { field: 'fullName', label: 'Full Name', type: 'text', placeholder: 'Your full name' },
                    { field: 'phone', label: 'Phone Number', type: 'tel', placeholder: '+880 XXXXXXXXX' },
                    { field: 'email', label: 'Email Address', type: 'email', placeholder: 'your@email.com' },
                  ].map(({ field, label, type, placeholder }) => (
                    <div key={field} className={field === 'email' ? 'sm:col-span-2' : ''}>
                      <label className="text-xs text-white/40 uppercase tracking-wider mb-2 block">{label}</label>
                      <input
                        type={type}
                        placeholder={placeholder}
                        value={form[field as keyof typeof form]}
                        onChange={e => update(field, e.target.value)}
                        className={`w-full bg-white/5 border ${errors[field] ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-sm placeholder-white/25 outline-none focus:border-white/30 transition-colors`}
                      />
                      {errors[field] && <p className="text-red-400 text-xs mt-1">{errors[field]}</p>}
                    </div>
                  ))}
                  <div className="sm:col-span-2">
                    <label className="text-xs text-white/40 uppercase tracking-wider mb-2 block">Delivery Address</label>
                    <textarea
                      placeholder="Full delivery address..."
                      value={form.address}
                      onChange={e => update('address', e.target.value)}
                      rows={3}
                      className={`w-full bg-white/5 border ${errors.address ? 'border-red-500/50' : 'border-white/10'} rounded-xl px-4 py-3 text-sm placeholder-white/25 outline-none focus:border-white/30 transition-colors resize-none`}
                    />
                    {errors.address && <p className="text-red-400 text-xs mt-1">{errors.address}</p>}
                  </div>
                </div>
              </motion.div>

              {/* Payment */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="glass border border-white/10 rounded-2xl p-6"
              >
                <h2 className="font-serif text-xl font-semibold mb-5 flex items-center gap-2">
                  <CreditCard className="w-5 h-5 text-white/40" /> Payment Method
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PAYMENT_METHODS.map(method => {
                    const Icon = method.icon;
                    return (
                      <button
                        key={method.id}
                        type="button"
                        onClick={() => update('payment', method.id)}
                        className={`flex items-center gap-3 p-4 rounded-xl border transition-all duration-300 text-left ${
                          form.payment === method.id
                            ? 'border-white bg-white/5'
                            : 'border-white/10 hover:border-white/30'
                        }`}
                      >
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${form.payment === method.id ? 'bg-white text-black' : 'bg-white/10'}`}>
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-medium">{method.label}</p>
                          <p className="text-white/40 text-xs">{method.desc}</p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="glass border border-white/10 rounded-2xl p-6 h-fit sticky top-28"
            >
              <h2 className="font-serif text-xl font-semibold mb-5">Order Summary</h2>
              <div className="space-y-3 mb-4 max-h-60 overflow-y-auto">
                {items.map(item => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
                      <CandleImage productId={item.id} alt={item.title} className="w-full h-full" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium truncate">{item.title}</p>
                      <p className="text-white/40 text-xs">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-sm font-semibold flex-shrink-0">৳{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-4 space-y-2 mb-5">
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Subtotal</span>
                  <span>৳{subtotal}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-white/50">Shipping</span>
                  <span>{shipping === 0 ? 'Free' : `৳${shipping}`}</span>
                </div>
                <div className="flex justify-between font-bold text-lg border-t border-white/10 pt-2">
                  <span>Total</span>
                  <span className="font-serif text-xl">৳{total}</span>
                </div>
              </div>
              <motion.button
                whileTap={{ scale: 0.97 }}
                type="submit"
                className="w-full bg-white text-black py-4 rounded-full font-bold text-sm hover:bg-white/90 transition-all duration-300"
              >
                Place Order — ৳{total}
              </motion.button>
            </motion.div>
          </div>
        </form>
      </div>
    </div>
  );
}
