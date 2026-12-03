import { useEffect, useState } from 'react';
import { ArchitectureAndStackSection } from './components/ArchitectureAndStackSection';
import { ExperienceSection } from './components/ExperienceSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { SystemsSection } from './components/SystemsSection';
import { NAV_ITEMS, Topbar } from './components/Topbar';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, setTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<string>('overview');

  useEffect(() => {
    const handleScroll = () => {
      const offset = 140;
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = item.id;
        }
      }

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24) {
        current = NAV_ITEMS[NAV_ITEMS.length - 1].id;
      }

      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-app text-ink overflow-x-clip">
      <Topbar activeSection={activeSection} theme={theme} onThemeChange={setTheme} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6">
        <HeroSection />
        <ExperienceSection />
        <SystemsSection />
        <ArchitectureAndStackSection />
      </main>

      <Footer />
    </div>
  );
}
