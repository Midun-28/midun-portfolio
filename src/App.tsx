import React from 'react';
import { Navbar } from './components/layout/Navbar';
import { HeroSection } from './components/sections/HeroSection';
import { TableOfContentsSection } from './components/sections/TableOfContentsSection';
import { AboutSection } from './components/sections/AboutSection';
import { ProjectsSection } from './components/sections/ProjectsSection';
import { SkillsSection } from './components/sections/SkillsSection';
import { ExperienceTimeline } from './components/sections/ExperienceTimeline';
import { MyRootsSection } from './components/sections/MyRootsSection';
import { ContactSection } from './components/sections/ContactSection';
import { Footer } from './components/layout/Footer';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-cream-150 text-charcoal-900 selection:bg-apricot-300/35 selection:text-emeraldLuxe-900">
      {/* Adaptive Navbar (Frosted Transparent over Hero -> White Luxury Bar on Scroll) */}
      <Navbar />

      {/* Main Content Flow (Satin Emerald -> Crisp White -> Warm Cream -> Satin Emerald Rhythm) */}
      <main className="relative z-10 flex flex-col w-full overflow-hidden">
        <HeroSection />
        <TableOfContentsSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ExperienceTimeline />
        <MyRootsSection />
        <ContactSection />
      </main>

      {/* Deep Satin Emerald Footer */}
      <Footer />
    </div>
  );
};

export default App;
