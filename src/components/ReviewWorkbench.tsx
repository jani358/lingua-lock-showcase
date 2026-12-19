import React, { useState } from "react";
import { AlertTriangle, Check, CheckCheck, Lock } from "lucide-react";
import { LOCALES, TargetLocale, TranslatedSegment } from "../data/localizationData";
import { extractPlaceholders } from "../utils/localizationPipeline";

interface ReviewWorkbenchProps {
  segments: TranslatedSegment[];
  locale: TargetLocale;
  onEditTranslation: (id: string, value: string) => void;
  onApproveSegment: (id: string) => void;
  onApproveAllClean: () => void;
}

type FilterMode = "all" | "flagged" | "approved";

const ReviewWorkbench: React.FC<ReviewWorkbenchProps> = ({
  segments,
  locale,
  onEditTranslation,
  onApproveSegment,
  onApproveAllClean,
}) => {
  const [filterMode, setFilterMode] = useState<FilterMode>("all");
  const localeMeta = LOCALES.find((l) => l.code === locale) || LOCALES[0];

  const flaggedCount = segments.filter((s) => s.qaIssues.length > 0).length;
  const approvedCount = segments.filter((s) => s.status === "approved").length;

  const visibleSegments = segments.filter((s) => {
    if (filterMode === "flagged") return s.qaIssues.length > 0;
    if (filterMode === "approved") return s.status === "approved";
    return true;
  });

  return (
    <section className="lg:col-span-8 space-y-4">
      {/* Toolbar */}
      <div className="bg-[#FAF6F0] border border-[#141210]/12 px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: `All (${segments.length})` },
              { id: "flagged", label: `Needs Review (${flaggedCount})` },
              { id: "approved", label: `Approved (${approvedCount})` },
            ] as const
          ).map((tab) => {
            const active = filterMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilterMode(tab.id)}
                className={`px-3 py-1.5 text-[11px] font-semibold border transition-colors ${
                  active
                    ? "bg-[#12100E] text-[#FAF5EE] border-[#12100E]"
                    : "bg-white/70 text-[#141210]/70 border-[#141210]/15 hover:text-[#141210]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={onApproveAllClean}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 bg-[#2E6F4E] text-white text-[11px] font-semibold tracking-wide hover:bg-[#24593E] transition-colors"
        >
          <CheckCheck className="w-3.5 h-3.5" />
          Approve All Clean
        </button>
      </div>

      {/* Segment Review Cards */}
      <div className="space-y-4">
        {visibleSegments.length === 0 ? (
          <div className="bg-[#FAF6F0] border border-[#141210]/12 p-10 text-center text-sm text-[#141210]/60">
            No segments match this filter.
          </div>
        ) : (
          visibleSegments.map((seg) => {
            const placeholders = extractPlaceholders(seg.sourceText);
            const hasIssues = seg.qaIssues.length > 0;
            const charRatio = Math.min(
              100,
              Math.round((seg.translatedText.length / Math.max(1, seg.maxChars)) * 100)
            );
            const overBudget = seg.translatedText.length > seg.maxChars;

            return (
              <article
                key={seg.id}
                className={`bg-[#FAF6F0] border transition-colors ${
                  hasIssues
                    ? "border-[#B43C2F]/60"
                    : seg.status === "approved"
                    ? "border-[#2E6F4E]/50"
                    : "border-[#141210]/12"
                }`}
              >
                {/* Segment Top Bar */}
                <div className="px-5 py-3 border-b border-[#141210]/10 flex flex-wrap items-center justify-between gap-2 bg-[#F1EBE2]/65">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <code className="text-[11px] font-semibold text-[#9A5B36] bg-white px-2 py-0.5 border border-[#141210]/10 truncate">
                      {seg.key}
                    </code>
                    <span className="text-[11px] text-[#141210]/60 truncate hidden sm:inline">
                      {seg.context}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wider text-[#141210]/55">
                      Conf: {seg.confidence}%
                    </span>
                    {hasIssues ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#B43C2F]/12 text-[#8F291E] text-[10px] font-bold uppercase tracking-wider">
                        <AlertTriangle className="w-3 h-3" /> Flagged
                      </span>
                    ) : seg.status === "approved" ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 bg-[#2E6F4E]/15 text-[#1F5439] text-[10px] font-bold uppercase tracking-wider">
                        <Check className="w-3 h-3" /> Approved
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 bg-[#9A5B36]/12 text-[#7A4424] text-[10px] font-bold uppercase tracking-wider">
                        QA Passed
                      </span>
                    )}
                  </div>
                </div>

                {/* Side-by-Side Source & Editable Target */}
                <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[#141210]/10">
                  {/* Source EN */}
                  <div className="p-5 flex flex-col justify-between gap-4">
                    <div>
                      <span className="block text-[9px] font-bold tracking-[0.2em] uppercase text-[#141210]/45 mb-2">
                        Source (English)
                      </span>
                      <p className="text-sm text-[#141210] leading-relaxed">
                        {seg.sourceText}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {placeholders.map((ph) => (
                        <span
                          key={ph}
                          className="px-2 py-0.5 bg-[#12100E] text-[#E7D4BD] text-[10px] font-mono"
                        >
                          {ph}
                        </span>
                      ))}
                      {seg.lockedTermsMatched.map((term) => (
                        <span
                          key={term}
                          className="inline-flex items-center gap-1 px-2 py-0.5 bg-white border border-[#9A5B36]/35 text-[#7A4424] text-[10px] font-medium"
                        >
                          <Lock className="w-2.5 h-2.5" /> {term}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Target Editable */}
                  <div className="p-5 flex flex-col justify-between gap-3 bg-white/55">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[9px] font-bold tracking-[0.2em] uppercase text-[#9A5B36]">
                          Target ({localeMeta.name}
                          {localeMeta.dir === "rtl" ? " - RTL" : ""})
                        </span>
                        <span
                          className={`text-[10px] font-semibold tabular-nums ${
                            overBudget ? "text-[#B43C2F]" : "text-[#141210]/55"
                          }`}
                        >
                          {seg.translatedText.length} / {seg.maxChars} chars
                        </span>
                      </div>

                      <textarea
                        rows={3}
                        dir={localeMeta.dir}
                        value={seg.translatedText}
                        onChange={(e) => onEditTranslation(seg.id, e.target.value)}
                        aria-label={`Localized text for ${seg.key}`}
                        className={`w-full p-2.5 bg-white border text-sm leading-relaxed outline-none resize-y transition-colors ${
                          hasIssues
                            ? "border-[#B43C2F]/60 focus:border-[#B43C2F]"
                            : "border-[#141210]/15 focus:border-[#9A5B36]"
                        }`}
                      />

                      {/* Character budget bar */}
                      <div className="mt-2 h-1 w-full bg-[#141210]/10 overflow-hidden">
                        <div
                          className={`h-full transition-all ${
                            overBudget ? "bg-[#B43C2F]" : "bg-[#9A5B36]"
                          }`}
                          style={{ width: `${charRatio}%` }}
                        />
                      </div>
                    </div>

                    {/* QA Issues + Approve */}
                    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pt-1">
                      <div className="space-y-1 flex-1 min-w-0">
                        {seg.qaIssues.map((issue, idx) => (
                          <p
                            key={idx}
                            className="text-[11px] font-medium text-[#8F291E] flex items-start gap-1.5"
                          >
                            <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                            <span>{issue}</span>
                          </p>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => onApproveSegment(seg.id)}
                        disabled={hasIssues || seg.status === "approved"}
                        className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-1.5 text-[11px] font-semibold tracking-wide transition-colors shrink-0 ${
                          seg.status === "approved"
                            ? "bg-[#2E6F4E]/15 text-[#1F5439] cursor-default"
                            : hasIssues
                            ? "bg-[#141210]/10 text-[#141210]/40 cursor-not-allowed"
                            : "bg-[#12100E] text-[#FAF5EE] hover:bg-[#2E6F4E]"
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                        {seg.status === "approved" ? "Approved" : "Approve"}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>
    </section>
  );
};

export default ReviewWorkbench;
