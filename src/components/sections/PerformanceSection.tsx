import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TELEMETRY_ITEMS = [
  {
    label: 'Combined System Output',
    target: 1015,
    suffix: ' CV',
    detail: '6.5L V12 + 3 Axial-Flux E-Motors',
  },
  {
    label: '0–100 km/h Acceleration',
    target: 2.5,
    decimals: 1,
    suffix: ' s',
    detail: 'Launch-controlled AWD torque vectoring',
  },
  {
    label: 'Engine Redline',
    target: 9500,
    suffix: ' RPM',
    detail: 'Dry-sump naturally aspirated V12',
  },
  {
    label: 'Monofuselage Rigidity',
    target: 40000,
    suffix: ' Nm/deg',
    detail: 'Pre-preg forged carbon aerospace tub',
  },
];

export function PerformanceSection() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const counters = gsap.utils.toArray<HTMLElement>('.telemetry-counter');
      counters.forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const decimals = Number(el.dataset.decimals || 0);
        const suffix = el.dataset.suffix || '';
        const obj = { value: 0 };

        gsap.to(obj, {
          value: target,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            const formatted =
              decimals > 0
                ? obj.value.toFixed(decimals)
                : Math.round(obj.value).toLocaleString('en-US');
            el.textContent = `${formatted}${suffix}`;
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="bg-[#070708] py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        <div className="max-w-3xl mb-14">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5A93C] mb-3">
            04 · Performance &amp; Engineering
          </p>
          <h2
            className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight text-white leading-none"
            style={{ textWrap: 'balance' }}
          >
            Verified Telemetry Without Compromise
          </h2>
          <p className="mt-4 text-base text-zinc-400 leading-relaxed">
            Every mechanical threshold is validated in high-speed oval endurance testing and
            full-scale computational fluid dynamics.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-white/10">
          {TELEMETRY_ITEMS.map((item) => {
            const initialFormatted = item.decimals
              ? item.target.toFixed(item.decimals)
              : item.target.toLocaleString('en-US');
            return (
              <div
                key={item.label}
                className="p-8 border-r border-b border-white/10 bg-[#0b0c0f] flex flex-col justify-between gap-6"
              >
                <span className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
                  {item.label}
                </span>
                <div>
                  <div
                    className="telemetry-counter font-display text-5xl md:text-6xl font-bold text-white tabular-nums"
                    data-target={item.target}
                    data-decimals={item.decimals ?? 0}
                    data-suffix={item.suffix}
                  >
                    {initialFormatted}
                    {item.suffix}
                  </div>
                  <p className="mt-3 text-xs text-zinc-400 leading-relaxed">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
