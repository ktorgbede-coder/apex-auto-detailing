import HomeHero from '../components/sections/HomeHero.jsx';
import FeaturedServices from '../components/sections/FeaturedServices.jsx';
import WhyApex from '../components/sections/WhyApex.jsx';
import BeforeAfter from '../components/sections/BeforeAfter.jsx';
import Testimonials from '../components/sections/Testimonials.jsx';
import GuidesTeaser from '../components/sections/GuidesTeaser.jsx';
import ServiceArea from '../components/sections/ServiceArea.jsx';
import BookingCta from '../components/sections/BookingCta.jsx';

// Title, description and structured data come from src/seo/meta.js.
export default function Home() {
  return (
    <>
      <HomeHero />
      <FeaturedServices />
      <WhyApex />
      <BeforeAfter />
      <Testimonials />
      <GuidesTeaser index="05" />
      <ServiceArea index="06" />
      <BookingCta />
    </>
  );
}
