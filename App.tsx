import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import HowItWorks from './components/HowItWorks';
import Pricing from './components/Pricing';
import CTASection from './components/CTASection';
import Footer from './components/Footer';
import FloatingWhatsAppButton from './components/FloatingWhatsAppButton';
import WhyChooseUs from './components/WhyChooseUs';

const App: React.FC = () => {
  return (
    <div className="bg-stone-50 font-sans text-neutral antialiased overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <About />
        <WhyChooseUs />
        <HowItWorks />
        <Pricing />
        <CTASection />
      </main>
      <Footer />
      <FloatingWhatsAppButton />
    </div>
  );
};

export default App;