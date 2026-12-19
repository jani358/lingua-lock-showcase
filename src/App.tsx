import React, { useEffect, useMemo, useRef, useState } from "react";
import TopBar from "./components/TopBar";
import PipelineBanner from "./components/PipelineBanner";
import GlossarySidebar from "./components/GlossarySidebar";
import ReviewWorkbench from "./components/ReviewWorkbench";
import ArchitectureDrawer from "./components/ArchitectureDrawer";
import {
  DATASET_LABELS,
  DATASETS,
  DEFAULT_GLOSSARY,
  DatasetKey,
  GlossaryTerm,
  TargetLocale,
  ToneProfile,
  TranslatedSegment,
} from "./data/localizationData";
import {
  buildTranslatedSegments,
  exportAsCSV,
  exportAsJSON,
  runDeterministicQA,
} from "./utils/localizationPipeline";

const App: React.FC = () => {
  const [dataset, setDataset] = useState<DatasetKey>("ecommerce");
  const [locale, setLocale] = useState<TargetLocale>("de");
  const [tone, setTone] = useState<ToneProfile>("Formal Enterprise");
  const [glossary, setGlossary] = useState<GlossaryTerm[]>(DEFAULT_GLOSSARY);
  const [segments, setSegments] = useState<TranslatedSegment[]>(() =>
    buildTranslatedSegments(DATASETS.ecommerce, DEFAULT_GLOSSARY, "de")
  );
  const [pipelineStep, setPipelineStep] = useState(3);
  const [running, setRunning] = useState(false);
  const [archOpen, setArchOpen] = useState(false);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const triggerPipelineAnimation = (
    nextDataset: DatasetKey,
    nextLocale: TargetLocale,
    currentGlossary: GlossaryTerm[]
  ) => {
    clearTimers();
    setRunning(true);
    setPipelineStep(0);

    const rebuilt = buildTranslatedSegments(
      DATASETS[nextDataset],
      currentGlossary,
      nextLocale
    );

    timersRef.current.push(
      window.setTimeout(() => setPipelineStep(1), 240),
      window.setTimeout(() => setPipelineStep(2), 520),
      window.setTimeout(() => {
        setSegments(rebuilt);
        setPipelineStep(3);
        setRunning(false);
      }, 920)
    );
  };

  const handleSelectDataset = (nextDataset: DatasetKey) => {
    setDataset(nextDataset);
    triggerPipelineAnimation(nextDataset, locale, glossary);
  };

  const handleSelectLocale = (nextLocale: TargetLocale) => {
    setLocale(nextLocale);
    triggerPipelineAnimation(dataset, nextLocale, glossary);
  };

  const revalidateSegments = (
    currentSegments: TranslatedSegment[],
    nextGlossary: GlossaryTerm[],
    activeLocale: TargetLocale
  ): TranslatedSegment[] => {
    return currentSegments.map((seg) => {
      const qa = runDeterministicQA(
        seg.sourceText,
        seg.translatedText,
        seg.maxChars,
        nextGlossary,
        activeLocale
      );
      const nextStatus: TranslatedSegment["status"] =
        qa.qaIssues.length > 0
          ? "flagged"
          : seg.status === "approved"
          ? "approved"
          : "pending";
      return {
        ...seg,
        ...qa,
        status: nextStatus,
      };
    });
  };

  const handleToggleLock = (id: string) => {
    const nextGlossary = glossary.map((t) =>
      t.id === id ? { ...t, locked: !t.locked } : t
    );
    setGlossary(nextGlossary);
    setSegments((prev) => revalidateSegments(prev, nextGlossary, locale));
  };

  const handleUpdatePreferred = (id: string, value: string) => {
    const nextGlossary = glossary.map((t) =>
      t.id === id
        ? {
            ...t,
            preferredByLocale: { ...t.preferredByLocale, [locale]: value },
          }
        : t
    );
    setGlossary(nextGlossary);
    setSegments((prev) => revalidateSegments(prev, nextGlossary, locale));
  };

  const handleAddTerm = (source: string, target: string) => {
    const newTerm: GlossaryTerm = {
      id: `g-custom-${Date.now()}`,
      source,
      locked: true,
      notes: "Custom brand lock added during session.",
      preferredByLocale: {
        ja: target,
        de: target,
        fr: target,
        ar: target,
        si: target,
      },
    };
    const nextGlossary = [newTerm, ...glossary];
    setGlossary(nextGlossary);
    setSegments((prev) => revalidateSegments(prev, nextGlossary, locale));
  };

  const handleEditTranslation = (id: string, value: string) => {
    setSegments((prev) =>
      prev.map((seg) => {
        if (seg.id !== id) return seg;
        const qa = runDeterministicQA(
          seg.sourceText,
          value,
          seg.maxChars,
          glossary,
          locale
        );
        return {
          ...seg,
          translatedText: value,
          ...qa,
          status: qa.qaIssues.length > 0 ? "flagged" : "pending",
        };
      })
    );
  };

  const handleApproveSegment = (id: string) => {
    setSegments((prev) =>
      prev.map((seg) =>
        seg.id === id && seg.qaIssues.length === 0
          ? { ...seg, status: "approved" }
          : seg
      )
    );
  };

  const handleApproveAllClean = () => {
    setSegments((prev) =>
      prev.map((seg) =>
        seg.qaIssues.length === 0 ? { ...seg, status: "approved" } : seg
      )
    );
  };

  const metrics = useMemo(() => {
    const total = segments.length || 1;
    const cleanCount = segments.filter((s) => s.qaIssues.length === 0).length;
    const placeholdersOk = segments.filter((s) => s.placeholdersPreserved).length;
    const approvedCount = segments.filter((s) => s.status === "approved").length;
    const activeLocks = glossary.filter((g) => g.locked).length;
    return {
      qaScore: Math.round((cleanCount / total) * 100),
      placeholdersOk,
      approvedCount,
      activeLocks,
    };
  }, [segments, glossary]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <TopBar
        dataset={dataset}
        onSelectDataset={handleSelectDataset}
        onOpenArch={() => setArchOpen(true)}
        onExportJSON={() => exportAsJSON(segments, locale)}
        onExportCSV={() => exportAsCSV(segments, locale)}
      />

      <PipelineBanner
        pipelineStep={pipelineStep}
        running={running}
        onRunPipeline={() => triggerPipelineAnimation(dataset, locale, glossary)}
        qaScore={metrics.qaScore}
        placeholdersOk={metrics.placeholdersOk}
        totalSegments={segments.length}
        activeLocks={metrics.activeLocks}
        approvedCount={metrics.approvedCount}
      />

      <main className="flex-1 max-w-[1440px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <span className="block text-[10px] font-bold tracking-[0.22em] uppercase text-[#2563EB] mb-1">
              Active Dataset
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight">
              {DATASET_LABELS[dataset].label}
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-[#0F172A]/65 max-w-md">
            {DATASET_LABELS[dataset].desc}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <GlossarySidebar
            locale={locale}
            onSelectLocale={handleSelectLocale}
            tone={tone}
            onSelectTone={setTone}
            glossary={glossary}
            onToggleLock={handleToggleLock}
            onUpdatePreferred={handleUpdatePreferred}
            onAddTerm={handleAddTerm}
          />

          <ReviewWorkbench
            segments={segments}
            locale={locale}
            onEditTranslation={handleEditTranslation}
            onApproveSegment={handleApproveSegment}
            onApproveAllClean={handleApproveAllClean}
          />
        </div>
      </main>

      <footer className="border-t border-[#0F172A]/12 bg-[#F1F5F9] py-5">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-[#0F172A]/60">
          <span>LinguaLock - AI Glossary-Locked Localization Workbench</span>
          <span>Placeholder Masking · Glossary Enforcement · Deterministic QA</span>
        </div>
      </footer>

      <ArchitectureDrawer
        open={archOpen}
        onClose={() => setArchOpen(false)}
        segments={segments}
        glossary={glossary}
        locale={locale}
        tone={tone}
      />
    </div>
  );
};

export default App;
