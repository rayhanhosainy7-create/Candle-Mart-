'use client';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Package, ShoppingBag, BarChart3,
  LogOut, Menu, X, TrendingUp, Users, Star,
  Edit2, Trash2, Plus, Check, Search, ChevronUp, ChevronDown
} from 'lucide-react';
import { products as initialProducts, Product } from '@/data/products';
import Link from 'next/link';

// ── Mock orders ────────────────────────────────────────────────────────────────
const MOCK_ORDERS = [
  { id: '#CM-0041', customer: 'Sophia Laurent', product: 'Velvet Oud', amount: 450, status: 'Delivered', date: '2026-05-22' },
  { id: '#CM-0042', customer: 'James Harrington', product: 'Midnight Jasmine', amount: 350, status: 'Processing', date: '2026-05-22' },
  { id: '#CM-0043', customer: 'Amira Khalid', product: 'The Anniversary Box', amount: 250, status: 'Shipped', date: '2026-05-21' },
  { id: '#CM-0044', customer: 'Oliver Chen', product: 'Golden Marble', amount: 70, status: 'Delivered', date: '2026-05-21' },
  { id: '#CM-0045', customer: 'Isabella Torres', product: 'Silk & Sandalwood', amount: 90, status: 'Cancelled', date: '2026-05-20' },
  { id: '#CM-0046', customer: 'Noah Williams', product: 'Art Deco Crystal', amount: 95, status: 'Processing', date: '2026-05-20' },
  { id: '#CM-0047', customer: 'Chloe Martin', product: 'The Celebration Set', amount: 150, status: 'Shipped', date: '2026-05-19' },
];

const STATUS_COLORS: Record<string, string> = {
  Delivered: 'text-emerald-400 bg-emerald-400/10',
  Processing: 'text-amber-400 bg-amber-400/10',
  Shipped: 'text-blue-400 bg-blue-400/10',
  Cancelled: 'text-red-400 bg-red-400/10',
};

type Tab = 'dashboard' | 'products' | 'orders';

export default function AdminPage() {
  const [tab, setTab] = useState<Tab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState<string | null>(null);
  const [editPrice, setEditPrice] = useState('');
  const [editStock, setEditStock] = useState('');
  const [sortField, setSortField] = useState<'title' | 'price' | 'stock' | 'rating'>('title');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('asc');

  // ── Stats ──────────────────────────────────────────────────────────────────
  const totalRevenue = MOCK_ORDERS.filter(o => o.status === 'Delivered').reduce((s, o) => s + o.amount, 0);
  const totalStock = products.reduce((s, p) => s + p.stock, 0);
  const avgRating = (products.reduce((s, p) => s + p.rating, 0) / products.length).toFixed(1);
  const categoryCount = [...new Set(products.map(p => p.category))].length;

  const STATS = [
    { label: 'Total Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: TrendingUp, color: 'from-purple-500/20 to-pink-500/20', border: 'border-purple-500/20' },
    { label: 'Products', value: products.length, icon: Package, color: 'from-blue-500/20 to-cyan-500/20', border: 'border-blue-500/20' },
    { label: 'Total Stock', value: totalStock, icon: BarChart3, color: 'from-emerald-500/20 to-teal-500/20', border: 'border-emerald-500/20' },
    { label: 'Avg Rating', value: avgRating, icon: Star, color: 'from-amber-500/20 to-orange-500/20', border: 'border-amber-500/20' },
  ];

  // ── Product table helpers ──────────────────────────────────────────────────
  const filtered = products
    .filter(p => p.title.toLowerCase().includes(search.toLowerCase()) || p.category.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => {
      const av = a[sortField]; const bv = b[sortField];
      if (typeof av === 'string') return sortDir === 'asc' ? av.localeCompare(bv as string) : (bv as string).localeCompare(av);
      return sortDir === 'asc' ? (av as number) - (bv as number) : (bv as number) - (av as number);
    });

  const toggleSort = (field: typeof sortField) => {
    if (sortField === field) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };

  const startEdit = (p: Product) => { setEditId(p.id); setEditPrice(String(p.price)); setEditStock(String(p.stock)); };
  const saveEdit = (id: string) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, price: Number(editPrice), stock: Number(editStock) } : p));
    setEditId(null);
  };
  const deleteProduct = (id: string) => setProducts(prev => prev.filter(p => p.id !== id));

  const SortIcon = ({ field }: { field: typeof sortField }) => (
    <span className="ml-1 inline-flex flex-col opacity-40">
      <ChevronUp className={`w-3 h-3 -mb-1 ${sortField === field && sortDir === 'asc' ? 'opacity-100 text-white' : ''}`} />
      <ChevronDown className={`w-3 h-3 ${sortField === field && sortDir === 'desc' ? 'opacity-100 text-white' : ''}`} />
    </span>
  );

  // ── Nav items ──────────────────────────────────────────────────────────────
  const NAV = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingBag },
  ] as const;

  return (
    <div className="flex h-screen overflow-hidden bg-[#080808]">

      {/* ── Sidebar ─────────────────────────────────────────────────────────── */}
      <AnimatePresence initial={false}>
        {sidebarOpen && (
          <motion.aside
            key="sidebar"
            initial={{ width: 0, opacity: 0 }}
            animate={{ width: 240, opacity: 1 }}
            exit={{ width: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="flex-shrink-0 h-full overflow-hidden border-r border-white/5 bg-white/[0.03] flex flex-col"
          >
            <div className="p-6 border-b border-white/5">
              <p className="text-xs tracking-[0.3em] text-white/30 uppercase mb-1">Admin</p>
              <h1 className="font-serif text-xl font-bold tracking-wide">Candle Mart</h1>
            </div>
            <nav className="flex-1 p-4 space-y-1">
              {NAV.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all duration-200 ${
                    tab === id
                      ? 'bg-white/10 text-white font-medium'
                      : 'text-white/40 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  <span className="whitespace-nowrap">{label}</span>
                </button>
              ))}
            </nav>
            <div className="p-4 border-t border-white/5">
              <Link href="/" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm text-white/40 hover:text-white hover:bg-white/5 transition-all">
                <LogOut className="w-4 h-4" />
                <span>Back to Store</span>
              </Link>
            </div>
          </motion.aside>
        )}
      </AnimatePresence>

      {/* ── Main ────────────────────────────────────────────────────────────── */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">

        {/* Topbar */}
        <header className="flex-shrink-0 h-16 border-b border-white/5 flex items-center px-6 gap-4 bg-white/[0.02]">
          <button onClick={() => setSidebarOpen(o => !o)} className="text-white/40 hover:text-white transition-colors">
            {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
          <div className="flex-1">
            <h2 className="font-serif text-lg capitalize">{tab}</h2>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-xs font-bold">A</div>
            <span className="text-sm text-white/60 hidden sm:block">Admin</span>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* ── DASHBOARD ─────────────────────────────────────────────────── */}
          {tab === 'dashboard' && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-6">
              {/* Stats */}
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {STATS.map((s, i) => (
                  <motion.div key={s.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                    className={`rounded-2xl border ${s.border} bg-gradient-to-br ${s.color} p-5`}>
                    <div className="flex items-start justify-between mb-3">
                      <p className="text-xs text-white/40 tracking-wide">{s.label}</p>
                      <s.icon className="w-4 h-4 text-white/30" />
                    </div>
                    <p className="text-2xl font-serif font-bold">{s.value}</p>
                  </motion.div>
                ))}
              </div>

              {/* Recent orders */}
              <div className="rounded-2xl border border-white/5 bg-white/[0.03] overflow-hidden">
                <div className="px-6 py-4 border-b border-white/5 flex items-center justify-between">
                  <h3 className="font-serif text-base">Recent Orders</h3>
                  <button onClick={() => setTab('orders')} className="text-xs text-white/40 hover:text-white transition-colors">View all →</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5">
                        {['Order', 'Customer', 'Product', 'Amount', 'Status'].map(h => (
                          <th key={h} className="text-left text-white/30 text-xs font-medium px-6 py-3">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_ORDERS.slice(0, 5).map(o => (
                        <tr key={o.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                          <td className="px-6 py-3 font-mono text-white/50 text-xs">{o.id}</td>
                          <td className="px-6 py-3">{o.customer}</td>
                          <td className="px-6 py-3 text-white/60">{o.product}</td>
                          <td className="px-6 py-3">${o.amount}</td>
                          <td className="px-6 py-3">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[o.status]}`}>{o.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Category breakdown */}
              <div className="rounded-2xl border border-white/5 bg-white/[0.03] p-6">
                <h3 className="font-serif text-base mb-4">Category Breakdown</h3>
                <div className="space-y-3">
                  {['Scented','Luxury','Aromatherapy','Decorative','Premium Gift'].map(cat => {
                    const count = products.filter(p => p.category === cat).length;
                    const pct = Math.round((count / products.length) * 100);
                    return (
                      <div key={cat}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-white/60">{cat}</span>
                          <span className="text-white/40">{count} products · {pct}%</span>
                        </div>
                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                          <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ duration: 0.8, ease: 'easeOut' }}
                            className="h-full bg-gradient-to-r from-purple-500 to-pink-500 rounded-full" />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* ── PRODUCTS ──────────────────────────────────────────────────── */}
          {tab === 'products' && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-3 bg-white/[0.04] border border-white/10 rounded-xl px-4 py-2.5 focus-within:border-white/25 transition-colors">
                  <Search className="w-4 h-4 text-white/30 flex-shrink-0" />
                  <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search products…"
                    className="bg-transparent outline-none text-sm placeholder-white/30 flex-1" />
                </div>
                <div className="text-xs text-white/30 self-center px-2">{filtered.length} / {products.length} products</div>
              </div>

              <div className="rounded-2xl border border-white/5 bg-white/[0.03] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5">
                        {[
                          { label: 'Product', field: 'title' as const },
                          { label: 'Category', field: null },
                          { label: 'Price', field: 'price' as const },
                          { label: 'Stock', field: 'stock' as const },
                          { label: 'Rating', field: 'rating' as const },
                          { label: 'Actions', field: null },
                        ].map(h => (
                          <th key={h.label}
                            onClick={h.field ? () => toggleSort(h.field!) : undefined}
                            className={`text-left text-white/30 text-xs font-medium px-4 py-3 whitespace-nowrap ${h.field ? 'cursor-pointer hover:text-white/60 select-none' : ''}`}>
                            {h.label}{h.field && <SortIcon field={h.field} />}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map(p => (
                        <tr key={p.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                          <td className="px-4 py-3">
                            <div>
                              <p className="font-medium text-white">{p.title}</p>
                              <p className="text-xs text-white/30 mt-0.5">{p.slogan}</p>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <span className="px-2.5 py-1 rounded-full text-xs bg-white/5 text-white/50">{p.category}</span>
                          </td>
                          <td className="px-4 py-3">
                            {editId === p.id ? (
                              <input value={editPrice} onChange={e => setEditPrice(e.target.value)} type="number"
                                className="w-20 bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-xs outline-none" />
                            ) : (
                              <span className="font-medium">${p.price}</span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            {editId === p.id ? (
                              <input value={editStock} onChange={e => setEditStock(e.target.value)} type="number"
                                className="w-16 bg-white/10 border border-white/20 rounded-lg px-2 py-1 text-xs outline-none" />
                            ) : (
                              <span className={p.stock <= 5 ? 'text-red-400 font-medium' : p.stock <= 15 ? 'text-amber-400' : 'text-emerald-400'}>
                                {p.stock}
                              </span>
                            )}
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-1">
                              <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                              <span className="text-xs">{p.rating}</span>
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              {editId === p.id ? (
                                <button onClick={() => saveEdit(p.id)} className="p-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500/30 transition-colors">
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                              ) : (
                                <button onClick={() => startEdit(p)} className="p-1.5 rounded-lg bg-white/5 text-white/40 hover:text-white hover:bg-white/10 transition-colors">
                                  <Edit2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                              <button onClick={() => deleteProduct(p.id)} className="p-1.5 rounded-lg bg-white/5 text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-colors">
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

          {/* ── ORDERS ────────────────────────────────────────────────────── */}
          {tab === 'orders' && (
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
              {/* Summary pills */}
              <div className="flex flex-wrap gap-3">
                {Object.entries(STATUS_COLORS).map(([status, cls]) => {
                  const cnt = MOCK_ORDERS.filter(o => o.status === status).length;
                  return (
                    <div key={status} className={`px-4 py-2 rounded-full text-xs font-medium ${cls} border border-current/20`}>
                      {status}: {cnt}
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-white/5 bg-white/[0.03] overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-white/5">
                        {['Order ID','Customer','Product','Amount','Status','Date'].map(h => (
                          <th key={h} className="text-left text-white/30 text-xs font-medium px-6 py-3 whitespace-nowrap">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {MOCK_ORDERS.map(o => (
                        <tr key={o.id} className="border-b border-white/5 last:border-0 hover:bg-white/[0.02] transition-colors">
                          <td className="px-6 py-4 font-mono text-white/50 text-xs">{o.id}</td>
                          <td className="px-6 py-4 font-medium">{o.customer}</td>
                          <td className="px-6 py-4 text-white/60">{o.product}</td>
                          <td className="px-6 py-4 font-medium">${o.amount}</td>
                          <td className="px-6 py-4">
                            <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${STATUS_COLORS[o.status]}`}>{o.status}</span>
                          </td>
                          <td className="px-6 py-4 text-white/40 text-xs">{o.date}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </motion.div>
          )}

        </main>
      </div>
    </div>
  );
}
