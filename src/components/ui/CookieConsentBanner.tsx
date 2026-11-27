import { X } from 'lucide-react';

interface CookieConsentBannerProps {
  visible: boolean;
  onSaveConsent: (mode: 'all' | 'essential') => void;
  onDismiss: () => void;
}

export function CookieConsentBanner({
  visible,
  onSaveConsent,
  onDismiss,
}: CookieConsentBannerProps) {
  if (!visible) return null;

  return (
    <aside
      role="dialog"
      aria-label="Privacy and cookie preferences"
      className="fixed bottom-4 right-4 left-4 sm:left-auto sm:max-w-md z-40 bg-[#111216] border border-white/15 p-5 shadow-2xl"
    >
      <div className="flex items-start justify-between gap-4">
        <h3 className="font-display text-lg uppercase tracking-wider text-white">
          Privacy &amp; Telemetry Preferences
        </h3>
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss cookie notice"
          className="text-zinc-400 hover:text-white transition-colors cursor-pointer p-1"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
      <p className="mt-2 text-xs leading-relaxed text-zinc-400">
        We store only essential local preferences to remember your 3D graphics settings and private
        enquiry state. No third-party advertising trackers are active.
      </p>
      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={() => onSaveConsent('all')}
          className="px-4 py-2 bg-[#E5A93C] text-[#070708] text-xs font-semibold uppercase tracking-wider hover:bg-[#f0b94f] transition-colors cursor-pointer whitespace-nowrap"
        >
          Accept Preferences
        </button>
        <button
          type="button"
          onClick={() => onSaveConsent('essential')}
          className="px-4 py-2 bg-transparent border border-white/20 text-zinc-200 text-xs font-medium uppercase tracking-wider hover:border-white/50 transition-colors cursor-pointer whitespace-nowrap"
        >
          Essential Only
        </button>
      </div>
    </aside>
  );
}
