# BeeTrie — Oracle Cloud SCM Technical Advisory Website

A minimalistic, enterprise-grade static website for **BeeTrie**, an independent Oracle Cloud Supply Chain Management (SCM) technical consulting practice. Built with **Astro**, **Tailwind CSS**, and **Astro Content Collections** for Markdown blogs.

---

## Architecture & Homepage Structure

The homepage (`src/pages/index.astro`) strictly implements the following sequence:

1. **Header & Hero**:
   - Clean, sticky navigation with links to *Offerings*, *Open Source*, *Articles*, and *Contact*.
   - Hero section highlighting Oracle Cloud SCM technical consulting, OIC & FBDI integrations, BI Publisher / OTBI reporting, and complex ticket resolution.
   - Primary CTA: `"Schedule a 15-Min Call"`.
   - Live SQL diagnostic terminal mockup demonstrating backend orchestration triage.
2. **Core Offerings**:
   - 4-card grid detailing:
     - **Integrations & APIs** (OIC Gen 3, FBDI pipelines, REST/SOAP, B2B/EDI)
     - **Custom Reporting** (BI Publisher RTF/eText, OTBI analytics, direct SQL tuning)
     - **Production Support Retainers** (DOO orchestration triage, hung shipment recovery, costing fixes)
     - **Quarterly Release Audits** (26A/B/C/D updates, Redwood UI & VBS business rule migrations)
3. **Open-Source Showcase**:
   - Feature highlight for **"SCM Redwood Quick-Jump"**, an upcoming Chrome Extension providing a `Cmd+K` / `Ctrl+K` command palette to navigate over 200+ Oracle Cloud SCM Redwood screens directly.
   - Includes `"Coming Soon to Chrome Web Store"` badge and GitHub repository link.
4. **Client Testimonials**:
   - 3 clean, anonymous client testimonial cards attributed by role and industry:
     - *Director of Supply Chain Operations, Industrial Manufacturing* (4,200+ stuck shipping lines recovered)
     - *Enterprise Apps Manager, Consumer Distribution* (Resilient OIC + Manhattan WMS integration)
     - *Oracle Practice Lead, Boutique Consulting Partner* (BI Publisher bursting and Redwood migrations)
5. **Latest Articles & Featured Series**:
   - Prominent banner for the **"5-Part Oracle Cloud SCM 26D Upgrade Readiness Series"**.
   - 3-column grid of technical articles dynamically queried from `src/content/blog/`.
6. **Contact Section & Footer**:
   - Static contact form ready for Formspree (`action="https://formspree.io/f/..."`).
   - Clean footer with legal trademarks disclaimer and links to `/rss.xml` and `/llms.txt`.

---

## Content Collections & Technical Articles

Configured in `src/content/config.ts` with validation for `title`, `description`, `pubDate`, `module`, `series`, and `seriesOrder`:

- `src/content/blog/26d-upgrade-readiness-part-1-redwood-scm.md`: Part 1 of the 26D Upgrade Readiness Series covering Redwood UI picking and order entry migrations.
- `src/content/blog/resolving-stuck-orchestration-orders-om.md`: Troubleshooting guide for DOO fulfillment task failures in Order Management.
- `src/content/blog/debugging-fbdi-import-errors-inventory.md`: Diagnostics for staging table exceptions in `INV_TRANSACTIONS_INTERFACE`.

### SEO & Structured Data
Every blog post layout automatically injects a `TechArticle` JSON-LD schema into `<head>`:
```json
{
  "@context": "https://schema.org",
  "@type": "TechArticle",
  "headline": "...",
  "description": "...",
  "datePublished": "...",
  "author": { "@type": "Organization", "name": "BeeTrie Technical Practice", "url": "https://beetrie.com" },
  "publisher": { "@type": "Organization", "name": "BeeTrie", "url": "https://beetrie.com" },
  "articleSection": "..."
}
```

### Machine-Readable Endpoints
- `/public/llms.txt`: Comprehensive AI and LLM context file for autonomous agents.
- `src/pages/rss.xml.ts`: Full RSS 2.0 feed generated via `@astrojs/rss`.

---

## Local Development & Build Commands

```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev

# Build static output to dist/
pnpm build

# Preview production build locally
pnpm preview
```
