import { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { VEHICLES } from '../lib/data/vehicles';
import { AppLink } from '../lib/navigation/RouterContext';

interface ModelDetailPageProps {
  slug: string;
}

export function ModelDetailPage({ slug }: ModelDetailPageProps) {
  const vehicle = VEHICLES.find((v) => v.slug === slug) ?? VEHICLES[0];
  const related = VEHICLES.filter((v) => v.slug !== vehicle.slug);
  const [selectedImage, setSelectedImage] = useState(vehicle.galleryImages[0]);

  useEffect(() => {
    setSelectedImage(vehicle.galleryImages[0]);
    document.title = `${vehicle.name} — Automobili Valmora`;
  }, [vehicle]);

  return (
    <div className="bg-[#070708]">
      {/* Model Hero Visual */}
      <section className="relative min-h-[75vh] flex items-end pt-28 pb-16 px-6 md:px-12 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={vehicle.heroImage}
            alt={vehicle.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#070708] via-[#070708]/50 to-[#070708]/75"
          />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto w-full">
          <AppLink
            href="/models"
            className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-zinc-300 hover:text-[#E5A93C] mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to All Models</span>
          </AppLink>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-[#E5A93C] mb-3">
                <span>{vehicle.category}</span>
                <span aria-hidden="true">·</span>
                <span>{vehicle.basePrice}</span>
              </div>
              <h1 className="font-display text-5xl sm:text-7xl lg:text-8xl font-bold uppercase tracking-tight text-white leading-none">
                {vehicle.name}
              </h1>
              <p className="mt-3 text-base md:text-lg text-zinc-300 max-w-2xl">
                {vehicle.subtitle}
              </p>
            </div>

            <AppLink
              href={`/contact?model=${encodeURIComponent(vehicle.name)}`}
              className="inline-flex items-center gap-3 px-7 py-4 bg-[#E5A93C] text-[#070708] text-xs font-semibold uppercase tracking-[0.18em] hover:bg-[#f0b94f] transition-colors whitespace-nowrap shrink-0 self-start lg:self-end"
            >
              <span>Enquire About {vehicle.name}</span>
              <ArrowRight className="w-4 h-4" />
            </AppLink>
          </div>
        </div>
      </section>

      {/* Telemetry Strip */}
      <section className="border-y border-white/10 bg-[#0c0d10]">
        <div className="max-w-[1440px] mx-auto px-6 md:px-12 grid grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
          {vehicle.telemetry.map((m) => (
            <div key={m.label} className="py-8 sm:px-6 first:pl-0">
              <div className="font-mono text-xs uppercase tracking-[0.16em] text-zinc-400">
                {m.label}
              </div>
              <div className="font-display text-4xl md:text-5xl font-bold text-white tabular-nums mt-1">
                {m.value} <span className="text-xl text-[#E5A93C]">{m.unit}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Overview & Design Story */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-20 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-display text-3xl md:text-4xl uppercase text-white">
            Architecture &amp; Engineering Overview
          </h2>
          <p className="text-base leading-relaxed text-zinc-300">{vehicle.overview}</p>
        </div>
        <div className="lg:col-span-6 space-y-6">
          <h2 className="font-display text-3xl md:text-4xl uppercase text-white">
            Aerodynamic Form Language
          </h2>
          <p className="text-base leading-relaxed text-zinc-300">{vehicle.designStory}</p>
        </div>
      </section>

      {/* Interactive Gallery */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 pb-20">
        <h2 className="font-display text-3xl md:text-4xl uppercase text-white mb-6">
          Studio Gallery
        </h2>
        <div className="border border-white/10 bg-[#0d0e11] overflow-hidden aspect-[16/9]">
          <img
            src={selectedImage}
            alt={`${vehicle.name} gallery view`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-4">
          {vehicle.galleryImages.map((img, idx) => {
            const active = selectedImage === img;
            return (
              <button
                key={img}
                type="button"
                onClick={() => setSelectedImage(img)}
                aria-label={`Select gallery view ${idx + 1}`}
                className={`relative aspect-[16/9] overflow-hidden border transition-opacity cursor-pointer ${
                  active ? 'border-[#E5A93C] opacity-100' : 'border-white/15 opacity-55 hover:opacity-90'
                }`}
              >
                <img
                  src={img}
                  alt={`${vehicle.name} thumbnail ${idx + 1}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </button>
            );
          })}
        </div>
      </section>

      {/* Technical Specifications Table */}
      <section className="border-t border-white/10 bg-[#0b0c0f] py-20 px-6 md:px-12">
        <div className="max-w-[1440px] mx-auto">
          <h2 className="font-display text-3xl md:text-5xl uppercase text-white mb-10">
            Technical Specifications
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            {vehicle.specs.map((group) => (
              <div key={group.category} className="border border-white/10 bg-[#070708] p-8">
                <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-[#E5A93C] pb-4 border-b border-white/10">
                  {group.category}
                </h3>
                <dl className="divide-y divide-white/10">
                  {group.items.map((row) => (
                    <div
                      key={row.label}
                      className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2"
                    >
                      <dt className="text-sm text-zinc-400">{row.label}</dt>
                      <dd className="text-sm font-mono text-white tabular-nums sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related Models */}
      <section className="max-w-[1440px] mx-auto px-6 md:px-12 py-20">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-display text-3xl md:text-4xl uppercase text-white">
            Related Vehicles
          </h2>
          <AppLink
            href="/models"
            className="font-mono text-xs uppercase tracking-[0.16em] text-[#E5A93C] hover:text-white"
          >
            Full Lineup →
          </AppLink>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {related.map((item) => (
            <article
              key={item.slug}
              className="group border border-white/10 bg-[#0d0e11] overflow-hidden"
            >
              <div className="aspect-[16/9] overflow-hidden">
                <img
                  src={item.heroImage}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-7 flex items-center justify-between gap-4">
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                    {item.category} · {item.horsepower}
                  </div>
                  <h3 className="font-display text-2xl uppercase text-white mt-1">
                    {item.name}
                  </h3>
                </div>
                <AppLink
                  href={`/models/${item.slug}`}
                  className="px-4 py-2.5 border border-white/20 text-xs font-mono uppercase tracking-wider text-white group-hover:border-[#E5A93C] group-hover:text-[#E5A93C] transition-colors whitespace-nowrap"
                >
                  View Model
                </AppLink>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
