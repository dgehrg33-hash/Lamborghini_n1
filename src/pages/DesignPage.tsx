import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../lib/data/vehicles';
import { AppLink } from '../lib/navigation/RouterContext';

const DESIGN_PILLARS = [
  {
    index: '01',
    title: 'The Wedge Tension Line',
    copy: 'Drawn in a single unbroken vector from front splitter tip to rear deck tail, eliminating ornamental chrome or superfluous surfacing.',
  },
  {
    index: '02',
    title: 'Hexagonal Acoustic & Aero Ducts',
    copy: 'Every hexagonal intake aperture serves thermal extraction or boundary-layer pressure relief—never decorative styling.',
  },
  {
    index: '03',
    title: 'Ad Personam Forged Materials',
    copy: 'Clients commission custom carbon tint weaves, vegetable-tanned saddle hides, and machined bronze billet controls.',
  },
];

export function DesignPage() {
  return (
    <div className="pt-28 pb-24">
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 pb-16 border-b border-white/10">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5A93C] mb-3">
          Centro Stile Valmora
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-white leading-none max-w-4xl">
          Form Follows Airflow and Emotional Tension
        </h1>
        <p className="mt-5 text-base md:text-lg text-zinc-300 max-w-2xl leading-relaxed">
          Our design language merges Italian wedge proportion with aeronautical carbon surface
          engineering—creating silhouettes immediately recognizable from 200 meters away.
        </p>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 border border-white/10 overflow-hidden aspect-[16/9]">
          <img
            src={ASSETS.barchettaSpyder}
            alt="Barchetta V12 Aperta architectural side silhouette"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="lg:col-span-5 space-y-8">
          {DESIGN_PILLARS.map((pillar) => (
            <div key={pillar.index} className="border-b border-white/10 pb-6 last:border-b-0">
              <span className="font-mono text-xs text-[#E5A93C] tracking-widest">
                {pillar.index}
              </span>
              <h2 className="mt-1 font-display text-2xl md:text-3xl uppercase text-white">
                {pillar.title}
              </h2>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">{pillar.copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="max-w-[1440px] mx-auto px-6 md:px-12 pt-8">
        <div className="border border-white/10 bg-[#0d0e11] grid grid-cols-1 md:grid-cols-12 overflow-hidden">
          <div className="md:col-span-6 p-8 md:p-12 flex flex-col justify-between gap-6">
            <div>
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5A93C]">
                Interactive Materiality
              </span>
              <h2 className="mt-2 font-display text-3xl md:text-4xl uppercase text-white">
                Inspect Paint Finishes &amp; Carbon Surfaces in 3D
              </h2>
              <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                Switch between satin Grigio Titans, Giallo Valmora, Nero Nemesis matte, Rosso
                Efesto, and Verde Selvans in our real-time WebGL lighting studio.
              </p>
            </div>
            <div>
              <AppLink
                href="/#showroom-3d"
                className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#E5A93C] text-[#070708] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#f0b94f] transition-colors"
              >
                <span>Open 3D Configurator</span>
                <ArrowRight className="w-4 h-4" />
              </AppLink>
            </div>
          </div>
          <div className="md:col-span-6 aspect-[4/3]">
            <img
              src={ASSETS.carbonCraft}
              alt="Ad Personam interior materials detail"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
