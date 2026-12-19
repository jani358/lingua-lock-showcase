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
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm text-[#0F172A] border-b border-[#E2E8F0]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <div className="flex items-center gap-2.5 shrink-0">
          <img
            src="/logo.svg"
            alt="LinguaLock logo"
            className="w-7 h-7 rounded-md shrink-0"
          />
          <span className="font-semibold text-base tracking-tight text-[#0F172A]">
            LinguaLock
          </span>
          <span className="hidden md:inline-block h-4 w-[1px] bg-[#E2E8F0]" />
          <span className="hidden md:inline-block text-[11px] font-medium text-[#64748B]">
            AI Localization Workbench
          </span>
        </div>

        {/* Dataset Switcher */}
        <nav
          className="hidden lg:flex items-center gap-1 p-1 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0]"
          aria-label="Select preset dataset"
        >
          {DATASET_KEYS.map((key) => {
            const active = dataset === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectDataset(key)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  active
                    ? "bg-white text-[#0F172A] shadow-sm border border-[#E2E8F0]"
                    : "text-[#475569] hover:text-[#0F172A] border border-transparent"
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
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E2E8F0] bg-white text-[#0F172A] text-xs font-medium hover:bg-[#F8FAFC] transition-colors"
          >
            <Code2 className="w-3.5 h-3.5 text-[#2563EB]" />
            <span className="hidden sm:inline">Prompt &amp; Schema</span>
          </button>

          <button
            type="button"
            onClick={onExportJSON}
            title="Export localized JSON"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#0F172A] text-white text-xs font-medium hover:bg-[#1E293B] transition-colors"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">JSON</span>
          </button>

          <button
            type="button"
            onClick={onExportCSV}
            title="Export review CSV"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#E2E8F0] bg-white text-[#475569] text-xs font-medium hover:bg-[#F8FAFC] hover:text-[#0F172A] transition-colors"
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
              className={`shrink-0 px-3 py-1 rounded-md text-xs font-medium border transition-colors ${
                active
                  ? "bg-[#0F172A] text-white border-[#0F172A]"
                  : "bg-white text-[#475569] border-[#E2E8F0]"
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
