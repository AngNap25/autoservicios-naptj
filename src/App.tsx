import {useEffect, useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {FloatingWhatsAppButton} from './components/FloatingWhatsAppButton';
import {Footer} from './components/Footer';
import {HeroSection} from './components/HeroSection';
import {Navbar} from './components/Navbar';
import {ServicesSection} from './components/ServicesSection';
import {VehiclesSection} from './components/VehiclesSection';
import {WhyChooseUsSection} from './components/WhyChooseUsSection';

export default function App() {
  const [selectedModel, setSelectedModel] = useState<string>('Infiniti Q50');
  const [selectedService, setSelectedService] = useState<string>(
    'Diagnóstico computarizado Infiniti',
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const scrollToContact = () => {
    const el = document.getElementById('contacto');
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    scrollToContact();
  };

  const handleSelectModel = (modelName: string) => {
    setSelectedModel(modelName);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#171717] text-white flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ServicesSection onSelectService={handleSelectService} />
        <VehiclesSection onSelectModel={handleSelectModel} />
        <WhyChooseUsSection />
        <ContactSection
          selectedModel={selectedModel}
          selectedService={selectedService}
        />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
}
