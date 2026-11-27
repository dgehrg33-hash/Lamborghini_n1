import { useMemo } from 'react';
import { ContactForm } from '../components/forms/ContactForm';
import { VEHICLES } from '../lib/data/vehicles';

export function ContactPage() {
  const defaultModel = useMemo(() => {
    if (typeof window === 'undefined') return undefined;
    const params = new URLSearchParams(window.location.search);
    const candidate = params.get('model');
    if (candidate && VEHICLES.some((v) => v.name === candidate)) {
      return candidate;
    }
    return undefined;
  }, []);

  return (
    <div className="pt-28 pb-24 px-6 md:px-12 max-w-[1440px] mx-auto">
      <div className="border-b border-white/10 pb-10">
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E5A93C] mb-3">
          Private Client Concierge
        </p>
        <h1 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight text-white leading-none">
          Atelier &amp; Commission Enquiries
        </h1>
        <p className="mt-4 text-base text-zinc-300 max-w-2xl leading-relaxed">
          Connect directly with our Sant’Agata and Modena commissioning specialists for build-slot
          availability, Ad Personam trim previews, and private track experiences.
        </p>
      </div>

      <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-4 space-y-8">
          <div className="border border-white/10 bg-[#0d0e11] p-7 space-y-5">
            <div>
              <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#E5A93C]">
                Sant’Agata / Modena Atelier
              </span>
              <h2 className="mt-1 font-display text-2xl uppercase text-white">
                Studio Coordinates
              </h2>
              <p className="mt-2 text-sm text-zinc-300 leading-relaxed">
                Via Emilia Est 1163, 41122 Modena MO, Italy
              </p>
            </div>

            <div className="border-t border-white/10 pt-4 space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-zinc-400">Mon – Fri</span>
                <span className="font-mono text-white tabular-nums">09:00 – 18:30 CET</span>
              </div>
              <div className="flex justify-between">
                <span className="text-zinc-400">Saturday</span>
                <span className="font-mono text-white tabular-nums">By Appointment</span>
              </div>
            </div>

            <div className="border-t border-white/10 pt-4 text-xs text-zinc-400 leading-relaxed">
              All enquiries are validated and logged server-side via <code className="text-zinc-200">POST /api/contact</code>.
              Optional Supabase persistence and email dispatch activate automatically when credentials
              are configured.
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <ContactForm defaultModel={defaultModel} />
        </div>
      </div>
    </div>
  );
}
