import { useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Lightbulb, RotateCcw } from 'lucide-react';
import { CAMERA_PRESETS, PAINT_FINISHES } from '../../lib/data/vehicles';
import { evaluateScrollChoreography } from '../../lib/three/scrollChoreography';
import { CameraPresetId, PaintFinish } from '../../types/automotive';
import { VehicleScene } from './VehicleScene';

export function ModelViewer() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [selectedFinish, setSelectedFinish] = useState<PaintFinish>(PAINT_FINISHES[0]);
  const [activePreset, setActivePreset] = useState<CameraPresetId | null>('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [explodeAmount, setExplodeAmount] = useState(0);
  const [headlightsOn, setHeadlightsOn] = useState(true);
  const [dockCollapsed, setDockCollapsed] = useState(false);

  // Sync scroll progress through the 3D showroom viewport
  useEffect(() => {
    const updateScroll = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = Math.max(1, rect.height - window.innerHeight * 0.45);
      const passed = Math.max(0, window.innerHeight * 0.55 - rect.top);
      const progress = Math.max(0, Math.min(1, passed / total));
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  // Keyboard shortcut 'H' to toggle Cinema / Zen mode
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.key.toLowerCase() === 'h' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA' &&
        document.activeElement?.tagName !== 'SELECT'
      ) {
        setDockCollapsed((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const choreo = evaluateScrollChoreography(scrollProgress);

  return (
    <section
      ref={sectionRef}
      id="showroom-3d"
      className="relative w-full h-[90vh] min-h-[640px] max-h-[960px] bg-[#070708] border-y border-white/10 overflow-hidden scroll-mt-16"
    >
      {/* Isolated 3D WebGL Canvas */}
      <VehicleScene
        paintFinish={selectedFinish}
        activePreset={activePreset}
        scrollProgress={scrollProgress}
        explodeAmount={explodeAmount}
        headlightsOn={headlightsOn}
        onUserOrbitStart={() => setActivePreset(null)}
      />

      {/* Top-Left Minimal Architectural HUD Header (Cleared below fixed 80px header) */}
      <div className="pointer-events-none absolute top-22 md:top-24 left-6 md:left-12 z-10 max-w-md">
        <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-[0.2em] text-[#E5A93C] mb-1.5">
          <span>Interactive 3D Atelier</span>
          <span aria-hidden="true">·</span>
          <span>{activePreset ? CAMERA_PRESETS.find((p) => p.id === activePreset)?.label : choreo.stageLabel}</span>
        </div>
        <h2 className="font-display text-3xl md:text-5xl font-bold uppercase tracking-wide text-white leading-none">
          Valmora V12 Stradale
        </h2>
        <p className="mt-2 text-xs md:text-sm text-zinc-300 max-w-sm">
          Drag to orbit 360°, scroll to trigger aerodynamic camera choreography, or configure finish
          and active aero below.
        </p>
      </div>

      {/* Top-Right Compact Paint Code Readout (Cleared below fixed 80px header) */}
      <div className="pointer-events-none hidden sm:flex flex-col items-end absolute top-22 md:top-24 right-6 md:right-12 z-10">
        <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-zinc-400">
          Selected Finish
        </span>
        <span className="font-display text-xl uppercase tracking-wider text-white mt-0.5">
          {selectedFinish.name}
        </span>
        <span className="font-mono text-xs text-[#E5A93C] tabular-nums">
          {selectedFinish.code} · Active Wing {(choreo.wingAngle * 57.3).toFixed(1)}°
        </span>
      </div>

      {/* Unified Collapsible Bottom Control Dock (Single-row desktop layout, no backdrop-blur over WebGL) */}
      <div
        className={`absolute bottom-5 left-1/2 -translate-x-1/2 z-20 w-[min(1120px,95vw)] transition-transform duration-300 ease-out ${
          dockCollapsed ? 'translate-y-[calc(100%-36px)]' : 'translate-y-0'
        }`}
      >
        {/* Collapse Toggle Tab */}
        <div className="flex justify-center mb-1.5">
          <button
            type="button"
            onClick={() => setDockCollapsed((v) => !v)}
            aria-expanded={!dockCollapsed}
            className="inline-flex items-center gap-2 px-4 py-1.5 bg-[#121216] border border-white/15 text-[11px] font-mono uppercase tracking-widest text-zinc-200 hover:text-[#E5A93C] hover:border-[#E5A93C]/60 transition-colors cursor-pointer whitespace-nowrap"
          >
            {dockCollapsed ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            <span>{dockCollapsed ? 'Show Controls (H)' : 'Hide Controls (H)'}</span>
          </button>
        </div>

        {/* Control Dock Bar */}
        <div className="bg-[#0e0f13]/95 border border-white/15 px-4 py-3 md:px-5 md:py-3.5 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3">
          {/* Paint Finish Swatches */}
          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono text-[11px] uppercase tracking-wider text-zinc-400 whitespace-nowrap">
              Exterior
            </span>
            <div className="flex items-center gap-2" role="radiogroup" aria-label="Exterior paint finish">
              {PAINT_FINISHES.map((finish) => {
                const selected = selectedFinish.id === finish.id;
                return (
                  <button
                    key={finish.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    aria-label={finish.name}
                    title={finish.name}
                    onClick={() => setSelectedFinish(finish)}
                    className={`w-6 h-6 border transition-transform cursor-pointer ${
                      selected
                        ? 'border-[#E5A93C] scale-110 ring-1 ring-[#E5A93C]'
                        : 'border-white/25 hover:border-white/60'
                    }`}
                    style={{ backgroundColor: finish.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Camera Presets */}
          <div className="flex items-center gap-1.5 flex-wrap lg:flex-nowrap">
            {CAMERA_PRESETS.map((preset) => {
              const active = activePreset === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setActivePreset(preset.id)}
                  className={`px-2.5 py-1.5 text-[11px] font-medium tracking-wide transition-colors cursor-pointer whitespace-nowrap border ${
                    active
                      ? 'bg-[#E5A93C] text-[#070708] border-[#E5A93C]'
                      : 'bg-[#17181d] text-zinc-300 border-white/10 hover:text-white hover:border-white/30'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => setActivePreset(null)}
              title="Resume scroll choreography"
              className={`px-2.5 py-1.5 text-[11px] border transition-colors cursor-pointer whitespace-nowrap inline-flex items-center gap-1 ${
                activePreset === null
                  ? 'border-[#E5A93C] text-[#E5A93C] bg-[#17181d]'
                  : 'border-white/10 text-zinc-400 bg-[#17181d] hover:text-white'
              }`}
            >
              <RotateCcw className="w-3 h-3" />
              <span>Scroll Sync</span>
            </button>
          </div>

          {/* Exploded Aero & Headlights */}
          <div className="flex items-center gap-4">
            <label className="flex items-center gap-2.5 text-xs font-mono uppercase tracking-wider text-zinc-300 whitespace-nowrap">
              <span>Aero</span>
              <input
                type="range"
                min={0}
                max={1}
                step={0.05}
                value={explodeAmount}
                onChange={(e) => setExplodeAmount(Number(e.target.value))}
                aria-label="Exploded aerodynamic elements"
                className="w-20 accent-[#E5A93C] cursor-pointer"
              />
            </label>

            <button
              type="button"
              onClick={() => setHeadlightsOn((on) => !on)}
              aria-pressed={headlightsOn}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border transition-colors cursor-pointer whitespace-nowrap ${
                headlightsOn
                  ? 'border-[#E5A93C]/70 text-[#E5A93C] bg-[#17181d]'
                  : 'border-white/10 text-zinc-400 bg-[#17181d] hover:text-white'
              }`}
            >
              <Lightbulb className="w-3.5 h-3.5" />
              <span>DRL {headlightsOn ? 'On' : 'Off'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
