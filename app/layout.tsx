import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/context/CartContext";
import { WishlistProvider } from "@/context/WishlistContext";
import StoreShell from "@/components/layout/StoreShell";
import ScrollToTop from "@/components/ui/ScrollToTop";
import CustomCursor from "@/components/ui/CustomCursor";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Candle Mart — Luxury Candle Brand",
  description: "Discover the art of luxury candles. Candle Mart offers premium hand-poured candles crafted from the world's finest ingredients.",
  keywords: "luxury candles, Candle Mart, premium candles, scented candles, aromatherapy",
  openGraph: {
    title: "Candle Mart — Luxury Candle Brand",
    description: "Discover the art of luxury candles.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} ${playfair.variable} bg-[#0A0A0A] text-white antialiased`}>
        <CartProvider>
          <WishlistProvider>
            <CustomCursor />
            <ScrollToTop />
            <StoreShell>{children}</StoreShell>
          </WishlistProvider>
        </CartProvider>
      </body>
    </html>
  );
}
