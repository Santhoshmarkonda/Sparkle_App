import Hero from '../components/home/Hero';
import ServicesSection from '../components/home/ServicesSection';
import HowItWorks from '../components/home/HowItWorks';
import PriceCalculator from '../components/home/PriceCalculator';
import Testimonials from '../components/home/Testimonials';
import FaqSection from '../components/home/FaqSection';

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <HowItWorks />
      <PriceCalculator />
      <Testimonials />
      <FaqSection />
    </>
  );
}