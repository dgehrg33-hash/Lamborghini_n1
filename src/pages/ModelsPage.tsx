import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { VEHICLES } from '../lib/data/vehicles';
import { AppLink } from '../lib/navigation/RouterContext';
import { VehicleCategory } from '../types/automotive';

const CATEGORIES: ('All' | VehicleCategory)[] = [
  'All',
  'V12 Hybrid',
  'Track Series',
  'Open Cockpit',
];

export function ModelsPage() {
  const [filter, setFilter] = useState<'All' | VehicleCategory>('All');

  const filtered =
    filter === 'All' ? VEHICLES : VEHICLES.filter((v) => v.category === filter);

  return (
    <div className="pt-28 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="border-b border-white/10 pb-10 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5A93C] mb-3">
            Vehicle Lineup · 2026 Collection
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-white leading-none">
            Precision Models
          </h1>
          <p className="mt-4 text-base text-zinc-400 max-w-2xl">
            From road-homologated V12 hybrid architecture to track-bred flat-plane V8 aerodynamics
            and limited-run open-cockpit speedsters.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter models by powertrain category"
          className="flex items-center gap-1.5 flex-wrap bg-[#111216] p-1.5 border border-white/10"
        >
          {CATEGORIES.map((cat) => {
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs font-mono uppercase tracking-[0.14em] transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#E5A93C] text-[#070708] font-semibold'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* Filtered Vehicle Grid */}
      <div className="mt-12 grid grid-cols-1 gap-10">
        {filtered.map((car) => (
          <article
            key={car.slug}
            className="group grid grid-cols-1 lg:grid-cols-12 border border-white/10 bg-[#0d0e11] overflow-hidden"
          >
            <div className="lg:col-span-6 relative aspect-[16/9] lg:aspect-auto lg:min-h-[380px] overflow-hidden bg-[#111216]">
              <img
                src={car.heroImage}
                alt={car.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>

            <div className="lg:col-span-6 p-8 md:p-10 flex flex-col justify-between gap-8">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-[0.15em] text-zinc-400">
                  <span>{car.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{car.powertrain}</span>
                </div>
                <h2 className="mt-3 font-display text-4xl md:text-5xl font-bold uppercase text-white">
                  {car.name}
                </h2>
                <p className="mt-3 text-sm md:text-base text-zinc-300 leading-relaxed">
                  {car.overview}
                </p>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 border-t border-white/10 pt-5">
                  {car.telemetry.map((m) => (
                    <div key={m.label}>
                      <div className="font-mono text-[11px] uppercase text-zinc-500">
                        {m.label}
                      </div>
                      <div className="font-display text-2xl text-white tabular-nums mt-0.5">
                        {m.value} <span className="text-sm text-[#E5A93C]">{m.unit}</span>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <AppLink
                    href={`/models/${car.slug}`}
                    className="inline-flex items-center gap-2.5 px-6 py-3.5 bg-[#E5A93C] text-[#070708] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#f0b94f] transition-colors whitespace-nowrap"
                  >
                    <span>Explore Specifications</span>
                    <ArrowRight className="w-4 h-4" />
                  </AppLink>
                  <AppLink
                    href="/#showroom-3d"
                    className="inline-flex items-center gap-2 px-5 py-3.5 border border-white/15 text-xs font-mono uppercase tracking-[0.16em] text-zinc-200 hover:border-[#E5A93C] hover:text-[#E5A93C] transition-colors whitespace-nowrap"
                  >
                    <span>Open 3D View</span>
                  </AppLink>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
