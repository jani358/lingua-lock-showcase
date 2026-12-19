import {
  GlossaryTerm,
  LOCALES,
  SourceSegment,
  TargetLocale,
  ToneProfile,
  TranslatedSegment,
} from "../data/localizationData";

const PLACEHOLDER_REGEX = /\{\{?[a-zA-Z0-9_]+\}?\}/g;

export function extractPlaceholders(text: string): string[] {
  const matches = text.match(PLACEHOLDER_REGEX);
  return matches ? Array.from(new Set(matches)) : [];
}

export function maskPlaceholders(text: string): {
  masked: string;
  tokenMap: Record<string, string>;
} {
  const tokenMap: Record<string, string> = {};
  let index = 0;
  const masked = text.replace(PLACEHOLDER_REGEX, (match) => {
    const token = `__PH_${index}__`;
    tokenMap[token] = match;
    index += 1;
    return token;
  });
  return { masked, tokenMap };
}

export interface QAResult {
  qaIssues: string[];
  lockedTermsMatched: string[];
  placeholdersPreserved: boolean;
  status: "pending" | "flagged";
}

export function runDeterministicQA(
  sourceText: string,
  translatedText: string,
  maxChars: number,
  glossary: GlossaryTerm[],
  locale: TargetLocale
): QAResult {
  const qaIssues: string[] = [];
  const lockedTermsMatched: string[] = [];

  // 1. Verify every {placeholder} from source exists verbatim in target
  const sourcePlaceholders = extractPlaceholders(sourceText);
  let placeholdersPreserved = true;
  for (const ph of sourcePlaceholders) {
    if (!translatedText.includes(ph)) {
      placeholdersPreserved = false;
      qaIssues.push(`Missing placeholder ${ph}`);
    }
  }

  // 2. Verify active locked glossary terms appear with exact target wording
  for (const term of glossary) {
    if (!term.locked) continue;
    const sourceContains = sourceText
      .toLowerCase()
      .includes(term.source.toLowerCase());
    if (!sourceContains) continue;

    const expected = (term.preferredByLocale[locale] || term.source).trim();
    if (!expected) continue;

    if (translatedText.toLowerCase().includes(expected.toLowerCase())) {
      lockedTermsMatched.push(expected);
    } else {
      qaIssues.push(`Glossary violation: expected "${expected}"`);
    }
  }

  // 3. Verify UI character budget
  if (translatedText.length > maxChars) {
    const overflow = translatedText.length - maxChars;
    qaIssues.push(
      `Length overflow (+${overflow} chars) - may break UI layout`
    );
  }

  return {
    qaIssues,
    lockedTermsMatched,
    placeholdersPreserved,
    status: qaIssues.length > 0 ? "flagged" : "pending",
  };
}

export function buildTranslatedSegments(
  sourceSegments: SourceSegment[],
  glossary: GlossaryTerm[],
  locale: TargetLocale
): TranslatedSegment[] {
  return sourceSegments.map((seg) => {
    const translatedText = seg.translations[locale];
    const qa = runDeterministicQA(
      seg.sourceText,
      translatedText,
      seg.maxChars,
      glossary,
      locale
    );
    return {
      id: seg.id,
      key: seg.key,
      context: seg.context,
      sourceText: seg.sourceText,
      translatedText,
      confidence: seg.baseConfidence[locale],
      status: qa.status,
      qaIssues: qa.qaIssues,
      lockedTermsMatched: qa.lockedTermsMatched,
      placeholdersPreserved: qa.placeholdersPreserved,
      maxChars: seg.maxChars,
    };
  });
}

export function buildPromptPayloadPreview(
  segments: TranslatedSegment[],
  glossary: GlossaryTerm[],
  locale: TargetLocale,
  tone: ToneProfile
): { systemPrompt: string; userPayload: string; jsonSchema: string } {
  const localeMeta = LOCALES.find((l) => l.code === locale) || LOCALES[0];
  const activeRules = glossary
    .filter((t) => t.locked)
    .map(
      (t) =>
        `- "${t.source}" => MUST render verbatim as "${t.preferredByLocale[locale] || t.source}"`
    )
    .join("\n");

  const systemPrompt = [
    `You are a senior localization engineer translating into ${localeMeta.name} (${localeMeta.market}).`,
    `Register / Tone: ${tone}.`,
    `Direction: ${localeMeta.dir.toUpperCase()}.`,
    "",
    "STRICT RULES:",
    "1. Preserve every masked placeholder token (__PH_0__, __PH_1__, etc.) verbatim. Never translate or reorder.",
    "2. Respect all locked brand glossary rules below with zero deviation:",
    activeRules || "- No locked terms active.",
    "3. Keep UI strings within each segment's max_chars budget whenever possible.",
    "4. Return valid JSON matching the provided schema only. No markdown fences or commentary.",
  ].join("\n");

  const sampleInput = segments.slice(0, 3).map((s) => {
    const { masked } = maskPlaceholders(s.sourceText);
    return {
      key: s.key,
      masked_text: masked,
      max_chars: s.maxChars,
      context: s.context,
    };
  });

  const userPayload = JSON.stringify(
    { target_locale: locale, tone, segments: sampleInput },
    null,
    2
  );

  const jsonSchema = JSON.stringify(
    {
      type: "object",
      properties: {
        segments: {
          type: "array",
          items: {
            type: "object",
            properties: {
              key: { type: "string" },
              translated_text: { type: "string" },
              confidence: { type: "number", minimum: 0, maximum: 100 },
              notes: { type: "string" },
            },
            required: ["key", "translated_text", "confidence"],
          },
        },
      },
      required: ["segments"],
    },
    null,
    2
  );

  return { systemPrompt, userPayload, jsonSchema };
}

function triggerDownload(content: string, filename: string, mime: string) {
  const blob = new Blob([content], { type: mime });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportAsJSON(
  segments: TranslatedSegment[],
  locale: TargetLocale
) {
  const output: Record<string, string> = {};
  for (const seg of segments) {
    output[seg.key] = seg.translatedText;
  }
  triggerDownload(
    JSON.stringify(output, null, 2),
    `lingualock-${locale}.json`,
    "application/json;charset=utf-8"
  );
}

export function exportAsCSV(
  segments: TranslatedSegment[],
  locale: TargetLocale
) {
  const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`;
  const rows = [
    ["key", "source_en", `target_${locale}`, "status", "confidence", "qa_issues"].join(","),
    ...segments.map((s) =>
      [
        escapeCsv(s.key),
        escapeCsv(s.sourceText),
        escapeCsv(s.translatedText),
        escapeCsv(s.status),
        String(s.confidence),
        escapeCsv(s.qaIssues.join("; ")),
      ].join(",")
    ),
  ];
  triggerDownload(
    rows.join("\n"),
    `lingualock-${locale}.csv`,
    "text/csv;charset=utf-8"
  );
}
