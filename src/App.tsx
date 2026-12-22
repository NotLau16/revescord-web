import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MarqueeBand } from './components/MarqueeBand';
import { ImmersiveStage3D } from './components/ImmersiveStage3D';
import { BeforeAfterDustFree } from './components/BeforeAfterDustFree';
import { CatalogSection } from './components/CatalogSection';
import { FinishSimulator } from './components/FinishSimulator';
import { CinematicCraftBanner } from './components/CinematicCraftBanner';
import { KekolHeritageSection } from './components/KekolHeritageSection';
import { SmartQuoteCalculator } from './components/SmartQuoteCalculator';
import { ReviewsSection } from './components/ReviewsSection';
import { ShowroomContact } from './components/ShowroomContact';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';

export function App() {
  const [introDone, setIntroDone] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0E0B09] text-[#F6F1E9]">
        {/* Subtle tactile architectural grain */}
        <div className="pointer-events-none fixed inset-0 z-[60] grain-overlay opacity-55" />

        {!introDone && <Preloader onComplete={() => setIntroDone(true)} />}

        <Navbar />
        <main>
          <Hero />
          <ImmersiveStage3D />
          <MarqueeBand />
          <BeforeAfterDustFree />
          <CatalogSection />
          <FinishSimulator />
          <CinematicCraftBanner />
          <KekolHeritageSection />
          <SmartQuoteCalculator />
          <ReviewsSection />
          <ShowroomContact />
        </main>
        <Footer />
        <FloatingWhatsApp />
      </div>
    </MotionConfig>
  );
}

export default App;
