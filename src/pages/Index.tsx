import Hero from '@/components/Hero';
import AboutSection from '@/components/AboutSection';
import KitchenSection from '@/components/KitchenSection';
import FurnitureSection from '@/components/FurnitureSection';
import ManufacturingSection from '@/components/ManufacturingSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import FAQSection from '@/components/FAQSection';
import ContactSection from '@/components/ContactSection';
import FloatingCTA from '@/components/FloatingCTA';

const Index = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <AboutSection />
      <KitchenSection />
      <FurnitureSection />
      <ManufacturingSection />
      <TestimonialsSection />
      <FAQSection />
      <ContactSection />
      <FloatingCTA />
    </div>
  );
};

export default Index;
