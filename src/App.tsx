import { useCallback, useEffect, useRef, useState } from 'react';
import { AmbientGrid } from './components/AmbientGrid';
import { CertificateModal } from './components/CertificateModal';
import { Navbar } from './components/Navbar';
import { PortfolioSections } from './components/PortfolioSections';
import { ResumeModal } from './components/ResumeModal';
import { type CertificateItem, NAV_ITEMS, PROFILE } from './data/portfolio';

type ThemeMode = 'dark' | 'light';

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'light';
    const saved = window.localStorage.getItem('portfolio-theme');
    return saved === 'dark' ? 'dark' : 'light';
  });

  const [activeSection, setActiveSection] = useState<string>('home');
  const [resumeOpen, setResumeOpen] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState<CertificateItem | null>(null);
  const navLockRef = useRef<string | null>(null);
  const navLockTimerRef = useRef<number | null>(null);

  const clearNavLock = useCallback(() => {
    navLockRef.current = null;
    if (navLockTimerRef.current !== null) {
      window.clearTimeout(navLockTimerRef.current);
      navLockTimerRef.current = null;
    }
  }, []);

  const handleSelectSection = useCallback(
    (sectionId: string) => {
      const target = document.getElementById(sectionId);
      setActiveSection(sectionId);
      navLockRef.current = sectionId;

      if (navLockTimerRef.current !== null) {
        window.clearTimeout(navLockTimerRef.current);
      }
      navLockTimerRef.current = window.setTimeout(clearNavLock, 1400);

      if (target) {
        window.history.replaceState(null, '', `#${sectionId}`);
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    },
    [clearNavLock]
  );

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    window.localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    let rafId: number | null = null;

    const getCurrentSectionId = (): string => {
      if (sections.length === 0) return 'home';

      const docEl = document.documentElement;
      const scrollTop = window.scrollY;
      const viewportHeight = window.innerHeight;

      if (scrollTop < 40) {
        return sections[0].id;
      }

      if (scrollTop + viewportHeight >= docEl.scrollHeight - 4) {
        return sections[sections.length - 1].id;
      }

      // Anchor line just below the 64px sticky navbar so a section scrolled to
      // scroll-mt-20 (80px) is always matched accurately regardless of height.
      const anchorY = Math.max(120, Math.min(viewportHeight * 0.25, 200));

      let currentId = sections[0].id;
      for (const section of sections) {
        const rect = section.getBoundingClientRect();
        if (rect.top <= anchorY) {
          currentId = section.id;
        } else {
          break;
        }
      }
      return currentId;
    };

    const updateActiveSection = () => {
      rafId = null;
      if (navLockRef.current !== null) {
        return;
      }
      const nextId = getCurrentSectionId();
      setActiveSection((prev) => (prev === nextId ? prev : nextId));
    };

    const scheduleUpdate = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    const handleScrollEnd = () => {
      if (navLockRef.current !== null) {
        clearNavLock();
      }
      updateActiveSection();
    };

    const handleUserScrollIntent = () => {
      if (navLockRef.current !== null) {
        clearNavLock();
      }
    };

    updateActiveSection();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate, { passive: true });
    window.addEventListener('scrollend', handleScrollEnd);
    window.addEventListener('wheel', handleUserScrollIntent, { passive: true });
    window.addEventListener('touchmove', handleUserScrollIntent, { passive: true });

    return () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      window.removeEventListener('scrollend', handleScrollEnd);
      window.removeEventListener('wheel', handleUserScrollIntent);
      window.removeEventListener('touchmove', handleUserScrollIntent);
      clearNavLock();
    };
  }, [clearNavLock]);

  return (
    <div className="relative min-h-screen bg-background text-foreground transition-colors">
      <AmbientGrid theme={theme} />

      <Navbar
        activeSection={activeSection}
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onSelectSection={handleSelectSection}
      />

      <PortfolioSections
        onOpenResume={() => setResumeOpen(true)}
        onSelectCertificate={setSelectedCertificate}
      />

      <footer className="border-t border-border/80 py-8">
        <p className="mx-auto max-w-6xl px-5 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} {PROFILE.name} · Computer Science &amp; Engineering Student
        </p>
      </footer>

      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
      <CertificateModal
        certificate={selectedCertificate}
        onClose={() => setSelectedCertificate(null)}
      />
    </div>
  );
}
