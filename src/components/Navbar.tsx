import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandLockup } from './BrandMark';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'White-Label', href: '#white-label' },
  { label: 'Dashboard', href: '#dashboard' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [overLight, setOverLight] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [navHidden, setNavHidden] = useState(false);

  useEffect(() => {
    let rafId = 0;
    let lastScrollY = window.scrollY;

    const updateNav = () => {
      const scrollY = window.scrollY;
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      setScrollProgress(Math.min(1, Math.max(0, scrollY / maxScroll)));

      // Smooth hide on scroll down, reveal immediately on scroll up
      const delta = scrollY - lastScrollY;
      if (scrollY <= 80) {
        setNavHidden(false);
      } else if (delta > 8) {
        setNavHidden(true);
      } else if (delta < -6) {
        setNavHidden(false);
      }
      lastScrollY = scrollY;

      const lightSections = document.querySelectorAll<HTMLElement>(
        '[data-nav-theme="light"]'
      );
      let isLight = false;
      const probeY = 48;
      lightSections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= probeY && rect.bottom > probeY) {
          isLight = true;
        }
      });
      setOverLight(isLight);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateNav);
    };

    updateNav();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const scrolled = scrollProgress > 0.01;
  const shouldHide = navHidden && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ease-out will-change-transform ${
        shouldHide
          ? '-translate-y-full opacity-0 pointer-events-none'
          : 'translate-y-0 opacity-100'
      } ${
        overLight
          ? 'bg-white/92 text-[#0B141E] border-b border-slate-200/80 backdrop-blur-md'
          : scrolled
            ? 'bg-[#060B11]/88 text-white border-b border-white/10 backdrop-blur-md'
            : 'bg-transparent text-white border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-8 px-6 lg:px-10">
        {/* Zone 1: Single-line Animated Brand Wordmark */}
        <a
          href="#top"
          onClick={() => setMobileOpen(false)}
          className="inline-flex shrink-0 items-center whitespace-nowrap rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5B7]"
        >
          <BrandLockup tone={overLight ? 'light' : 'dark'} size="sm" />
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`group relative whitespace-nowrap shrink-0 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5B7] rounded-sm ${
                overLight
                  ? 'text-slate-600 hover:text-[#0B141E]'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-px w-0 transition-all duration-200 group-hover:w-full ${
                  overLight ? 'bg-[#0B6E82]' : 'bg-[#38D9E8]'
                }`}
              />
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#contact"
            className={`hidden sm:inline-flex whitespace-nowrap shrink-0 items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#0EA5B7] ${
              overLight
                ? 'bg-[#0B141E] text-white hover:bg-[#0B6E82]'
                : 'bg-[#0EA5B7] text-[#060B11] hover:bg-[#38D9E8]'
            }`}
          >
            Get Started
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center rounded-lg md:hidden transition-colors ${
              overLight
                ? 'text-[#0B141E] hover:bg-slate-100'
                : 'text-white hover:bg-white/10'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Scroll-linked hairline progress scrubber */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[2px] w-full overflow-hidden bg-transparent"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#0B6E82] via-[#0EA5B7] to-[#38D9E8]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          className={`md:hidden border-t px-6 py-5 transition-colors ${
            overLight
              ? 'bg-white border-slate-200 text-[#0B141E]'
              : 'bg-[#060B11] border-white/10 text-white'
          }`}
        >
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex h-11 items-center text-base font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className={`mt-2 inline-flex h-11 items-center justify-center rounded-lg px-5 text-sm font-semibold ${
                overLight
                  ? 'bg-[#0B141E] text-white'
                  : 'bg-[#0EA5B7] text-[#060B11]'
              }`}
            >
              Get Started
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
