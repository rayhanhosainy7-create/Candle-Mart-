import Hero from '@/components/sections/Hero';
import FeaturedProducts from '@/components/sections/FeaturedProducts';
import NewArrivals from '@/components/sections/NewArrivals';
import BestSellers from '@/components/sections/BestSellers';
import CustomerReviews from '@/components/sections/CustomerReviews';
import Newsletter from '@/components/sections/Newsletter';

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <NewArrivals />
      <BestSellers />
      <CustomerReviews />
      <Newsletter />
    </>
  );
}
