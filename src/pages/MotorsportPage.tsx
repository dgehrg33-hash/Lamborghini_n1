import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../lib/data/vehicles';
import { AppLink } from '../lib/navigation/RouterContext';

const ENDURANCE_METRICS = [
  { label: '24H Imola Validation Distance', value: '4,820 km' },
  { label: 'Peak Lateral Acceleration', value: '2.45 G' },
  { label: 'Pit Refuel & Tire Cycle', value: '14.2 s' },
  { label: 'Downforce Efficiency Ratio', value: '4.1 : 1' },
];

export function MotorsportPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 pb-16 border-b border-white/10">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5A93C] mb-3">
          Squadra Corsa Valmora
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-white leading-none max-w-4xl">
          Proven in 24-Hour Endurance Competition
        </h1>
        <p className="mt-5 text-base md:text-lg text-zinc-300 max-w-2xl leading-relaxed">
          Every suspension kinematic and thermal cooling duct on our road cars originates directly
          inside the Valmora GT3 and Corsa V8 factory endurance program.
        </p>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 space-y-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 border border-white/10 overflow-hidden aspect-[16/9]">
            <img
              src={ASSETS.corsaV8}
              alt="Corsa V8 Twin-Turbo wind tunnel testing"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="lg:col-span-5 space-y-6">
            <h2 className="font-display text-3xl md:text-4xl uppercase text-white">
              Wind-Tunnel to Paddock Telemetry
            </h2>
            <p className="text-sm md:text-base text-zinc-300 leading-relaxed">
              With quick-release carbon clamshells, pneumatic onboard air jacks, and telemetry-linked
              pushrod dampers, the Corsa V8 platform transitions seamlessly between customer track
              days and FIA GT endurance homologation.
            </p>
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-white/10">
              {ENDURANCE_METRICS.map((m) => (
                <div key={m.label}>
                  <div className="font-mono text-[11px] uppercase text-zinc-400">{m.label}</div>
                  <div className="font-display text-2xl md:text-3xl text-white tabular-nums mt-1">
                    {m.value}
                  </div>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <AppLink
                href="/models/corsa-v8-evo"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#E5A93C] text-[#070708] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#f0b94f] transition-colors"
              >
                <span>Explore Corsa V8 Twin-Turbo</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
