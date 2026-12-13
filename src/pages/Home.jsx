import Seo from '../components/ui/Seo.jsx';
import HomeHero from '../components/sections/HomeHero.jsx';
import FeaturedServices from '../components/sections/FeaturedServices.jsx';
import WhyApex from '../components/sections/WhyApex.jsx';
import BeforeAfter from '../components/sections/BeforeAfter.jsx';
import Testimonials from '../components/sections/Testimonials.jsx';
import ServiceArea from '../components/sections/ServiceArea.jsx';
import BookingCta from '../components/sections/BookingCta.jsx';

export default function Home() {
  return (
    <>
      <Seo description="Premium mobile auto detailing, paint correction and ceramic coating in Deerfield Beach, Boca Raton, Pompano Beach and Fort Lauderdale, Florida. Book your detail today." />
      <HomeHero />
      <FeaturedServices />
      <WhyApex />
      <BeforeAfter />
      <Testimonials />
      <ServiceArea />
      <BookingCta />
    </>
  );
}
