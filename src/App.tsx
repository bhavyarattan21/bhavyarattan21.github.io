import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { Preloader } from './components/Preloader';
import { CustomCursor } from './components/CustomCursor';
import { CommandPalette } from './components/CommandPalette';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TickerBand } from './components/TickerBand';
import { AboutSection } from './components/AboutSection';
import { InteractiveLab } from './components/InteractiveLab';
import { ProjectsSection } from './components/ProjectsSection';
import { ExperienceSection } from './components/ExperienceSection';
import { SkillsSection } from './components/SkillsSection';
import { AchievementsSection } from './components/AchievementsSection';
import { ContactSection } from './components/ContactSection';
import { THEME_OPTIONS, type ThemeId } from './data/profile';

export default function App() {
  const [theme, setTheme] = useState<ThemeId>('dark');
  const [paletteOpen, setPaletteOpen] = useState(false);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const meta = document.querySelector('meta[name="theme-color"]');
    const active = THEME_OPTIONS.find((t) => t.id === theme);
    if (meta && active) meta.setAttribute('content', active.metaTheme);
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <div className="paper-grain" aria-hidden="true" />
        <Preloader />
        <CustomCursor />
        <CommandPalette
          open={paletteOpen}
          onClose={() => setPaletteOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
        />
        <Navbar
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenPalette={() => setPaletteOpen(true)}
        />
        <main>
          <Hero theme={theme} />
          <TickerBand />
          <AboutSection />
          <InteractiveLab />
          <ProjectsSection />
          <ExperienceSection />
          <SkillsSection />
          <AchievementsSection />
        </main>
        <ContactSection />
      </div>
    </MotionConfig>
  );
}
