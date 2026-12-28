import * as React from "react";
import { RotateCcw, Upload, X } from "lucide-react";
import {
  DEFAULT_PORTFOLIO_CONFIG,
  type PortfolioConfig,
} from "../types/portfolio";

interface PropertiesDrawerProps {
  open: boolean;
  onClose: () => void;
  config: PortfolioConfig;
  onChange: (next: PortfolioConfig) => void;
  onReset: () => void;
}

const DESK_PRESETS = [
  { label: "Slate Ink", color: "#3A4158" },
  { label: "Forest Felt", color: "#2D3E36" },
  { label: "Warm Charcoal", color: "#2A2829" },
  { label: "Terracotta Clay", color: "#6E473B" },
  { label: "Archival Linen", color: "#8B8172" },
];

type ImageFieldKey =
  | "editorialImage"
  | "editorialSecondImage"
  | "graphicsImage"
  | "photographyImage"
  | "illustrationImage"
  | "typographyImage";

export default function PropertiesDrawer({
  open,
  onClose,
  config,
  onChange,
  onReset,
}: PropertiesDrawerProps) {
  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  if (!open) return null;

  const updateField = <K extends keyof PortfolioConfig>(
    key: K,
    value: PortfolioConfig[K]
  ) => {
    onChange({ ...config, [key]: value });
  };

  const handleImageUpload = (
    key: ImageFieldKey,
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        updateField(key, reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  const spreadFields: {
    label: string;
    imageKey: ImageFieldKey;
    titleKey: keyof PortfolioConfig;
    noteKey: keyof PortfolioConfig;
  }[] = [
    {
      label: "01. Editorial — Pages 01–02",
      imageKey: "editorialImage",
      titleKey: "editorialTitle",
      noteKey: "editorialNote",
    },
    {
      label: "01. Editorial — Pages 03–04",
      imageKey: "editorialSecondImage",
      titleKey: "editorialSecondTitle",
      noteKey: "editorialSecondNote",
    },
    {
      label: "02. Graphics — Pages 05–06",
      imageKey: "graphicsImage",
      titleKey: "graphicsTitle",
      noteKey: "graphicsNote",
    },
    {
      label: "03. Photography — Pages 07–08",
      imageKey: "photographyImage",
      titleKey: "photographyTitle",
      noteKey: "photographyNote",
    },
    {
      label: "04. Illustration — Page 09",
      imageKey: "illustrationImage",
      titleKey: "illustrationTitle",
      noteKey: "illustrationNote",
    },
    {
      label: "05. Typography — Page 10",
      imageKey: "typographyImage",
      titleKey: "typographyTitle",
      noteKey: "typographyNote",
    },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[2px]"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Customize Sketchbook Folio"
    >
      <aside
        className="w-full max-w-md h-full bg-[#FAF8F4] text-zinc-900 shadow-2xl flex flex-col border-l border-zinc-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-zinc-200">
          <div>
            <h2 className="text-base font-semibold tracking-tight font-editorial">
              Customize Folio
            </h2>
            <p className="text-xs text-zinc-500 mt-0.5">
              Changes save automatically in your browser.
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 bg-zinc-100 hover:bg-zinc-200 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close customize panel"
              className="p-2 text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 rounded-md transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
          <section className="space-y-4">
            <h3 className="text-sm font-semibold text-zinc-800">
              Notebook Cover &amp; Desk
            </h3>
            <div>
              <label
                htmlFor="studio-name-input"
                className="block text-xs font-medium text-zinc-600 mb-1.5"
              >
                Notebook Title
              </label>
              <input
                id="studio-name-input"
                type="text"
                value={config.studioName}
                onChange={(e) => updateField("studioName", e.target.value)}
                className="w-full px-3 py-2 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/15"
              />
            </div>

            <div>
              <span className="block text-xs font-medium text-zinc-600 mb-2">
                Desk Surface Color
              </span>
              <div className="flex items-center gap-2.5 flex-wrap">
                {DESK_PRESETS.map((preset) => {
                  const active =
                    config.backgroundColor.toLowerCase() ===
                    preset.color.toLowerCase();
                  return (
                    <button
                      key={preset.color}
                      type="button"
                      title={preset.label}
                      aria-label={`Set desk color to ${preset.label}`}
                      onClick={() =>
                        updateField("backgroundColor", preset.color)
                      }
                      className={`w-7 h-7 rounded-md border transition-transform cursor-pointer ${
                        active
                          ? "ring-2 ring-zinc-900 ring-offset-2 scale-105 border-zinc-900"
                          : "border-black/15 hover:scale-105"
                      }`}
                      style={{ backgroundColor: preset.color }}
                    />
                  );
                })}
                <label className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium text-zinc-700 bg-white border border-zinc-200 rounded-md cursor-pointer hover:bg-zinc-50">
                  <input
                    type="color"
                    value={config.backgroundColor}
                    onChange={(e) =>
                      updateField("backgroundColor", e.target.value)
                    }
                    className="w-4 h-4 p-0 border-0 bg-transparent cursor-pointer"
                  />
                  <span>Custom</span>
                </label>
              </div>
            </div>
          </section>

          <hr className="border-zinc-200" />

          {spreadFields.map((item) => (
            <section key={item.imageKey} className="space-y-3 pb-1">
              <h3 className="text-sm font-semibold text-zinc-800">
                {item.label}
              </h3>

              <div className="flex items-center gap-3">
                <img
                  src={config[item.imageKey]}
                  alt={String(config[item.titleKey])}
                  className="w-16 h-12 object-cover rounded border border-zinc-200 bg-zinc-100 shrink-0"
                />
                <div className="flex items-center gap-2 flex-wrap">
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-800 bg-white border border-zinc-200 hover:bg-zinc-50 rounded-md cursor-pointer transition-colors whitespace-nowrap">
                    <Upload className="w-3.5 h-3.5" />
                    <span>Upload Photo</span>
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handleImageUpload(item.imageKey, e)}
                    />
                  </label>
                  {config[item.imageKey] !==
                    DEFAULT_PORTFOLIO_CONFIG[item.imageKey] && (
                    <button
                      type="button"
                      onClick={() =>
                        updateField(
                          item.imageKey,
                          DEFAULT_PORTFOLIO_CONFIG[item.imageKey]
                        )
                      }
                      className="px-2.5 py-1.5 text-xs text-zinc-500 hover:text-zinc-900 cursor-pointer"
                    >
                      Restore default
                    </button>
                  )}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 mb-1">
                  Plate Caption
                </label>
                <input
                  type="text"
                  value={String(config[item.titleKey])}
                  onChange={(e) => updateField(item.titleKey, e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/15"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-600 mb-1">
                  Page Note
                </label>
                <textarea
                  rows={2}
                  value={String(config[item.noteKey])}
                  onChange={(e) => updateField(item.noteKey, e.target.value)}
                  className="w-full px-3 py-1.5 text-sm bg-white border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-zinc-900/15 resize-none"
                />
              </div>
            </section>
          ))}
        </div>
      </aside>
    </div>
  );
}
