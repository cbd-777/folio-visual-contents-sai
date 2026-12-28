import * as React from "react";
import { ChevronLeft, ChevronRight, SlidersHorizontal } from "lucide-react";
import SketchbookPortfolio from "./components/SketchbookPortfolio";
import PropertiesDrawer from "./components/PropertiesDrawer";
import {
  DEFAULT_PORTFOLIO_CONFIG,
  type PortfolioConfig,
  SPREADS,
} from "./types/portfolio";

const STORAGE_KEY = "studio_folio_config_v2";

function loadSavedConfig(): PortfolioConfig {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PORTFOLIO_CONFIG;
    const parsed = JSON.parse(raw) as Partial<PortfolioConfig>;
    return { ...DEFAULT_PORTFOLIO_CONFIG, ...parsed };
  } catch {
    return DEFAULT_PORTFOLIO_CONFIG;
  }
}

export default function App() {
  const [config, setConfig] = React.useState<PortfolioConfig>(loadSavedConfig);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [navSignal, setNavSignal] = React.useState<{
    target: number;
    seq: number;
  } | null>(null);

  React.useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
    } catch {
      // Ignore storage quota errors if user uploads very large images
    }
  }, [config]);

  const requestFlip = React.useCallback(
    (target: number) => {
      const clamped = Math.max(0, Math.min(SPREADS.length - 1, target));
      if (clamped === activeIndex) return;
      setNavSignal((prev) => ({ target: clamped, seq: (prev?.seq ?? 0) + 1 }));
    },
    [activeIndex]
  );

  React.useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (drawerOpen) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        requestFlip(activeIndex + 1);
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        requestFlip(activeIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIndex, drawerOpen, requestFlip]);

  const handleReset = () => {
    setConfig(DEFAULT_PORTFOLIO_CONFIG);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore storage error
    }
  };

  return (
    <main className="relative w-screen h-screen overflow-hidden select-none">
      <SketchbookPortfolio
        {...config}
        activeIndex={activeIndex}
        onActiveIndexChange={setActiveIndex}
        navigationSignal={navSignal}
      />

      {/* Discreet desk navigation & customize controls */}
      <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-30 flex items-center gap-2 px-2.5 py-1.5 rounded-xl bg-black/30 backdrop-blur-md border border-white/15 text-white shadow-lg">
        <button
          type="button"
          onClick={() => requestFlip(activeIndex - 1)}
          disabled={activeIndex === 0}
          aria-label="Previous spread"
          className="p-1.5 rounded-lg hover:bg-white/15 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="px-2 text-xs font-medium tabular-nums tracking-wide text-white/90 whitespace-nowrap shrink-0">
          {SPREADS[activeIndex].label} · {SPREADS[activeIndex].pageLabel}
        </span>

        <button
          type="button"
          onClick={() => requestFlip(activeIndex + 1)}
          disabled={activeIndex === SPREADS.length - 1}
          aria-label="Next spread"
          className="p-1.5 rounded-lg hover:bg-white/15 disabled:opacity-35 disabled:pointer-events-none transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <div className="w-px h-4 bg-white/20 mx-0.5" aria-hidden="true" />

        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium hover:bg-white/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          <SlidersHorizontal className="w-3.5 h-3.5" />
          <span>Customize</span>
        </button>
      </div>

      <PropertiesDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        config={config}
        onChange={setConfig}
        onReset={handleReset}
      />
    </main>
  );
}
