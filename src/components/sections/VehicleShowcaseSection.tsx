import { ArrowRight } from 'lucide-react';
import { VEHICLES } from '../../lib/data/vehicles';
import { AppLink } from '../../lib/navigation/RouterContext';

export function VehicleShowcaseSection() {
  const [flagship, ...secondary] = VEHICLES;

  return (
    <section className="bg-[#070708] py-20 md:py-28 px-6 md:px-12">
      <div className="max-w-[1440px] mx-auto">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10 border-b border-white/10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5A93C] mb-3">
              02 · Model Range
            </p>
            <h2 className="font-display text-4xl md:text-6xl font-bold uppercase tracking-tight text-white leading-none">
              Three Expressions of Velocity
            </h2>
          </div>
          <AppLink
            href="/models"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-zinc-300 hover:text-[#E5A93C] transition-colors whitespace-nowrap"
          >
            <span>View Full Lineup</span>
            <ArrowRight className="w-4 h-4" />
          </AppLink>
        </div>

        {/* Asymmetric Editorial Grid: Full-width Flagship + 2-column Track & Open Cockpit */}
        <div className="mt-12 space-y-10">
          {/* Flagship Featured Card */}
          <article className="group grid grid-cols-1 lg:grid-cols-12 border border-white/10 bg-[#0d0e11] overflow-hidden">
            <div className="lg:col-span-7 relative aspect-[16/9] lg:aspect-auto lg:min-h-[420px] overflow-hidden bg-[#111216]">
              <img
                src={flagship.heroImage}
                alt={flagship.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0d0e11]/70 via-transparent to-transparent"
              />
            </div>

            <div className="lg:col-span-5 p-8 md:p-10 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-zinc-400">
                  <span>{flagship.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{flagship.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#E5A93C]">{flagship.basePrice}</span>
                </div>
                <h3 className="mt-3 font-display text-3xl md:text-5xl font-bold uppercase text-white">
                  {flagship.name}
                </h3>
                <p className="mt-3 text-sm md:text-base text-zinc-300 leading-relaxed">
                  {flagship.shortDescription}
                </p>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-5">
                  <div>
                    <div className="font-mono text-[11px] uppercase text-zinc-500">Power</div>
                    <div className="font-display text-xl md:text-2xl text-white tabular-nums">
                      {flagship.horsepower}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase text-zinc-500">0–100</div>
                    <div className="font-display text-xl md:text-2xl text-white tabular-nums">
                      {flagship.acceleration}
                    </div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase text-zinc-500">V-Max</div>
                    <div className="font-display text-xl md:text-2xl text-white tabular-nums">
                      {flagship.topSpeed}
                    </div>
                  </div>
                </div>

                <AppLink
                  href={`/models/${flagship.slug}`}
                  className="inline-flex items-center justify-between w-full px-5 py-3.5 bg-[#15161b] border border-white/15 text-xs font-mono uppercase tracking-[0.18em] text-white group-hover:border-[#E5A93C] group-hover:text-[#E5A93C] transition-colors"
                >
                  <span>Explore {flagship.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </AppLink>
              </div>
            </div>
          </article>

          {/* Secondary Two-Column Models */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {secondary.map((car) => (
              <article
                key={car.slug}
                className="group border border-white/10 bg-[#0d0e11] flex flex-col justify-between overflow-hidden"
              >
                <div>
                  <div className="relative aspect-[16/9] overflow-hidden bg-[#111216]">
                    <img
                      src={car.heroImage}
                      alt={car.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-7 md:p-8">
                    <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-zinc-400">
                      <span>{car.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{car.year}</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#E5A93C]">{car.basePrice}</span>
                    </div>
                    <h3 className="mt-2.5 font-display text-3xl font-bold uppercase text-white">
                      {car.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                      {car.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-7 md:px-8 pb-7 md:pb-8 space-y-5">
                  <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-4">
                    <div>
                      <div className="font-mono text-[11px] uppercase text-zinc-500">Power</div>
                      <div className="font-display text-xl text-white tabular-nums">
                        {car.horsepower}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase text-zinc-500">0–100</div>
                      <div className="font-display text-xl text-white tabular-nums">
                        {car.acceleration}
                      </div>
                    </div>
                    <div>
                      <div className="font-mono text-[11px] uppercase text-zinc-500">Dry Mass</div>
                      <div className="font-display text-xl text-white tabular-nums">
                        {car.dryWeight}
                      </div>
                    </div>
                  </div>

                  <AppLink
                    href={`/models/${car.slug}`}
                    className="inline-flex items-center justify-between w-full px-5 py-3 bg-[#15161b] border border-white/15 text-xs font-mono uppercase tracking-[0.18em] text-white group-hover:border-[#E5A93C] group-hover:text-[#E5A93C] transition-colors"
                  >
                    <span>Explore {car.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </AppLink>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
