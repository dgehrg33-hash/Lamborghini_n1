import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { STORY_CHAPTERS } from '../../lib/data/vehicles';

gsap.registerPlugin(ScrollTrigger);

export function ScrollStorySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const triggerRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [scrollRatio, setScrollRatio] = useState(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !triggerRef.current) return;

    const mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', () => {
      const st = ScrollTrigger.create({
        trigger: triggerRef.current,
        start: 'top top',
        end: '+=2400',
        pin: true,
        scrub: 0.6,
        onUpdate: (self) => {
          const p = self.progress;
          setScrollRatio(p);
          const idx = Math.min(
            STORY_CHAPTERS.length - 1,
            Math.floor(p * STORY_CHAPTERS.length)
          );
          setActiveIndex(idx);
        },
      });
      return () => st.kill();
    });

    return () => mm.revert();
  }, []);

  const current = STORY_CHAPTERS[activeIndex] ?? STORY_CHAPTERS[0];

  return (
    <section ref={sectionRef} className="bg-[#0a0b0e] border-y border-white/10">
      {/* Desktop Pinned Scrolltide-Inspired Choreography */}
      <div
        ref={triggerRef}
        className="hidden lg:grid grid-cols-12 min-h-screen max-w-[1440px] mx-auto px-12 py-24 items-center gap-12"
      >
        {/* Left Narrative Column */}
        <div className="col-span-5 flex flex-col justify-between h-[560px]">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5A93C] mb-3">
              03 · Aerodynamic Narrative
            </p>
            <h2 className="font-display text-5xl font-bold uppercase tracking-tight text-white leading-none">
              Engineered in Motion
            </h2>

            {/* Chapter Progress Tabs (also directly clickable) */}
            <div className="mt-8 space-y-2">
              {STORY_CHAPTERS.map((ch, idx) => {
                const active = idx === activeIndex;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className={`w-full text-left px-4 py-3 border transition-colors cursor-pointer flex items-center justify-between ${
                      active
                        ? 'bg-[#14151a] border-[#E5A93C]/70 text-white'
                        : 'bg-transparent border-white/10 text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    <span className="font-display text-lg uppercase tracking-wider">
                      {ch.index}. {ch.title}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-widest">
                      {ch.metricValue}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Chapter Copy + Scrub Bar */}
          <div className="border-t border-white/10 pt-6">
            <div className="flex items-center justify-between text-xs font-mono uppercase tracking-widest text-[#E5A93C] mb-2">
              <span>{current.subtitle}</span>
              <span className="tabular-nums">{Math.round(scrollRatio * 100)}%</span>
            </div>
            <p className="text-sm leading-relaxed text-zinc-300">{current.description}</p>
            <div className="mt-5 h-[2px] w-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#E5A93C] transition-transform duration-150 origin-left"
                style={{
                  transform: `scaleX(${Math.max(0.08, scrollRatio || (activeIndex + 1) / STORY_CHAPTERS.length)})`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Right Layered Parallax Visual Stage */}
        <div className="col-span-7 relative h-[580px] border border-white/10 bg-[#070708] overflow-hidden">
          {STORY_CHAPTERS.map((ch, idx) => {
            const active = idx === activeIndex;
            return (
              <div
                key={ch.id}
                aria-hidden={!active}
                className={`absolute inset-0 transition-all duration-700 ease-out ${
                  active ? 'opacity-100 scale-100' : 'opacity-0 scale-105 pointer-events-none'
                }`}
              >
                <img
                  src={ch.image}
                  alt={ch.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#070708] via-black/25 to-transparent"
                />
                <div className="absolute bottom-8 left-8 right-8 flex items-end justify-between">
                  <div>
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5A93C]">
                      {ch.metricLabel}
                    </span>
                    <div className="font-display text-4xl font-bold uppercase text-white mt-1 tabular-nums">
                      {ch.metricValue}
                    </div>
                  </div>
                  <span className="font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
                    Chapter {ch.index} / 04
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile & Tablet Clean Stacked Choreography */}
      <div className="lg:hidden px-6 py-16 space-y-10">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5A93C] mb-2">
            03 · Aerodynamic Narrative
          </p>
          <h2 className="font-display text-4xl font-bold uppercase text-white">
            Engineered in Motion
          </h2>
        </div>

        <div className="space-y-8">
          {STORY_CHAPTERS.map((ch) => (
            <article key={ch.id} className="border border-white/10 bg-[#0d0e11] overflow-hidden">
              <div className="relative aspect-[16/9]">
                <img
                  src={ch.image}
                  alt={ch.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between text-xs font-mono uppercase tracking-wider text-[#E5A93C]">
                  <span>
                    {ch.index} · {ch.subtitle}
                  </span>
                  <span className="tabular-nums">{ch.metricValue}</span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold uppercase text-white">
                  {ch.title}
                </h3>
                <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{ch.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
