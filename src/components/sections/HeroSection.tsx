import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowDown, ArrowRight } from 'lucide-react';
import { ASSETS } from '../../lib/data/vehicles';
import { AppLink } from '../../lib/navigation/RouterContext';

export function HeroSection() {
  const containerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !containerRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative w-full min-h-screen flex items-end pb-14 md:pb-24 pt-28 overflow-hidden bg-[#070708]"
    >
      {/* Full-Viewport Studio Flagship Visual */}
      <div className="absolute inset-0">
        <img
          src={ASSETS.heroFlagship}
          alt="Valmora V12 Stradale inside obsidian architectural pavilion"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/45 to-[#070708]/75"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#070708]/85 via-[#070708]/25 to-transparent"
        />
      </div>

      {/* Foreground Editorial Typography */}
      <div className="relative z-10 max-w-[1440px] mx-auto w-full px-6 md:px-12 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-10">
        <div className="max-w-3xl">
          <p className="hero-stagger font-mono text-xs uppercase tracking-[0.26em] text-[#E5A93C] mb-4">
            Flagship V12 Hybrid · Carbon Monofuselage
          </p>
          <h1
            className="hero-stagger font-display text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight text-white leading-[0.94]"
            style={{ textWrap: 'balance' }}
          >
            Sculpted Velocity.
            <br />
            Unfiltered V12 Power.
          </h1>
          <p className="hero-stagger mt-6 text-base md:text-lg text-zinc-300 max-w-xl leading-relaxed">
            1,015 CV naturally aspirated twelve-cylinder architecture fused with triple axial-flux
            electric drive and active aerodynamic choreography.
          </p>

          <div className="hero-stagger mt-8 flex flex-wrap items-center gap-4">
            <AppLink
              href="/#showroom-3d"
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#E5A93C] text-[#070708] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#f0b94f] transition-colors whitespace-nowrap"
            >
              <span>Enter 3D Showroom</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
            <AppLink
              href="/models"
              className="inline-flex items-center gap-2 px-6 py-4 border border-white/25 bg-black/35 text-white text-xs font-medium uppercase tracking-[0.18em] hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors whitespace-nowrap"
            >
              <span>Explore Lineup</span>
            </AppLink>
          </div>
        </div>

        {/* Right Telemetry Summary + Scroll Indicator */}
        <div className="hero-stagger flex lg:flex-col items-start lg:items-end justify-between gap-6 border-t lg:border-t-0 pt-6 lg:pt-0 border-white/15">
          <div className="grid grid-cols-3 gap-6 text-left lg:text-right">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                Output
              </div>
              <div className="font-display text-2xl md:text-3xl font-bold text-white tabular-nums mt-0.5">
                1,015 CV
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                0–100 km/h
              </div>
              <div className="font-display text-2xl md:text-3xl font-bold text-white tabular-nums mt-0.5">
                2.5 s
              </div>
            </div>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                Top Speed
              </div>
              <div className="font-display text-2xl md:text-3xl font-bold text-[#E5A93C] tabular-nums mt-0.5">
                350+ km/h
              </div>
            </div>
          </div>

          <a
            href="#showroom-3d"
            className="hidden lg:inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400 hover:text-white transition-colors"
          >
            <span>Scroll to Configure</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
