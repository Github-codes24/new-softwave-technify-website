import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import StatsAndTechSection from './components/StatsAndTechSection';
import AllProjectsSection from './components/AllProjectsSection';
import ProcessAndTrustSection from './components/ProcessAndTrustSection';
import StartEarning from './components/StartEarning';
import Testimonials from './components/Testimonials';
import ContactProjectSection from './components/ContactProjectSection';
import Footer from './components/Footer';
import AuthModal from './components/AuthModal';

export default function App() {
  const [authMode, setAuthMode] = useState(null);

  return (
    <div>
      <Navbar />
      <main>
        <HeroSection />
        <StatsAndTechSection />
        <AllProjectsSection />
        <ProcessAndTrustSection />
        <StartEarning />
        <Testimonials />
        <ContactProjectSection />
      </main>
      <Footer onOpenAuth={setAuthMode} />
      <AuthModal
        mode={authMode}
        onClose={() => setAuthMode(null)}
        onSwitchMode={setAuthMode}
      />
    </div>
  );
}
