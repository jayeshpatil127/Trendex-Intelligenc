import React, { useState, useEffect } from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { ServicesSection } from '../components/ServicesSection';
import { HowItWorksSection } from '../components/HowItWorksSection';
import { WhyChooseUsSection } from '../components/WhyChooseUsSection';
import { FAQSection } from '../components/FAQSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';
import { FloatingWhatsApp } from '../components/FloatingWhatsApp';
import { FreeGuideModal } from '../components/FreeGuideModal';
import { Service } from '../types';
import { getPublicServices } from '../services/api';

export const LandingPage: React.FC = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [selectedServiceForForm, setSelectedServiceForForm] = useState<string>('Equity Trading Education');
  const [isFreeGuideOpen, setIsFreeGuideOpen] = useState(false);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        const data = await getPublicServices();
        if (data && data.length > 0) {
          setServices(data);
        }
      } catch (err) {
        console.warn('Using default services on landing page');
      }
    };
    fetchServices();
  }, []);

  const handleSelectService = (title: string) => {
    setSelectedServiceForForm(title);
  };

  const handleScrollToExpert = () => {
    const el = document.getElementById('talk-expert-card');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#0B1220] text-slate-100 flex flex-col selection:bg-brand-gold/30 selection:text-white">
      {/* Sticky Responsive Navbar */}
      <Navbar
        onOpenFreeGuide={() => setIsFreeGuideOpen(true)}
        onOpenTalkToExpert={handleScrollToExpert}
      />

      {/* Main Sections */}
      <main className="flex-1">
        <HeroSection
          services={services}
          onOpenFreeGuide={() => setIsFreeGuideOpen(true)}
          selectedServiceForForm={selectedServiceForForm}
        />

        <AboutSection />

        <ServicesSection
          services={services}
          onSelectService={handleSelectService}
          onOpenFreeGuide={() => setIsFreeGuideOpen(true)}
        />

        <HowItWorksSection />

        <WhyChooseUsSection />

        <FAQSection />

        <ContactSection />
      </main>

      {/* Global Footer */}
      <Footer />

      {/* Floating WhatsApp Action Button */}
      <FloatingWhatsApp />

      {/* Free Guide Modal */}
      <FreeGuideModal
        isOpen={isFreeGuideOpen}
        onClose={() => setIsFreeGuideOpen(false)}
      />
    </div>
  );
};
