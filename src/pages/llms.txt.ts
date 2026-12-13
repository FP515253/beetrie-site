import { getCollection } from 'astro:content';
import type { APIRoute } from 'astro';
import { getSortedReleases, getReleaseVersions, getSeriesTotalParts } from '../utils/releases';

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = site ? site.toString().replace(/\/$/, '') : 'https://beetrie.netlify.app';

  const blogPosts = await getCollection('blog');
  const releasePosts = await getSortedReleases();

  // Sort community blog posts by date descending
  const sortedBlogs = blogPosts.sort(
    (a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf()
  );

  // Group release articles by releaseVersion (already sorted by version desc, partNumber asc)
  const releasesByVersion: Record<string, typeof releasePosts> = {};
  for (const release of releasePosts) {
    const version = release.data.releaseVersion;
    if (!releasesByVersion[version]) {
      releasesByVersion[version] = [];
    }
    releasesByVersion[version].push(release);
  }

  const sortedVersions = getReleaseVersions(releasePosts);

  let text = `# BeeTrie — Oracle Cloud SCM Technical Studio
> High-trust technical engineering studio specializing in Oracle Cloud Supply Chain Management (SCM), OIC Gen 3 pipelines, BI Publisher direct-SQL models, customised SCM companion software, DOO orchestration recovery, and quarterly upgrade readiness.

## Studio Details
- Name: BeeTrie
- Specialization: Oracle Cloud SCM, OIC Gen 3, FBDI Automated Feeds, BI Publisher, Customised SCM Software & Portals, DOO Order Orchestration, Redwood UI, VBS Business Rules
- Website: ${baseUrl}
- Contact: beetrie.consulting@gmail.com
- Response SLA: Under 4 business hours for active production emergencies

---

## Core Technical Offerings

1. Integrations & APIs
   - High-throughput OIC Gen 3 pipelines and automated FBDI feeds for 3PLs and WMS (Manhattan, Blue Yonder).
   - Event-driven REST & SOAP web services with dead-letter queue routing and replay protocols.
   - B2B/EDI transaction sets (EDI 850, 856, 810, 940, 945).

2. Reporting & Data
   - Direct SQL-tuned BI Publisher data models eliminating database query timeouts.
   - Pixel-perfect RTF, eText, and XSL-FO document templates (Commercial Invoices, BOL, Packing Slips).
   - Multi-subject-area OTBI analytics and automated bursting via SFTP/UCM.

3. Production Ticket Support
   - Tier-3 technical escalation for hung DOO fulfillment orders stuck in "Awaiting Shipping".
   - Clearance of split-line inventory reservation deadlocks and interface staging fallout.
   - Rapid triage for inventory and receiving transactions failing in staging interfaces.

4. Release Upgrade Audits
   - Pre-release regression testing and privilege diff audits for quarterly Oracle updates (26A/B/C/D).
   - Visual Builder Studio (VBS) express business rules migration from legacy Page Composer.
   - Redwood UI adoption roadmaps for Inventory, OM, and Procurement.

5. Customised Software & SCM Companion Apps
   - Warehouse floor barcode & mobile scan web apps integrated with Oracle Inventory REST APIs.
   - Exception & transactions failing reconciliation consoles with one-click payload replay.
   - Supplier & 3PL self-service portals for PO acknowledgments, ASN labels, and tracking.
   - Bespoke Chrome MV3 browser extensions and automated role/FBDI validation CLI tooling.

---

## Productivity Extension: SCM Compass (Redwood Quick-Jump)
- Description: Free productivity Chrome browser extension for Oracle Cloud SCM power users.
- Functionality: Provides a Cmd+K / Ctrl+K command palette to bypass slow navigation menus and jump directly to Redwood screens (e.g., Pick Waves, Transfers, POs, Reservations).
- Download Package: ${baseUrl}/downloads/beetrie-redwood-jump.zip
- Privacy: 100% client-side execution, zero analytics or telemetry.

---

## Oracle SCM Release Upgrade Series
`;

  // Render each release series group
  for (const version of sortedVersions) {
    const list = releasesByVersion[version];
    const totalParts = getSeriesTotalParts(releasePosts, version);
    text += `\n### Release ${version} Upgrade Roadmap (${list.length} Documented Parts)\n`;
    for (const post of list) {
      const url = `${baseUrl}/releases/${post.slug}/`;
      text += `- Part ${post.data.partNumber} of ${totalParts} [${post.data.actionRequired} · ${post.data.module}]: ${post.data.title}\n`;
      text += `  URL: ${url}\n`;
      text += `  Summary: ${post.data.description}\n`;
    }
  }

  text += `\n---\n\n## Community Articles & Troubleshooting Playbooks\n`;
  for (const blog of sortedBlogs) {
    const url = `${baseUrl}/blog/${blog.slug}/`;
    text += `- [${blog.data.module}] ${blog.data.title}\n`;
    text += `  URL: ${url}\n`;
    text += `  Summary: ${blog.data.description}\n`;
  }

  text += `\n---\n\n## Feeds & Machine Discovery
- RSS Feed: ${baseUrl}/rss.xml
- LLM Knowledge Context: ${baseUrl}/llms.txt
- Admin Markdown Studio: ${baseUrl}/admin/
`;

  return new Response(text, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
