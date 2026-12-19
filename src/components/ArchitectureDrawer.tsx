import React from "react";
import { X, Layers, ShieldAlert, Braces, UserCheck } from "lucide-react";
import {
  GlossaryTerm,
  TargetLocale,
  ToneProfile,
  TranslatedSegment,
} from "../data/localizationData";
import { buildPromptPayloadPreview } from "../utils/localizationPipeline";

interface ArchitectureDrawerProps {
  open: boolean;
  onClose: () => void;
  segments: TranslatedSegment[];
  glossary: GlossaryTerm[];
  locale: TargetLocale;
  tone: ToneProfile;
}

const ArchitectureDrawer: React.FC<ArchitectureDrawerProps> = ({
  open,
  onClose,
  segments,
  glossary,
  locale,
  tone,
}) => {
  if (!open) return null;

  const { systemPrompt, userPayload, jsonSchema } = buildPromptPayloadPreview(
    segments,
    glossary,
    locale,
    tone
  );

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/60 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Under the hood AI localization architecture"
    >
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-2xl h-full bg-[#12100E] text-[#FAF5EE] overflow-y-auto border-l border-white/15 flex flex-col">
        <div className="sticky top-0 z-10 bg-[#12100E] border-b border-white/12 px-6 py-5 flex items-center justify-between gap-4">
          <div>
            <span className="block text-[10px] font-bold tracking-[0.22em] uppercase text-[#C98A5B] mb-1">
              Under The Hood
            </span>
            <h2 className="font-display text-xl font-bold">
              System Prompt, Masking &amp; JSON Schema
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close architecture inspector"
            className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white hover:text-[#12100E] transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Plain-English 4-step breakdown for client calls */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {[
              {
                icon: Layers,
                title: "1. Placeholder Masking",
                body: "Before calling the LLM, regex swaps {order_id} into __PH_0__ so code variables never get translated or broken.",
              },
              {
                icon: ShieldAlert,
                title: "2. Glossary Injection",
                body: "Approved brand and legal terms are injected into the system prompt with strict verbatim rules per locale.",
              },
              {
                icon: Braces,
                title: "3. Strict JSON Schema",
                body: "The API forces valid JSON matching keys and confidence scores instead of free-form chat text.",
              },
              {
                icon: UserCheck,
                title: "4. Deterministic QA Gate",
                body: "Real backend code validates variables, glossary matches, and UI maxChars before human approval.",
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="p-4 border border-white/12 bg-white/[0.03]"
                >
                  <Icon className="w-4 h-4 text-[#C98A5B] mb-2" />
                  <h3 className="font-display text-xs font-semibold mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-[#FAF5EE]/70 leading-relaxed">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Live System Prompt */}
          <div>
            <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-[#C98A5B] mb-2">
              Live System Prompt (Sent to LLM API)
            </span>
            <pre className="p-4 bg-[#1B1714] border border-white/10 text-[11px] leading-relaxed text-[#E7D4BD] overflow-x-auto whitespace-pre-wrap font-mono">
              {systemPrompt}
            </pre>
          </div>

          {/* Masked Input Payload */}
          <div>
            <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-[#C98A5B] mb-2">
              Masked Input Payload (Sample)
            </span>
            <pre className="p-4 bg-[#1B1714] border border-white/10 text-[11px] leading-relaxed text-[#FAF5EE]/85 overflow-x-auto font-mono">
              {userPayload}
            </pre>
          </div>

          {/* Enforced JSON Schema */}
          <div>
            <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-[#C98A5B] mb-2">
              Structured Output JSON Schema
            </span>
            <pre className="p-4 bg-[#1B1714] border border-white/10 text-[11px] leading-relaxed text-[#FAF5EE]/85 overflow-x-auto font-mono">
              {jsonSchema}
            </pre>
          </div>

          <p className="text-[11px] text-[#FAF5EE]/55 border-t border-white/10 pt-4">
            Interactive Demo Note: Pre-authored production translations run locally with real deterministic masking, glossary locking, and QA validation. In client deployments, Step 03 connects directly to Gemini, Claude, or OpenAI structured-output APIs.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ArchitectureDrawer;
