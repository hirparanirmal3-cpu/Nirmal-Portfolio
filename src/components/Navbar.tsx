import { useEffect, useRef, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '../data/portfolioData';

interface NavbarProps {
  onNavigateHome: (sectionId?: string) => void;
  isProjectView?: boolean;
}

const NAV_LINKS = [
  { label: 'Home', sectionId: 'home' },
  { label: 'About', sectionId: 'about' },
  { label: 'Projects', sectionId: 'projects' },
  { label: 'Experience', sectionId: 'experience' },
  { label: 'Skills', sectionId: 'skills' },
  { label: 'Contact', sectionId: 'contact' },
];

export function Navbar({ onNavigateHome, isProjectView = false }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('home');
  const [indicatorStyle, setIndicatorStyle] = useState<{
    left: number;
    width: number;
    opacity: number;
  }>({ left: 0, width: 0, opacity: 0 });

  const navListRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  // Scroll-spy to detect which section is currently in view
  useEffect(() => {
    if (isProjectView) {
      setActiveSection('projects');
      return;
    }

    const updateActiveOnScroll = () => {
      const scrollY = window.scrollY;
      const viewportHeight = window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      // If near the very bottom of the page, highlight Contact
      if (scrollY + viewportHeight >= docHeight - 60) {
        setActiveSection('contact');
        return;
      }

      const offset = 130;
      let current = 'home';

      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.sectionId);
        if (!el) continue;
        const top = el.getBoundingClientRect().top;
        if (top <= offset) {
          current = link.sectionId;
        }
      }

      setActiveSection(current);
    };

    updateActiveOnScroll();
    window.addEventListener('scroll', updateActiveOnScroll, { passive: true });
    window.addEventListener('resize', updateActiveOnScroll);
    return () => {
      window.removeEventListener('scroll', updateActiveOnScroll);
      window.removeEventListener('resize', updateActiveOnScroll);
    };
  }, [isProjectView]);

  // Move the sliding selector pill to the active nav item
  useEffect(() => {
    const updateIndicator = () => {
      const activeEl = itemRefs.current[activeSection];
      const listEl = navListRef.current;
      if (!activeEl || !listEl) return;

      const listRect = listEl.getBoundingClientRect();
      const itemRect = activeEl.getBoundingClientRect();

      setIndicatorStyle({
        left: itemRect.left - listRect.left,
        width: itemRect.width,
        opacity: 1,
      });
    };

    updateIndicator();
    window.addEventListener('resize', updateIndicator);
    return () => window.removeEventListener('resize', updateIndicator);
  }, [activeSection]);

  const handleLinkClick = (sectionId: string) => {
    setMobileMenuOpen(false);
    setActiveSection(sectionId);
    onNavigateHome(sectionId);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-[#111113]/85 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-lg font-bold tracking-tight text-white transition-colors hover:text-amber-400"
        >
          {SITE_CONFIG.brand}
        </a>

        {/* Desktop navigation with sliding game-menu selector */}
        <div className="hidden items-center gap-6 md:flex">
          <ul
            ref={navListRef}
            className="relative flex items-center gap-1 rounded-xl border border-zinc-800/80 bg-[#17171b]/90 p-1"
          >
            {/* Sliding active pill */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-1 bottom-1 rounded-lg border border-amber-500/40 bg-amber-500/15 transition-all duration-300 ease-out"
              style={{
                transform: `translateX(${indicatorStyle.left - 4}px)`,
                width: `${indicatorStyle.width}px`,
                opacity: indicatorStyle.opacity,
              }}
            />

            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.sectionId;
              return (
                <li key={link.sectionId} className="relative z-10">
                  <a
                    ref={(el) => {
                      itemRefs.current[link.sectionId] = el;
                    }}
                    href={`#${link.sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.sectionId);
                    }}
                    aria-current={isActive ? 'page' : undefined}
                    className={`block rounded-lg px-3 py-1.5 text-sm font-medium transition-colors duration-200 ${
                      isActive
                        ? 'text-amber-300'
                        : 'text-zinc-400 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <a
            href={SITE_CONFIG.resumeUrl}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-3.5 py-2 text-sm font-medium text-amber-300 transition-colors hover:border-amber-400/70 hover:bg-amber-500/20 hover:text-amber-200"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileMenuOpen}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg border border-zinc-800 p-2 text-zinc-300 transition-colors hover:border-zinc-700 hover:text-white md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-zinc-800/80 bg-[#151519] px-4 py-4 md:hidden">
          <ul className="flex flex-col gap-1.5">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.sectionId;
              return (
                <li key={link.sectionId}>
                  <a
                    href={`#${link.sectionId}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.sectionId);
                    }}
                    className={`block rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? 'border border-amber-500/35 bg-amber-500/10 text-amber-300'
                        : 'text-zinc-300 hover:bg-zinc-800/60 hover:text-white'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className="mt-3 border-t border-zinc-800/80 pt-3">
            <a
              href={SITE_CONFIG.resumeUrl}
              download
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-2.5 text-sm font-medium text-amber-300 transition-colors hover:bg-amber-500/20 hover:text-amber-200"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download Resume</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
