import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AppLink, useRouter } from '../../lib/navigation/RouterContext';

const NAV_ITEMS = [
  { label: 'Models', href: '/models' },
  { label: 'Design', href: '/design' },
  { label: 'Innovation', href: '/innovation' },
  { label: 'Motorsport', href: '/motorsport' },
  { label: 'News', href: '/news' },
];

export function Header() {
  const { pathname } = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const isActive = (href: string) =>
    pathname === href || (href === '/models' && pathname.startsWith('/models/'));

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled || mobileOpen
          ? 'bg-[#070708]/95 border-b border-white/10'
          : 'bg-gradient-to-b from-[#070708]/90 via-[#070708]/45 to-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <AppLink
          href="/"
          className="font-display text-2xl md:text-3xl font-bold uppercase tracking-[0.22em] text-white hover:text-[#E5A93C] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C]"
        >
          VALMORA
        </AppLink>

        {/* Zone 2: 5 clean single-line navigation links */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <AppLink
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`relative py-1 text-xs font-medium uppercase tracking-[0.16em] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5A93C] ${
                  active ? 'text-[#E5A93C]' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 bottom-0 h-[1.5px] bg-[#E5A93C] transition-transform duration-200 origin-left ${
                    active ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </AppLink>
            );
          })}
        </nav>

        {/* Zone 3: Single primary CTA + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <AppLink
            href="/contact"
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 bg-[#E5A93C] text-[#070708] text-xs font-semibold uppercase tracking-[0.15em] hover:bg-[#f0b94f] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            Private Enquiry
          </AppLink>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 border border-white/15 bg-[#121216] text-white hover:border-[#E5A93C] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-[#0a0a0c] border-t border-white/10 px-6 py-6 flex flex-col gap-2"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col">
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <AppLink
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`py-3.5 border-b border-white/10 font-display text-2xl uppercase tracking-[0.12em] flex items-center justify-between ${
                    active ? 'text-[#E5A93C]' : 'text-zinc-200'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-zinc-500">→</span>
                </AppLink>
              );
            })}
          </nav>

          <AppLink
            href="/contact"
            onClick={() => setMobileOpen(false)}
            className="mt-4 w-full py-3.5 px-5 bg-[#E5A93C] text-[#070708] text-center text-xs font-semibold uppercase tracking-[0.16em]"
          >
            Private Enquiry
          </AppLink>
        </div>
      )}
    </header>
  );
}
