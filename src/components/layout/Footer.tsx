import { ArrowUpRight } from 'lucide-react';
import { AppLink } from '../../lib/navigation/RouterContext';
import { VEHICLES } from '../../lib/data/vehicles';

interface FooterProps {
  onOpenCookieSettings: () => void;
}

export function Footer({ onOpenCookieSettings }: FooterProps) {
  return (
    <footer className="bg-[#070708] border-t border-white/10 text-zinc-400">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-14 border-b border-white/10">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <AppLink
              href="/"
              className="font-display text-3xl font-bold uppercase tracking-[0.22em] text-white"
            >
              VALMORA
            </AppLink>
            <p className="mt-4 text-sm leading-relaxed text-zinc-400 max-w-md">
              Automobili Valmora is an independent automotive engineering and 3D digital showcase
              concept dedicated to carbon-monofuselage hypercars, high-revving powertrains, and
              scroll-choreographed industrial design.
            </p>
            <p className="mt-4 text-xs text-zinc-500 leading-relaxed max-w-md">
              Independence Notice: This project is an original conceptual portfolio experience and
              is not affiliated with, endorsed by, or an official website of Automobili Lamborghini
              S.p.A.
            </p>
          </div>

          {/* Models Links */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white mb-4">
              Models
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <AppLink href="/models" className="hover:text-[#E5A93C] transition-colors">
                  All Vehicles
                </AppLink>
              </li>
              {VEHICLES.map((v) => (
                <li key={v.slug}>
                  <AppLink
                    href={`/models/${v.slug}`}
                    className="hover:text-[#E5A93C] transition-colors"
                  >
                    {v.name}
                  </AppLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Atelier Links */}
          <div className="md:col-span-2">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white mb-4">
              Atelier
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <AppLink href="/design" className="hover:text-[#E5A93C] transition-colors">
                  Design Language
                </AppLink>
              </li>
              <li>
                <AppLink href="/innovation" className="hover:text-[#E5A93C] transition-colors">
                  Innovation Lab
                </AppLink>
              </li>
              <li>
                <AppLink href="/motorsport" className="hover:text-[#E5A93C] transition-colors">
                  Motorsport GT3
                </AppLink>
              </li>
              <li>
                <AppLink href="/news" className="hover:text-[#E5A93C] transition-colors">
                  Journal &amp; News
                </AppLink>
              </li>
            </ul>
          </div>

          {/* Contact & Channels */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-white mb-4">
              Private Client Desk
            </h3>
            <div className="space-y-2.5 text-sm">
              <p className="text-zinc-300">Via Emilia Est 1163 · Modena / Sant’Agata Studio</p>
              <p className="font-mono text-xs text-zinc-400">concierge@valmora-concept.studio</p>
              <div className="pt-2">
                <AppLink
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.15em] text-[#E5A93C] hover:text-white transition-colors"
                >
                  <span>Schedule Private Viewing</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </AppLink>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Preferences Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Automobili Valmora Concept. Independent Showcase.</p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={onOpenCookieSettings}
              className="hover:text-zinc-200 transition-colors cursor-pointer"
            >
              Cookie Preferences
            </button>
            <AppLink href="/contact" className="hover:text-zinc-200 transition-colors">
              Commission Terms
            </AppLink>
            <AppLink href="/#showroom-3d" className="hover:text-zinc-200 transition-colors">
              3D WebGL Configurator
            </AppLink>
          </div>
        </div>
      </div>
    </footer>
  );
}
