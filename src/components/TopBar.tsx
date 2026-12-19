import React from "react";
import { Code2, Download, FileSpreadsheet } from "lucide-react";
import { DATASET_LABELS, DatasetKey } from "../data/localizationData";

interface TopBarProps {
  dataset: DatasetKey;
  onSelectDataset: (ds: DatasetKey) => void;
  onOpenArch: () => void;
  onExportJSON: () => void;
  onExportCSV: () => void;
}

const DATASET_KEYS: DatasetKey[] = ["ecommerce", "legal", "ui-json"];

const TopBar: React.FC<TopBarProps> = ({
  dataset,
  onSelectDataset,
  onOpenArch,
  onExportJSON,
  onExportCSV,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-[#12100E] text-[#FAF5EE] border-b border-white/10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="font-display font-bold text-lg tracking-tight">
            LinguaLock<span className="text-[#C98A5B]">.</span>
          </span>
          <span className="hidden md:inline-block h-4 w-[1px] bg-white/15" />
          <span className="hidden md:inline-block text-[10px] font-semibold tracking-[0.2em] uppercase text-[#FAF5EE]/60">
            AI Localization Workbench
          </span>
        </div>

        {/* Dataset Switcher */}
        <nav
          className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/[0.06] border border-white/10"
          aria-label="Select preset dataset"
        >
          {DATASET_KEYS.map((key) => {
            const active = dataset === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectDataset(key)}
                className={`px-3.5 py-1.5 rounded-full text-[11px] font-semibold tracking-wide transition-colors ${
                  active
                    ? "bg-[#FAF5EE] text-[#12100E]"
                    : "text-[#FAF5EE]/70 hover:text-white"
                }`}
              >
                {DATASET_LABELS[key].label}
              </button>
            );
          })}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenArch}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-[#C98A5B]/50 text-[#E7D4BD] text-[11px] font-semibold hover:bg-[#C98A5B]/15 transition-colors"
          >
            <Code2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Prompt &amp; Schema</span>
          </button>

          <button
            type="button"
            onClick={onExportJSON}
            title="Export localized JSON"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#FAF5EE] text-[#12100E] text-[11px] font-semibold hover:bg-[#E7D4BD] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">JSON</span>
          </button>

          <button
            type="button"
            onClick={onExportCSV}
            title="Export review CSV"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 text-[#FAF5EE]/85 text-[11px] font-semibold hover:bg-white/10 transition-colors"
          >
            <FileSpreadsheet className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">CSV</span>
          </button>
        </div>
      </div>

      {/* Mobile Dataset Strip */}
      <div className="lg:hidden px-4 pb-2.5 flex items-center gap-2 overflow-x-auto">
        {DATASET_KEYS.map((key) => {
          const active = dataset === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => onSelectDataset(key)}
              className={`shrink-0 px-3 py-1 rounded-full text-[10px] font-semibold tracking-wide transition-colors ${
                active
                  ? "bg-[#FAF5EE] text-[#12100E]"
                  : "bg-white/[0.06] text-[#FAF5EE]/70"
              }`}
            >
              {DATASET_LABELS[key].label}
            </button>
          );
        })}
      </div>
    </header>
  );
};

export default TopBar;
