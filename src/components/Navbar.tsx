import { Menu, Moon, Sun, X } from 'lucide-react';
import { type MouseEvent, useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

interface NavbarProps {
  activeSection: string;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  onSelectSection: (sectionId: string) => void;
}

interface IndicatorState {
  left: number;
  width: number;
  ready: boolean;
  animate: boolean;
}

export function Navbar({ activeSection, theme, onToggleTheme, onSelectSection }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const listRef = useRef<HTMLUListElement | null>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const [indicator, setIndicator] = useState<IndicatorState>({
    left: 0,
    width: 0,
    ready: false,
    animate: false,
  });

  const measureActiveLink = useCallback(
    (animate = true) => {
      const listEl = listRef.current;
      const activeEl = linkRefs.current[activeSection];
      if (!listEl || !activeEl) return;

      const listRect = listEl.getBoundingClientRect();
      const activeRect = activeEl.getBoundingClientRect();
      const horizontalPad = 12; // matches px-3
      const nextLeft = activeRect.left - listRect.left + horizontalPad;
      const nextWidth = Math.max(0, activeRect.width - horizontalPad * 2);

      setIndicator((prev) => {
        const nextReady = nextWidth > 0;
        if (
          prev.ready === nextReady &&
          Math.abs(prev.left - nextLeft) < 0.5 &&
          Math.abs(prev.width - nextWidth) < 0.5
        ) {
          return prev;
        }
        return {
          left: nextLeft,
          width: nextWidth,
          ready: nextReady,
          animate: prev.ready ? animate : false,
        };
      });
    },
    [activeSection]
  );

  useLayoutEffect(() => {
    measureActiveLink(true);
  }, [measureActiveLink]);

  useEffect(() => {
    if (!indicator.ready || indicator.animate) return;
    const rafId = window.requestAnimationFrame(() => {
      setIndicator((prev) => (prev.ready && !prev.animate ? { ...prev, animate: true } : prev));
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [indicator.ready, indicator.animate]);

  useEffect(() => {
    let active = true;

    const onResize = () => {
      if (window.innerWidth >= 768) setMobileOpen(false);
      measureActiveLink(false);
    };

    const listEl = listRef.current;
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && listEl
        ? new ResizeObserver(() => measureActiveLink(false))
        : null;

    if (resizeObserver && listEl) {
      resizeObserver.observe(listEl);
    }

    document.fonts?.ready.then(() => {
      if (active) measureActiveLink(false);
    });

    window.addEventListener('resize', onResize);
    return () => {
      active = false;
      window.removeEventListener('resize', onResize);
      resizeObserver?.disconnect();
    };
  }, [measureActiveLink]);

  const handleNavClick = (event: MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    event.preventDefault();
    onSelectSection(sectionId);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/80 bg-background/85 backdrop-blur-md transition-colors">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-5"
      >
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, 'home')}
          className="flex items-center gap-2.5 text-sm font-semibold tracking-tight text-foreground whitespace-nowrap shrink-0"
        >
          <img
            src={PROFILE.faviconUrl}
            alt="G logo"
            referrerPolicy="no-referrer"
            className="size-8 shrink-0 rounded-lg object-contain"
          />
          <span className="font-display text-[15px] font-bold">{PROFILE.name}</span>
        </a>

        <ul ref={listRef} className="relative hidden items-center gap-1 md:flex">
          <span
            aria-hidden="true"
            style={{
              transform: `translate3d(${indicator.left}px, 0, 0)`,
              width: `${indicator.width}px`,
            }}
            className={`pointer-events-none absolute bottom-1 left-0 h-0.5 rounded-full bg-primary motion-reduce:transition-none ${
              indicator.ready ? 'opacity-100' : 'opacity-0'
            } ${
              indicator.animate
                ? 'transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]'
                : 'transition-opacity duration-150'
            }`}
          />
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <li key={item.id}>
                <a
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={`#${item.id}`}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, item.id)}
                  className={`group relative inline-flex items-center px-3 py-2 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                    isActive ? 'text-primary' : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {item.label}
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute right-3 bottom-1 left-3 h-0.5 origin-left scale-x-0 rounded-full bg-primary/55 transition-transform duration-200 ease-out group-hover:scale-x-100 motion-reduce:transition-none"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary"
          >
            {theme === 'dark' ? <Sun className="size-4" /> : <Moon className="size-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-border bg-card text-muted-foreground transition-colors hover:border-primary/50 hover:text-primary md:hidden"
          >
            {mobileOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-border bg-background/95 px-5 py-3 backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleNavClick(e, item.id)}
                    className={`flex min-h-11 items-center rounded-xl px-3.5 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'bg-secondary text-primary'
                        : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </header>
  );
}
