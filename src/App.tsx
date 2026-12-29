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
    const handleScrollEnd = () => {
      if (navLockRef.current !== null) {
        const lockedId = navLockRef.current;
        clearNavLock();
        setActiveSection(lockedId);
      }
    };

    const handleUserScrollIntent = () => {
      if (navLockRef.current !== null) {
        clearNavLock();
      }
    };

    window.addEventListener('scrollend', handleScrollEnd);
    window.addEventListener('wheel', handleUserScrollIntent, { passive: true });
    window.addEventListener('touchmove', handleUserScrollIntent, { passive: true });

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    const observer = new IntersectionObserver(
      (entries) => {
        if (navLockRef.current !== null) {
          return;
        }

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => {
      window.removeEventListener('scrollend', handleScrollEnd);
      window.removeEventListener('wheel', handleUserScrollIntent);
      window.removeEventListener('touchmove', handleUserScrollIntent);
      clearNavLock();
      observer.disconnect();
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
