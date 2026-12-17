import { defineCollection, z } from 'astro:content';

const modulesEnum = z.enum([
  'Inventory',
  'Order Management',
  'Procurement',
  'Manufacturing',
  'OIC',
  'Redwood UI',
  'Supply Chain Orchestration',
  'Supply Planning',
]);

const faqSchema = z
  .array(
    z.object({
      question: z.string(),
      answer: z.string(),
    })
  )
  .nullish();

const releaseSubnotesSchema = z
  .array(
    z.object({
      feature: z.string(),
      impact: z.string(),
      actionRequired: z.string().nullish(),
    })
  )
  .nullish();

// Standard Community & Troubleshooting Articles
const blog = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().max(160, 'Description must not exceed 160 characters for SEO'),
    pubDate: z.coerce.date(),
    module: modulesEnum,
    faq: faqSchema,
    author: z
      .string()
      .nullish()
      .transform((v) => v || 'BeeTrie Technical Practice'),
    readTime: z.string().nullish(),
    tags: z.array(z.string()).nullish(),
  }),
});

// SCM Release Upgrade Series & Subnotes
const releases = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    description: z.string().max(160, 'Description must not exceed 160 characters for SEO'),
    pubDate: z.coerce.date(),
    releaseVersion: z.string().min(1), // e.g., "26D", "27A", "27B"
    releaseNoteTitle: z.string().nullish(), // Optional Parent Release Note title
    partNumber: z.number().int().min(1),
    totalParts: z.number().int().min(1).nullish(),
    module: modulesEnum,
    actionRequired: z.enum([
      'Mandatory Action',
      'Opt-In Feature',
      'Regression Risk',
    ]),
    releaseSubnotes: releaseSubnotesSchema, // Specific subnotes or impacted features
    faq: faqSchema,
    author: z
      .string()
      .nullish()
      .transform((v) => v || 'BeeTrie Technical Practice'),
    readTime: z.string().nullish(),
    tags: z.array(z.string()).nullish(),
  }),
});

export const collections = {
  blog,
  releases,
};
