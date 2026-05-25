import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin Panel — Candle Mart',
  description: 'Candle Mart admin dashboard for managing products, orders, and analytics.',
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[#080808] text-white">
      {children}
    </div>
  );
}
