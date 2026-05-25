'use client';

interface CandleImageProps {
  productId: string;
  alt?: string;
  className?: string;
}

// Map each product to one of the 4 real candle photos (cycling)
const imageMap: Record<string, string> = {
  '1':  '/images/candle-1.jpg',
  '2':  '/images/candle-2.jpg',
  '3':  '/images/candle-3.jpg',
  '4':  '/images/candle-4.jpg',
  '5':  '/images/candle-1.jpg',
  '6':  '/images/candle-2.jpg',
  '7':  '/images/candle-3.jpg',
  '8':  '/images/candle-4.jpg',
  '9':  '/images/candle-1.jpg',
  '10': '/images/candle-2.jpg',
  '11': '/images/candle-3.jpg',
  '12': '/images/candle-4.jpg',
  '13': '/images/candle-1.jpg',
  '14': '/images/candle-2.jpg',
  '15': '/images/candle-3.jpg',
  '16': '/images/candle-4.jpg',
  '17': '/images/candle-1.jpg',
  '18': '/images/candle-2.jpg',
  '19': '/images/candle-3.jpg',
  '20': '/images/candle-4.jpg',
};

export default function CandleImage({ productId, alt = '', className = '' }: CandleImageProps) {
  const src = imageMap[productId] ?? '/images/candle-1.jpg';

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
