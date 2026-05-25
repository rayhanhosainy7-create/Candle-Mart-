'use client';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';

export default function StoreShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  const isAdmin = pathname?.startsWith('/admin');

  // Before hydration: always hide Navbar on /admin to prevent flash
  if (!mounted) {
    // SSR / pre-hydration: render children-only if path looks like admin
    // (Next.js always knows the pathname even before hydration in App Router)
    return isAdmin ? <>{children}</> : <><main>{children}</main></>;
  }

  if (isAdmin) {
    return <>{children}</>;
  }

  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
