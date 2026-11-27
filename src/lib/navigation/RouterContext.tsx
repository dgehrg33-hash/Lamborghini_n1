import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface RouterContextValue {
  pathname: string;
  navigate: (to: string) => void;
  scrollToTop: () => void;
}

const RouterContext = createContext<RouterContextValue>({
  pathname: '/',
  navigate: () => {},
  scrollToTop: () => {},
});

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Automobili Valmora — Sculpted Velocity & 3D Hypercar Atelier',
  '/models': 'Models Lineup — Automobili Valmora',
  '/design': 'Design Philosophy — Automobili Valmora',
  '/innovation': 'Engineering & Hybrid Innovation — Automobili Valmora',
  '/motorsport': 'Squadra Corsa Motorsport — Automobili Valmora',
  '/news': 'Editorial Journal & Releases — Automobili Valmora',
  '/contact': 'Private Commission Enquiry — Automobili Valmora',
};

export function RouterProvider({ children }: { children: React.ReactNode }) {
  const [pathname, setPathname] = useState<string>(() => {
    if (typeof window === 'undefined') return '/';
    return window.location.pathname || '/';
  });
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setPathname(window.location.pathname || '/');
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.title = ROUTE_TITLES[pathname] ?? 'Automobili Valmora';
    ScrollTrigger.refresh();
  }, [pathname]);

  const scrollToTop = () => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const navigate = (to: string) => {
    if (to.startsWith('#')) {
      const target = document.querySelector(to);
      if (target) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(target as HTMLElement);
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
      return;
    }

    const [cleanPath, hash] = to.split('#');
    const nextPath = cleanPath || '/';

    if (nextPath !== pathname) {
      window.history.pushState({}, '', to);
      setPathname(nextPath);
      if (!hash) {
        scrollToTop();
      }
    } else if (hash) {
      const el = document.getElementById(hash);
      if (el) {
        if (lenisRef.current) {
          lenisRef.current.scrollTo(el);
        } else {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }
    } else {
      scrollToTop();
    }

    if (hash && nextPath !== pathname) {
      requestAnimationFrame(() => {
        setTimeout(() => {
          const el = document.getElementById(hash);
          el?.scrollIntoView({ behavior: 'smooth' });
        }, 80);
      });
    }
  };

  return (
    <RouterContext.Provider value={{ pathname, navigate, scrollToTop }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  return useContext(RouterContext);
}

export function AppLink({
  href,
  children,
  className = '',
  onClick,
  ...rest
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const { navigate } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (
      href.startsWith('http://') ||
      href.startsWith('https://') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:')
    ) {
      onClick?.(e);
      return;
    }
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    onClick?.(e);
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} className={className} {...rest}>
      {children}
    </a>
  );
}
