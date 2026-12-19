import React, { useState } from "react";
import { Lock, Unlock, Plus, Globe2 } from "lucide-react";
import {
  GlossaryTerm,
  LOCALES,
  TONES,
  TargetLocale,
  ToneProfile,
} from "../data/localizationData";

interface GlossarySidebarProps {
  locale: TargetLocale;
  onSelectLocale: (locale: TargetLocale) => void;
  tone: ToneProfile;
  onSelectTone: (tone: ToneProfile) => void;
  glossary: GlossaryTerm[];
  onToggleLock: (id: string) => void;
  onUpdatePreferred: (id: string, value: string) => void;
  onAddTerm: (source: string, target: string) => void;
}

const GlossarySidebar: React.FC<GlossarySidebarProps> = ({
  locale,
  onSelectLocale,
  tone,
  onSelectTone,
  glossary,
  onToggleLock,
  onUpdatePreferred,
  onAddTerm,
}) => {
  const [newSource, setNewSource] = useState("");
  const [newTarget, setNewTarget] = useState("");

  const activeLocaleMeta = LOCALES.find((l) => l.code === locale) || LOCALES[0];

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSource.trim() || !newTarget.trim()) return;
    onAddTerm(newSource.trim(), newTarget.trim());
    setNewSource("");
    setNewTarget("");
  };

  return (
    <aside className="lg:col-span-4 space-y-6">
      {/* Target Market Selector */}
      <div className="bg-[#F8FAFC] border border-[#0F172A]/12 p-5">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] uppercase text-[#2563EB]">
            <Globe2 className="w-3.5 h-3.5" />
            Target Market
          </span>
          {activeLocaleMeta.dir === "rtl" && (
            <span className="px-2 py-0.5 bg-[#0F172A] text-[#DBEAFE] text-[9px] font-bold tracking-widest uppercase">
              RTL Layout
            </span>
          )}
        </div>

        <div className="space-y-1.5 mb-3">
          {LOCALES.map((item) => {
            const active = item.code === locale;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => onSelectLocale(item.code)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 border text-left transition-colors ${
                  active
                    ? "bg-[#0F172A] text-[#F8FAFC] border-[#0F172A]"
                    : "bg-white/70 text-[#0F172A] border-[#0F172A]/12 hover:border-[#2563EB]/50"
                }`}
              >
                <div>
                  <span className="block text-xs font-semibold">
                    {item.name}{" "}
                    <span className="opacity-65 font-normal">
                      ({item.nativeName})
                    </span>
                  </span>
                  <span
                    className={`block text-[10px] ${
                      active ? "text-[#DBEAFE]" : "text-[#0F172A]/55"
                    }`}
                  >
                    {item.market}
                  </span>
                </div>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">
                  {item.code}
                </span>
              </button>
            );
          })}
        </div>

        <p className="text-[11px] text-[#0F172A]/65 leading-relaxed pt-2 border-t border-[#0F172A]/10">
          {activeLocaleMeta.charExpansionNote}
        </p>
      </div>

      {/* Tone Profile */}
      <div className="bg-[#F8FAFC] border border-[#0F172A]/12 p-5">
        <span className="block text-[10px] font-bold tracking-[0.2em] uppercase text-[#2563EB] mb-3">
          Register &amp; Tone Rules
        </span>
        <div className="flex flex-col gap-1.5">
          {TONES.map((t) => {
            const active = tone === t;
            return (
              <button
                key={t}
                type="button"
                onClick={() => onSelectTone(t)}
                className={`px-3.5 py-2 border text-left text-xs font-medium transition-colors ${
                  active
                    ? "bg-[#2563EB] text-[#F8FAFC] border-[#2563EB]"
                    : "bg-white/70 text-[#0F172A] border-[#0F172A]/12 hover:border-[#2563EB]/50"
                }`}
              >
                {t}
              </button>
            );
          })}
        </div>
      </div>

      {/* Brand Glossary Lock Manager */}
      <div className="bg-[#F8FAFC] border border-[#0F172A]/12 p-5">
        <div className="flex items-center justify-between mb-1.5">
          <span className="text-[10px] font-bold tracking-[0.2em] uppercase text-[#2563EB]">
            Locked Brand Glossary
          </span>
          <span className="text-[10px] font-semibold text-[#0F172A]/55">
            {glossary.filter((g) => g.locked).length} locked
          </span>
        </div>
        <p className="text-[11px] text-[#0F172A]/60 mb-4 leading-relaxed">
          Edit or toggle any rule below to watch deterministic QA re-check every segment live.
        </p>

        <div className="divide-y divide-[#0F172A]/10 border-t border-b border-[#0F172A]/10 mb-4">
          {glossary.map((term) => (
            <div key={term.id} className="py-3 space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-[#0F172A]">
                  {term.source}
                </span>
                <button
                  type="button"
                  onClick={() => onToggleLock(term.id)}
                  title={term.locked ? "Unlock term" : "Lock term"}
                  className={`inline-flex items-center gap-1 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider border transition-colors ${
                    term.locked
                      ? "bg-[#0F172A] text-[#DBEAFE] border-[#0F172A]"
                      : "bg-transparent text-[#0F172A]/50 border-[#0F172A]/20"
                  }`}
                >
                  {term.locked ? (
                    <>
                      <Lock className="w-2.5 h-2.5" /> Locked
                    </>
                  ) : (
                    <>
                      <Unlock className="w-2.5 h-2.5" /> Open
                    </>
                  )}
                </button>
              </div>
              <input
                type="text"
                dir={activeLocaleMeta.dir}
                value={term.preferredByLocale[locale] || ""}
                onChange={(e) => onUpdatePreferred(term.id, e.target.value)}
                aria-label={`Preferred ${activeLocaleMeta.name} translation for ${term.source}`}
                className="w-full px-2.5 py-1.5 bg-white border border-[#0F172A]/15 text-xs outline-none focus:border-[#2563EB]"
              />
            </div>
          ))}
        </div>

        {/* Add Custom Rule */}
        <form onSubmit={handleAdd} className="space-y-2">
          <span className="block text-[10px] font-semibold tracking-[0.16em] uppercase text-[#0F172A]/55">
            Add Custom Locked Term
          </span>
          <input
            type="text"
            placeholder="Source term (e.g. Zero Fees)"
            value={newSource}
            onChange={(e) => setNewSource(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-[#0F172A]/15 text-xs outline-none focus:border-[#2563EB]"
          />
          <input
            type="text"
            dir={activeLocaleMeta.dir}
            placeholder={`Locked ${activeLocaleMeta.name} wording`}
            value={newTarget}
            onChange={(e) => setNewTarget(e.target.value)}
            className="w-full px-3 py-2 bg-white border border-[#0F172A]/15 text-xs outline-none focus:border-[#2563EB]"
          />
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 bg-[#0F172A] text-[#F8FAFC] text-[11px] font-semibold tracking-[0.12em] uppercase hover:bg-[#2563EB] transition-colors"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Locked Rule
          </button>
        </form>
      </div>
    </aside>
  );
};

export default GlossarySidebar;
