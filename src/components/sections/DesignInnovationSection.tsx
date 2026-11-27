import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../../lib/data/vehicles';
import { AppLink } from '../../lib/navigation/RouterContext';

export function DesignInnovationSection() {
  return (
    <section className="bg-[#0b0c0f] border-t border-white/10 py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
        {/* Left Macro Craftsmanship Visual */}
        <div className="lg:col-span-6 relative min-h-[380px] border border-white/10 overflow-hidden bg-[#111216]">
          <img
            src={ASSETS.carbonCraft}
            alt="Forged carbon monocoque sill, Alcantara trim, and machined ignition switch"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0b0c0f]/80 via-transparent to-transparent"
          />
          <div className="absolute bottom-6 left-6 right-6">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E5A93C]">
              Ad Personam Materials Lab
            </span>
            <p className="mt-1 text-sm text-zinc-200">
              Hand-laid pre-preg carbon weave paired with CNC-anodized titanium cockpit switchgear.
            </p>
          </div>
        </div>

        {/* Right Editorial Copy */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-8 py-2">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5A93C] mb-3">
              05 · Design &amp; Innovation
            </p>
            <h2
              className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight text-white leading-[0.96]"
              style={{ textWrap: 'balance' }}
            >
              Hexagonal Geometry Meets Aeronautic Carbon
            </h2>
            <p className="mt-5 text-base text-zinc-300 leading-relaxed">
              From the razor-edged Y-signature daylight blades to the exposed longitudinal engine
              spine, every crease directs airflow with sculptural discipline. Inside, the pilot
              commands a fighter-inspired cockpit clad in forged composite, Alcantara, and
              machined aluminum.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 border-t border-white/10 pt-8">
            <div>
              <h3 className="font-display text-2xl uppercase text-white">01. Y-Signature Aero</h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                Continuous tension lines guide air cleanly across the side intakes into twin rear
                cooling ducts.
              </p>
              <AppLink
                href="/design"
                className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#E5A93C] hover:text-white transition-colors"
              >
                <span>Explore Design</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </AppLink>
            </div>

            <div>
              <h3 className="font-display text-2xl uppercase text-white">02. Axial-Flux Drive</h3>
              <p className="mt-2 text-sm text-zinc-400 leading-relaxed">
                Three ultra-compact electric motors provide torque vectoring, reverse gear, and
                zero-emission city range.
              </p>
              <AppLink
                href="/innovation"
                className="mt-4 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[#E5A93C] hover:text-white transition-colors"
              >
                <span>Explore Innovation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </AppLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
