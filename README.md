# LinguaLock - AI Glossary-Locked Translation & Localization Studio (Showcase)

Interactive frontend showcase for a deterministic AI localization pipeline built to solve the core failure modes of raw LLM translation: broken code placeholders, inconsistent brand terminology, and UI layout overflow.

> **Note:** This is the public frontend showcase repository with sample datasets and an architecture inspector. Any production backend using private LLM keys, Translation Memory (`pgvector`), and CI/CD webhooks is maintained in a separate private repository.

## Key Capabilities
- **Placeholder Masking:** Regex pre-processing swaps variables like `{order_id}` and `{{amount}}` into protected tokens before LLM calls and restores them afterward.
- **Per-Locale Brand Glossary Locks:** Toggle and edit locked brand/legal terms per language and watch all translated segments revalidate in real time.
- **Deterministic QA Gates:** Validates verbatim placeholders, locked terminology matches, and UI `maxChars` budgets before human sign-off.
- **Human-in-the-Loop (HITL) Review:** Separates clean segments from flagged edge cases for rapid reviewer approval.
- **Prompt & Schema Inspector:** Live drawer displaying the injected system prompt, masked payload, and strict JSON output schema.
- **Exports:** One-click localized JSON and review CSV export.

## Tech Stack
- **Frontend:** React 18, TypeScript (strict), Tailwind CSS, Vite, Lucide Icons
- **Production Architecture Design:** Gemini / OpenAI Structured JSON Output, PostgreSQL + `pgvector` Translation Memory, GitHub PR Localization Webhooks

## Local Development
```bash
npm install
npm run dev
```

## Build for Production
```bash
npm run build
npm run preview
```

## Author
**Janindu Gayanga** - Software Engineer (Full-Stack, Backend, Cloud & AI)
- Portfolio: https://iamjanindu.com/
- GitHub: https://github.com/jani358
- LinkedIn: https://www.linkedin.com/in/janindu-gayanga
