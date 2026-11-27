import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../../lib/data/vehicles';
import { AppLink } from '../../lib/navigation/RouterContext';

export function ExclusiveCtaSection() {
  return (
    <section className="relative py-28 md:py-36 px-6 md:px-12 overflow-hidden border-t border-white/10 bg-[#070708]">
      <div className="absolute inset-0">
        <img
          src={ASSETS.v12Stradale}
          alt="Valmora V12 Stradale alpine twilight drive"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/75 to-[#070708]"
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto text-center">
        <p className="font-mono text-xs uppercase tracking-[0.26em] text-[#E5A93C] mb-4">
          06 · Private Commissioning
        </p>
        <h2
          className="font-display text-4xl sm:text-6xl md:text-7xl font-bold uppercase tracking-tight text-white leading-[0.96]"
          style={{ textWrap: 'balance' }}
        >
          Configure Your Allocation With the Valmora Atelier
        </h2>
        <p className="mt-5 text-base md:text-lg text-zinc-300 max-w-2xl mx-auto leading-relaxed">
          Arrange a private specification briefing with our Sant’Agata studio engineers, select
          bespoke Ad Personam finishes, or reserve a track validation session.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
          <AppLink
            href="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-[#E5A93C] text-[#070708] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#f0b94f] transition-colors whitespace-nowrap"
          >
            <span>Request Private Consultation</span>
            <ArrowRight className="w-4 h-4" />
          </AppLink>
        </div>
      </div>
    </section>
  );
}
