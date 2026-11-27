import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../lib/data/vehicles';
import { AppLink } from '../lib/navigation/RouterContext';

const INNOVATION_SYSTEMS = [
  {
    code: 'SYS-01',
    title: 'Triple Axial-Flux E-Drive',
    metric: '18.5 kg per motor · 110 kW peak',
    body: 'Twin oil-cooled front axial-flux motors eliminate mechanical differential weight while delivering instant torque vectoring across left and right front wheels.',
  },
  {
    code: 'SYS-02',
    title: 'Carbon Monofuselage',
    metric: '40,000 Nm/deg torsional rigidity',
    body: 'Single-piece pre-preg carbon front cone and forged composite rocker arms absorb impact energy twice as efficiently as welded aluminum structures.',
  },
  {
    code: 'SYS-03',
    title: 'Central Tunnel Li-Ion Pack',
    metric: '3.8 kWh · 4,500 W/kg specific power',
    body: 'Housed inside the structural central spine to preserve razor-sharp mid-engine polar moment of inertia and recharge via regenerative braking in 6 minutes.',
  },
];

export function InnovationPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 pb-16 border-b border-white/10">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5A93C] mb-3">
          Sant’Agata R&amp;D Division
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-white leading-none max-w-4xl">
          Electrified Precision. Unbroken V12 Heritage.
        </h1>
        <p className="mt-5 text-base md:text-lg text-zinc-300 max-w-2xl leading-relaxed">
          Hybridization at Automobili Valmora exists for one mandate: sharper transient throttle
          response, higher cornering velocity, and lighter composite architecture.
        </p>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-16">
        <div className="relative aspect-[16/9] border border-white/10 overflow-hidden mb-14">
          <img
            src={ASSETS.heroFlagship}
            alt="Valmora V12 Stradale aerodynamic pavilion study"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#070708] via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
            <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5A93C]">
              Active Thermal &amp; Aero Vectoring
            </span>
            <p className="font-display text-3xl md:text-4xl uppercase text-white mt-1">
              1,000 Hz Predictive Chassis Control
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {INNOVATION_SYSTEMS.map((sys) => (
            <div key={sys.code} className="border border-white/10 bg-[#0d0e11] p-8 flex flex-col justify-between gap-6">
              <div>
                <span className="font-mono text-xs uppercase tracking-widest text-[#E5A93C]">
                  {sys.code}
                </span>
                <h2 className="mt-2 font-display text-3xl uppercase text-white">{sys.title}</h2>
                <p className="mt-3 text-sm text-zinc-300 leading-relaxed">{sys.body}</p>
              </div>
              <div className="border-t border-white/10 pt-4 font-mono text-xs text-zinc-400 tabular-nums">
                {sys.metric}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <AppLink
            href="/#showroom-3d"
            className="inline-flex items-center gap-3 px-7 py-4 bg-[#E5A93C] text-[#070708] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#f0b94f] transition-colors"
          >
            <span>Inspect Active Aero in 3D</span>
            <ArrowRight className="w-4 h-4" />
          </AppLink>
        </div>
      </section>
    </div>
  );
}
