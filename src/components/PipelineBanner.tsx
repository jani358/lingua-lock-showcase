import React from "react";
import { Play, ShieldCheck, Lock, Braces, CheckCircle2 } from "lucide-react";

interface PipelineBannerProps {
  pipelineStep: number;
  running: boolean;
  onRunPipeline: () => void;
  qaScore: number;
  placeholdersOk: number;
  totalSegments: number;
  activeLocks: number;
  approvedCount: number;
}

const STAGES = [
  { num: "01", title: "Extract & Mask", sub: "Protect {variables}" },
  { num: "02", title: "Glossary Inject", sub: "Lock brand rules" },
  { num: "03", title: "LLM Structured JSON", sub: "Strict schema output" },
  { num: "04", title: "QA & Human Review", sub: "Verify before ship" },
];

const PipelineBanner: React.FC<PipelineBannerProps> = ({
  pipelineStep,
  running,
  onRunPipeline,
  qaScore,
  placeholdersOk,
  totalSegments,
  activeLocks,
  approvedCount,
}) => {
  return (
    <section className="bg-[#F1F5F9] border-b border-[#0F172A]/12">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Top Row: Pipeline Stages + Run CTA */}
        <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-5 pb-6 border-b border-[#0F172A]/12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 flex-1">
            {STAGES.map((stage, idx) => {
              const isActive = running && pipelineStep === idx;
              const isDone = pipelineStep > idx || (!running && pipelineStep >= 3);
              return (
                <div
                  key={stage.num}
                  className={`px-3.5 py-2.5 border transition-colors ${
                    isActive
                      ? "bg-[#0F172A] text-[#F8FAFC] border-[#0F172A]"
                      : isDone
                      ? "bg-[#F8FAFC] text-[#0F172A] border-[#2563EB]/45"
                      : "bg-[#F8FAFC] text-[#0F172A]/55 border-[#0F172A]/12"
                  }`}
                >
                  <div className="flex items-center justify-between mb-0.5">
                    <span
                      className={`text-[10px] font-bold tracking-[0.18em] ${
                        isActive ? "text-[#DBEAFE]" : "text-[#2563EB]"
                      }`}
                    >
                      {stage.num}
                    </span>
                    {isDone && !isActive && (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                    )}
                  </div>
                  <div className="font-display text-xs font-semibold">
                    {stage.title}
                  </div>
                  <div className="text-[10px] opacity-65">{stage.sub}</div>
                </div>
              );
            })}
          </div>

          <button
            type="button"
            disabled={running}
            onClick={onRunPipeline}
            className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#0F172A] text-[#F8FAFC] text-xs font-semibold tracking-[0.12em] uppercase hover:bg-[#2563EB] disabled:opacity-60 transition-colors shrink-0"
          >
            <Play className="w-3.5 h-3.5" />
            {running ? "Running Pipeline..." : "Run AI Localization Pipeline"}
          </button>
        </div>

        {/* Bottom Telemetry Strip */}
        <div className="pt-5 grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-4 h-4 text-[#2563EB] shrink-0" />
            <div>
              <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0F172A]/55">
                QA Compliance
              </span>
              <span className="font-display text-xl font-bold">{qaScore}%</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Braces className="w-4 h-4 text-[#2563EB] shrink-0" />
            <div>
              <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0F172A]/55">
                Placeholders Safe
              </span>
              <span className="font-display text-xl font-bold">
                {placeholdersOk} / {totalSegments}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Lock className="w-4 h-4 text-[#2563EB] shrink-0" />
            <div>
              <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0F172A]/55">
                Glossary Locks Active
              </span>
              <span className="font-display text-xl font-bold">{activeLocks}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" />
            <div>
              <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0F172A]/55">
                Approved to Ship
              </span>
              <span className="font-display text-xl font-bold">
                {approvedCount} / {totalSegments}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PipelineBanner;
