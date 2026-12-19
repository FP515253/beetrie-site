# BeeTrie Article & Release Content Checklist

Use this checklist when drafting **new** Markdown files for `src/content/blog/` or `src/content/releases/`.

## Already Handled Automatically by the Site Layout

Before duplicating effort inside Markdown bodies, note that `src/layouts/BlogPostLayout.astro` already renders these automatically:
- **Release Series Stepper & Previous/Next Part links** for multi-part release series (`src/content/releases/`)
- **Related Troubleshooting Playbooks** cards beneath blog articles (`src/content/blog/`)
- **Visible FAQ Accordion + `FAQPage` JSON-LD** whenever the `faq` frontmatter array is populated
- **`TechArticle` JSON-LD, canonical URLs, Copy Markdown, and Cite buttons**

---

## Pre-Publish Checklist for New Articles

- [ ] **SEO-compliant frontmatter**
  - `title`: Clear, symptom- or task-oriented title
  - `description`: **160 characters max** (enforced by Zod schema in `src/content/config.ts`)
  - `pubDate`: `YYYY-MM-DD`
  - `module`: Must match one of the allowed modules in `src/content/config.ts`:
    `Inventory`, `Order Management`, `Procurement`, `Manufacturing`, `OIC`, `Redwood UI`, `Supply Chain Orchestration`, `Supply Planning`
  - `tags`: 3–5 concise search-relevant terms

- [ ] **Lead with a 40–60 word direct answer**
  - Under the opening or first `##` heading, state the exact fix, check, profile option, or ESS job in plain sentences before background context or SQL.

- [ ] **Use question-driven `##` headings**
  - Match how an Oracle engineer searches—for example:
    `## How do I clear stuck rows in INV_TRANSACTIONS_INTERFACE?`
    instead of `## Troubleshooting`.

- [ ] **Include exact, verified technical identifiers**
  - Name verbatim Oracle table names, `ORA_*` profile option codes, ESS job names, REST endpoints, and release versions (e.g., `26D`) **only when verified** against official Oracle documentation or live pods. Avoid vague phrases like "the profile option" without naming it, and never guess or invent identifiers.

- [ ] **Use compact Markdown tables for comparisons**
  - Whenever comparing Classic vs. Redwood behavior, opt-in vs. mandatory features, or error codes and fixes, use a 2–4 column Markdown table.

- [ ] **Populate the `faq` frontmatter array**
  - Add 2–3 concise, factual Q&A pairs on troubleshooting guides and release notes so `BlogPostLayout.astro` emits valid `FAQPage` JSON-LD and the expandable FAQ section.

- [ ] **Add 2–3 contextual internal links**
  - Link to related articles using descriptive anchor text (for example, linking a troubleshooting guide to the relevant `/releases/<slug>/` roadmap article or companion module guide). Use absolute site paths with trailing slashes (e.g., `/blog/<slug>/`).
