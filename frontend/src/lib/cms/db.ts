import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import crypto from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import type {
  ApplicationStatus,
  CmsApplication,
  CmsBlog,
  CmsCaseStudy,
  CmsEvent,
  CmsEventRevision,
  CmsJob,
  CmsTechnology,
  CmsTechnologyRevision,
  EventCtaBannerConfig,
  EventCredibilityConfig,
  EventHeroConfig,
  EventHighlightCardConfig,
  EventHighlightsConfig,
  EventIntroConfig,
  EventMeetUsConfig,
  EventRecognitionsConfig,
  EventSectionConfig,
  EventShowcasingConfig,
  EventShowcasingServiceItem,
  EventStatus,
  JobStatus,
  PublishStatus,
  TechnologyHeroConfig,
  TechnologyOverviewConfig,
  TechnologyDeliveryProcessConfig,
  TechnologyFutureReadyConfig,
  TechnologyStackCategoryConfig,
  TechnologyStackLogoItem,
  TechnologyBenefitImageConfig,
  TechnologyBenefitItemConfig,
  TechnologyBenefitsConfig,
  TechnologySectionItem,
  TechnologySectionType,
  TechnologyServiceAccordionItem,
  TechnologyServicesConfig,
  TechnologyStatus,
  TechnologyWhyChooseCardConfig,
  TechnologyWhyChooseConfig,
} from './types';

let dbInstance: DatabaseSync | null = null;

function getDbPath(): string {
  const cwd = process.cwd();
  const localDataDir = cwd.endsWith('/frontend')
    ? path.join(cwd, 'data')
    : path.join(cwd, 'frontend', 'data');
  const localDbPath = path.join(localDataDir, 'webkorps-cms.db');

  if (!process.env.VERCEL && !process.env.AWS_LAMBDA_FUNCTION_NAME) {
    try {
      fs.mkdirSync(localDataDir, { recursive: true });
      fs.accessSync(localDataDir, fs.constants.W_OK);
      return localDbPath;
    } catch {
      // Fall back to OS temp directory if local path is read-only
    }
  }

  const tmpDir = path.join(os.tmpdir(), 'webkorps-cms');
  fs.mkdirSync(tmpDir, { recursive: true });
  const tmpDbPath = path.join(tmpDir, 'webkorps-cms.db');
  if (!fs.existsSync(tmpDbPath) && fs.existsSync(localDbPath)) {
    try {
      fs.copyFileSync(localDbPath, tmpDbPath);
    } catch {
      // Ignore copy failure; DatabaseSync will create and seed a fresh DB
    }
  }
  return tmpDbPath;
}

export function getCmsDb(): DatabaseSync {
  if (dbInstance) return dbInstance;
  const db = new DatabaseSync(getDbPath());
  db.exec(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS cms_blogs (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      category TEXT NOT NULL DEFAULT 'Engineering',
      author TEXT NOT NULL DEFAULT 'Webkorps Editorial',
      excerpt TEXT NOT NULL DEFAULT '',
      featuredImage TEXT NOT NULL DEFAULT '',
      blocksJson TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'DRAFT',
      seoTitle TEXT NOT NULL DEFAULT '',
      seoDescription TEXT NOT NULL DEFAULT '',
      publishedAt TEXT,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_case_studies (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      client TEXT NOT NULL DEFAULT '',
      industry TEXT NOT NULL DEFAULT 'Technology',
      appType TEXT NOT NULL DEFAULT 'Web Application',
      summary TEXT NOT NULL DEFAULT '',
      thumbnail TEXT NOT NULL DEFAULT '',
      metricsJson TEXT NOT NULL DEFAULT '[]',
      challenge TEXT NOT NULL DEFAULT '',
      solution TEXT NOT NULL DEFAULT '',
      results TEXT NOT NULL DEFAULT '',
      techStackJson TEXT NOT NULL DEFAULT '[]',
      testimonialQuote TEXT NOT NULL DEFAULT '',
      testimonialAuthor TEXT NOT NULL DEFAULT '',
      testimonialRole TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'DRAFT',
      seoTitle TEXT NOT NULL DEFAULT '',
      seoDescription TEXT NOT NULL DEFAULT '',
      publishedAt TEXT,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_jobs (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      department TEXT NOT NULL DEFAULT 'Engineering',
      employmentType TEXT NOT NULL DEFAULT 'Full-time',
      workMode TEXT NOT NULL DEFAULT 'Hybrid',
      location TEXT NOT NULL DEFAULT 'Indore, India',
      experience TEXT NOT NULL DEFAULT '2-5 Years',
      summary TEXT NOT NULL DEFAULT '',
      responsibilitiesJson TEXT NOT NULL DEFAULT '[]',
      requirementsJson TEXT NOT NULL DEFAULT '[]',
      benefitsJson TEXT NOT NULL DEFAULT '[]',
      status TEXT NOT NULL DEFAULT 'DRAFT',
      publishedAt TEXT,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_applications (
      id TEXT PRIMARY KEY,
      jobId TEXT NOT NULL,
      jobTitle TEXT NOT NULL,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL DEFAULT '',
      experience TEXT NOT NULL DEFAULT '',
      linkedinUrl TEXT NOT NULL DEFAULT '',
      coverNote TEXT NOT NULL DEFAULT '',
      resumeName TEXT NOT NULL DEFAULT '',
      resumePath TEXT NOT NULL DEFAULT '',
      status TEXT NOT NULL DEFAULT 'NEW',
      notes TEXT NOT NULL DEFAULT '',
      createdAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_events (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      eventType TEXT NOT NULL DEFAULT 'Conference',
      subtitle TEXT NOT NULL DEFAULT '',
      shortDescription TEXT NOT NULL DEFAULT '',
      fullDescription TEXT NOT NULL DEFAULT '',
      organizer TEXT NOT NULL DEFAULT 'Webkorps',
      location TEXT NOT NULL DEFAULT '',
      city TEXT NOT NULL DEFAULT '',
      country TEXT NOT NULL DEFAULT '',
      venue TEXT NOT NULL DEFAULT '',
      startDate TEXT NOT NULL DEFAULT '',
      endDate TEXT NOT NULL DEFAULT '',
      startTime TEXT NOT NULL DEFAULT '',
      endTime TEXT NOT NULL DEFAULT '',
      timezone TEXT NOT NULL DEFAULT 'UTC',
      heroImage TEXT NOT NULL DEFAULT '',
      featuredImage TEXT NOT NULL DEFAULT '',
      galleryJson TEXT NOT NULL DEFAULT '[]',
      ctaLabel TEXT NOT NULL DEFAULT 'Schedule a Meeting',
      ctaUrl TEXT NOT NULL DEFAULT '/contact-us',
      ctaType TEXT NOT NULL DEFAULT 'Schedule a Meeting',
      ctaNewTab INTEGER NOT NULL DEFAULT 0,
      contactEmail TEXT NOT NULL DEFAULT 'contact@webkorps.com',
      highlightsJson TEXT NOT NULL DEFAULT '[]',
      showcasingJson TEXT NOT NULL DEFAULT '[]',
      relatedSolutionsJson TEXT NOT NULL DEFAULT '[]',
      sectionsJson TEXT NOT NULL DEFAULT '[]',
      isFeatured INTEGER NOT NULL DEFAULT 0,
      showOnLanding INTEGER NOT NULL DEFAULT 1,
      showInFooter INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'DRAFT',
      scheduledAt TEXT,
      seoTitle TEXT NOT NULL DEFAULT '',
      seoDescription TEXT NOT NULL DEFAULT '',
      ogImage TEXT NOT NULL DEFAULT '',
      canonicalUrl TEXT NOT NULL DEFAULT '',
      socialTitle TEXT NOT NULL DEFAULT '',
      socialDescription TEXT NOT NULL DEFAULT '',
      publishedAt TEXT,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_event_revisions (
      id TEXT PRIMARY KEY,
      eventId TEXT NOT NULL,
      revisionNumber INTEGER NOT NULL,
      summary TEXT NOT NULL DEFAULT '',
      snapshotJson TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );
  `);
  try {
    db.exec(`ALTER TABLE cms_events ADD COLUMN heroConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_events ADD COLUMN introConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_events ADD COLUMN aboutConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_events ADD COLUMN highlightsConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_events ADD COLUMN showcasingConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_events ADD COLUMN ctaBannerConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_events ADD COLUMN meetUsConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_events ADD COLUMN credibilityConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_events ADD COLUMN recognitionsConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }

  db.exec(`
    CREATE TABLE IF NOT EXISTS cms_technologies (
      id TEXT PRIMARY KEY,
      name TEXT NOT NULL,
      slug TEXT NOT NULL UNIQUE,
      previousSlugsJson TEXT NOT NULL DEFAULT '[]',
      category TEXT NOT NULL DEFAULT 'Backend Development',
      shortDescription TEXT NOT NULL DEFAULT '',
      fullDescription TEXT NOT NULL DEFAULT '',
      logoUrl TEXT NOT NULL DEFAULT '',
      featuredImage TEXT NOT NULL DEFAULT '',
      showOnListing INTEGER NOT NULL DEFAULT 1,
      status TEXT NOT NULL DEFAULT 'DRAFT',
      scheduledAt TEXT,
      heroConfigJson TEXT NOT NULL DEFAULT '{}',
      sectionsJson TEXT NOT NULL DEFAULT '[]',
      seoTitle TEXT NOT NULL DEFAULT '',
      seoDescription TEXT NOT NULL DEFAULT '',
      canonicalUrl TEXT NOT NULL DEFAULT '',
      ogTitle TEXT NOT NULL DEFAULT '',
      ogDescription TEXT NOT NULL DEFAULT '',
      ogImage TEXT NOT NULL DEFAULT '',
      noIndex INTEGER NOT NULL DEFAULT 0,
      publishedAt TEXT,
      updatedAt TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS cms_technology_revisions (
      id TEXT PRIMARY KEY,
      technologyId TEXT NOT NULL,
      revisionNumber INTEGER NOT NULL,
      summary TEXT NOT NULL DEFAULT '',
      snapshotJson TEXT NOT NULL,
      createdAt TEXT NOT NULL
    );
  `);

  try {
    db.exec(`ALTER TABLE cms_technologies ADD COLUMN overviewConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_technologies ADD COLUMN whyChooseConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_technologies ADD COLUMN servicesConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_technologies ADD COLUMN deliveryProcessConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_technologies ADD COLUMN benefitsConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }
  try {
    db.exec(`ALTER TABLE cms_technologies ADD COLUMN futureReadyConfigJson TEXT NOT NULL DEFAULT '{}'`);
  } catch {
    // Column already exists
  }

  dbInstance = db;
  seedDefaultEventIfEmpty(db);
  seedDefaultTechnologiesIfEmpty(db);
  seedDefaultBlogsIfEmpty(db);
  return db;
}

export function slugify(input: string): string {
  return (
    input
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '') || `item-${Date.now()}`
  );
}

function uid(prefix: string): string {
  return `${prefix}_${crypto.randomUUID().slice(0, 8)}`;
}

function parseJson<T>(raw: unknown, fallback: T): T {
  try {
    return typeof raw === 'string' ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

// ─── BLOGS ────────────────────────────────────────────────────────────────────

function mapBlog(row: any): CmsBlog {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    category: row.category,
    author: row.author,
    excerpt: row.excerpt,
    featuredImage: row.featuredImage,
    blocks: parseJson(row.blocksJson, []),
    status: row.status as PublishStatus,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    publishedAt: row.publishedAt ?? null,
    updatedAt: row.updatedAt,
  };
}

export function listBlogs(onlyPublished = false): CmsBlog[] {
  const db = getCmsDb();
  const sql = onlyPublished
    ? `SELECT * FROM cms_blogs WHERE status = 'PUBLISHED' ORDER BY publishedAt DESC, updatedAt DESC`
    : `SELECT * FROM cms_blogs ORDER BY updatedAt DESC`;
  return db.prepare(sql).all().map(mapBlog);
}

export function getBlogById(id: string): CmsBlog | null {
  const row = getCmsDb().prepare(`SELECT * FROM cms_blogs WHERE id = ?`).get(id);
  return row ? mapBlog(row) : null;
}

export function getBlogBySlug(slug: string, onlyPublished = true): CmsBlog | null {
  const sql = onlyPublished
    ? `SELECT * FROM cms_blogs WHERE slug = ? AND status = 'PUBLISHED'`
    : `SELECT * FROM cms_blogs WHERE slug = ?`;
  const row = getCmsDb().prepare(sql).get(slug);
  return row ? mapBlog(row) : null;
}

export function createBlog(input: { title: string; slug?: string; category?: string }): CmsBlog {
  const db = getCmsDb();
  const id = uid('blog');
  const now = new Date().toISOString();
  const baseSlug = slugify(input.slug || input.title);
  const existing = getBlogBySlug(baseSlug, false);
  const slug = existing ? `${baseSlug}-${id.slice(-4)}` : baseSlug;

  db.prepare(
    `INSERT INTO cms_blogs (id, title, slug, category, author, excerpt, featuredImage, blocksJson, status, seoTitle, seoDescription, publishedAt, updatedAt)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, 'DRAFT', ?, '', NULL, ?)`
  ).run(
    id,
    input.title.trim() || 'Untitled Article',
    slug,
    input.category || 'Engineering',
    'Webkorps Editorial',
    '',
    '/images/blog-default-hero.png',
    JSON.stringify([
      { id: 'blk_1', type: 'heading', level: 'h2', text: 'Introduction' },
      { id: 'blk_2', type: 'paragraph', text: 'Write your article introduction here...' },
    ]),
    input.title.trim() || 'Untitled Article',
    now
  );
  return getBlogById(id)!;
}

export function updateBlog(id: string, patch: Partial<CmsBlog>): CmsBlog | null {
  const existing = getBlogById(id);
  if (!existing) return null;
  const now = new Date().toISOString();
  const nextStatus = patch.status ?? existing.status;
  const nextPublishedAt =
    nextStatus === 'PUBLISHED' ? existing.publishedAt || now : patch.status === 'DRAFT' ? null : existing.publishedAt;

  getCmsDb()
    .prepare(
      `UPDATE cms_blogs SET
        title = ?, slug = ?, category = ?, author = ?, excerpt = ?, featuredImage = ?,
        blocksJson = ?, status = ?, seoTitle = ?, seoDescription = ?, publishedAt = ?, updatedAt = ?
       WHERE id = ?`
    )
    .run(
      patch.title ?? existing.title,
      slugify(patch.slug ?? existing.slug),
      patch.category ?? existing.category,
      patch.author ?? existing.author,
      patch.excerpt ?? existing.excerpt,
      patch.featuredImage ?? existing.featuredImage,
      JSON.stringify(patch.blocks ?? existing.blocks),
      nextStatus,
      patch.seoTitle ?? existing.seoTitle,
      patch.seoDescription ?? existing.seoDescription,
      nextPublishedAt,
      now,
      id
    );
  return getBlogById(id);
}

export function deleteBlog(id: string): boolean {
  const res = getCmsDb().prepare(`DELETE FROM cms_blogs WHERE id = ?`).run(id);
  return Number(res.changes) > 0;
}

// ─── CASE STUDIES ─────────────────────────────────────────────────────────────

function mapCaseStudy(row: any): CmsCaseStudy {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    client: row.client,
    industry: row.industry,
    appType: row.appType,
    summary: row.summary,
    thumbnail: row.thumbnail,
    metrics: parseJson(row.metricsJson, []),
    challenge: row.challenge,
    solution: row.solution,
    results: row.results,
    techStack: parseJson(row.techStackJson, []),
    testimonialQuote: row.testimonialQuote,
    testimonialAuthor: row.testimonialAuthor,
    testimonialRole: row.testimonialRole,
    status: row.status as PublishStatus,
    seoTitle: row.seoTitle,
    seoDescription: row.seoDescription,
    publishedAt: row.publishedAt ?? null,
    updatedAt: row.updatedAt,
  };
}

export function listCaseStudies(onlyPublished = false): CmsCaseStudy[] {
  const sql = onlyPublished
    ? `SELECT * FROM cms_case_studies WHERE status = 'PUBLISHED' ORDER BY publishedAt DESC, updatedAt DESC`
    : `SELECT * FROM cms_case_studies ORDER BY updatedAt DESC`;
  return getCmsDb().prepare(sql).all().map(mapCaseStudy);
}

export function getCaseStudyById(id: string): CmsCaseStudy | null {
  const row = getCmsDb().prepare(`SELECT * FROM cms_case_studies WHERE id = ?`).get(id);
  return row ? mapCaseStudy(row) : null;
}

export function getCaseStudyBySlug(slug: string, onlyPublished = true): CmsCaseStudy | null {
  const sql = onlyPublished
    ? `SELECT * FROM cms_case_studies WHERE slug = ? AND status = 'PUBLISHED'`
    : `SELECT * FROM cms_case_studies WHERE slug = ?`;
  const row = getCmsDb().prepare(sql).get(slug);
  return row ? mapCaseStudy(row) : null;
}

export function createCaseStudy(input: { title: string; client?: string; industry?: string }): CmsCaseStudy {
  const id = uid('cs');
  const now = new Date().toISOString();
  const baseSlug = slugify(input.title);
  const slug = getCaseStudyBySlug(baseSlug, false) ? `${baseSlug}-${id.slice(-4)}` : baseSlug;

  getCmsDb()
    .prepare(
      `INSERT INTO cms_case_studies (
        id, title, slug, client, industry, appType, summary, thumbnail, metricsJson,
        challenge, solution, results, techStackJson, testimonialQuote, testimonialAuthor, testimonialRole,
        status, seoTitle, seoDescription, publishedAt, updatedAt
      ) VALUES (?, ?, ?, ?, ?, 'Web Application', '', '', ?, '', '', '', ?, '', '', '', 'DRAFT', ?, '', NULL, ?)`
    )
    .run(
      id,
      input.title.trim() || 'Untitled Case Study',
      slug,
      input.client || 'Enterprise Client',
      input.industry || 'Logistics',
      JSON.stringify([
        { value: '42%', label: 'Faster Operations' },
        { value: '99.9%', label: 'System Uptime' },
        { value: '3x', label: 'Throughput Scale' },
      ]),
      JSON.stringify(['Next.js', 'Node.js', 'PostgreSQL', 'AWS']),
      input.title.trim() || 'Untitled Case Study',
      now
    );
  return getCaseStudyById(id)!;
}

export function updateCaseStudy(id: string, patch: Partial<CmsCaseStudy>): CmsCaseStudy | null {
  const existing = getCaseStudyById(id);
  if (!existing) return null;
  const now = new Date().toISOString();
  const nextStatus = patch.status ?? existing.status;
  const nextPublishedAt =
    nextStatus === 'PUBLISHED' ? existing.publishedAt || now : patch.status === 'DRAFT' ? null : existing.publishedAt;

  getCmsDb()
    .prepare(
      `UPDATE cms_case_studies SET
        title = ?, slug = ?, client = ?, industry = ?, appType = ?, summary = ?, thumbnail = ?,
        metricsJson = ?, challenge = ?, solution = ?, results = ?, techStackJson = ?,
        testimonialQuote = ?, testimonialAuthor = ?, testimonialRole = ?,
        status = ?, seoTitle = ?, seoDescription = ?, publishedAt = ?, updatedAt = ?
       WHERE id = ?`
    )
    .run(
      patch.title ?? existing.title,
      slugify(patch.slug ?? existing.slug),
      patch.client ?? existing.client,
      patch.industry ?? existing.industry,
      patch.appType ?? existing.appType,
      patch.summary ?? existing.summary,
      patch.thumbnail ?? existing.thumbnail,
      JSON.stringify(patch.metrics ?? existing.metrics),
      patch.challenge ?? existing.challenge,
      patch.solution ?? existing.solution,
      patch.results ?? existing.results,
      JSON.stringify(patch.techStack ?? existing.techStack),
      patch.testimonialQuote ?? existing.testimonialQuote,
      patch.testimonialAuthor ?? existing.testimonialAuthor,
      patch.testimonialRole ?? existing.testimonialRole,
      nextStatus,
      patch.seoTitle ?? existing.seoTitle,
      patch.seoDescription ?? existing.seoDescription,
      nextPublishedAt,
      now,
      id
    );
  return getCaseStudyById(id);
}

export function deleteCaseStudy(id: string): boolean {
  const res = getCmsDb().prepare(`DELETE FROM cms_case_studies WHERE id = ?`).run(id);
  return Number(res.changes) > 0;
}

// ─── JOBS & APPLICATIONS ──────────────────────────────────────────────────────

function mapJob(row: any): CmsJob {
  return {
    id: row.id,
    title: row.title,
    slug: row.slug,
    department: row.department,
    employmentType: row.employmentType,
    workMode: row.workMode,
    location: row.location,
    experience: row.experience,
    summary: row.summary,
    responsibilities: parseJson(row.responsibilitiesJson, []),
    requirements: parseJson(row.requirementsJson, []),
    benefits: parseJson(row.benefitsJson, []),
    status: row.status as JobStatus,
    publishedAt: row.publishedAt ?? null,
    updatedAt: row.updatedAt,
  };
}

export function listJobs(onlyOpen = false): CmsJob[] {
  const sql = onlyOpen
    ? `SELECT * FROM cms_jobs WHERE status = 'OPEN' ORDER BY publishedAt DESC, updatedAt DESC`
    : `SELECT * FROM cms_jobs ORDER BY updatedAt DESC`;
  return getCmsDb().prepare(sql).all().map(mapJob);
}

export function getJobById(id: string): CmsJob | null {
  const row = getCmsDb().prepare(`SELECT * FROM cms_jobs WHERE id = ?`).get(id);
  return row ? mapJob(row) : null;
}

export function getJobBySlug(slug: string, onlyOpen = true): CmsJob | null {
  const sql = onlyOpen
    ? `SELECT * FROM cms_jobs WHERE slug = ? AND status = 'OPEN'`
    : `SELECT * FROM cms_jobs WHERE slug = ?`;
  const row = getCmsDb().prepare(sql).get(slug);
  return row ? mapJob(row) : null;
}

export function createJob(input: { title: string; department?: string; location?: string }): CmsJob {
  const id = uid('job');
  const now = new Date().toISOString();
  const baseSlug = slugify(input.title);
  const slug = getJobBySlug(baseSlug, false) ? `${baseSlug}-${id.slice(-4)}` : baseSlug;

  getCmsDb()
    .prepare(
      `INSERT INTO cms_jobs (
        id, title, slug, department, employmentType, workMode, location, experience,
        summary, responsibilitiesJson, requirementsJson, benefitsJson, status, publishedAt, updatedAt
      ) VALUES (?, ?, ?, ?, 'Full-time', 'Hybrid', ?, '2-5 Years', '', ?, ?, ?, 'DRAFT', NULL, ?)`
    )
    .run(
      id,
      input.title.trim() || 'Untitled Position',
      slug,
      input.department || 'Engineering',
      input.location || 'Indore, India',
      JSON.stringify(['Architect and ship scalable full-stack applications', 'Collaborate with product and design teams']),
      JSON.stringify(['3+ years of TypeScript / React / Node.js experience', 'Strong SQL and system design fundamentals']),
      JSON.stringify(['Flexible hybrid work model', 'Health insurance & annual learning stipend']),
      now
    );
  return getJobById(id)!;
}

export function updateJob(id: string, patch: Partial<CmsJob>): CmsJob | null {
  const existing = getJobById(id);
  if (!existing) return null;
  const now = new Date().toISOString();
  const nextStatus = patch.status ?? existing.status;
  const nextPublishedAt =
    nextStatus === 'OPEN' ? existing.publishedAt || now : existing.publishedAt;

  getCmsDb()
    .prepare(
      `UPDATE cms_jobs SET
        title = ?, slug = ?, department = ?, employmentType = ?, workMode = ?, location = ?,
        experience = ?, summary = ?, responsibilitiesJson = ?, requirementsJson = ?, benefitsJson = ?,
        status = ?, publishedAt = ?, updatedAt = ?
       WHERE id = ?`
    )
    .run(
      patch.title ?? existing.title,
      slugify(patch.slug ?? existing.slug),
      patch.department ?? existing.department,
      patch.employmentType ?? existing.employmentType,
      patch.workMode ?? existing.workMode,
      patch.location ?? existing.location,
      patch.experience ?? existing.experience,
      patch.summary ?? existing.summary,
      JSON.stringify(patch.responsibilities ?? existing.responsibilities),
      JSON.stringify(patch.requirements ?? existing.requirements),
      JSON.stringify(patch.benefits ?? existing.benefits),
      nextStatus,
      nextPublishedAt,
      now,
      id
    );
  return getJobById(id);
}

export function deleteJob(id: string): boolean {
  const res = getCmsDb().prepare(`DELETE FROM cms_jobs WHERE id = ?`).run(id);
  return Number(res.changes) > 0;
}

export function createApplication(input: Omit<CmsApplication, 'id' | 'status' | 'notes' | 'createdAt'>): CmsApplication {
  const id = uid('app');
  const now = new Date().toISOString();
  getCmsDb()
    .prepare(
      `INSERT INTO cms_applications (id, jobId, jobTitle, name, email, phone, experience, linkedinUrl, coverNote, resumeName, resumePath, status, notes, createdAt)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'NEW', '', ?)`
    )
    .run(
      id,
      input.jobId,
      input.jobTitle,
      input.name,
      input.email,
      input.phone,
      input.experience,
      input.linkedinUrl,
      input.coverNote,
      input.resumeName,
      input.resumePath,
      now
    );
  return getCmsDb().prepare(`SELECT * FROM cms_applications WHERE id = ?`).get(id) as unknown as CmsApplication;
}

export function listApplications(): CmsApplication[] {
  return getCmsDb().prepare(`SELECT * FROM cms_applications ORDER BY createdAt DESC`).all() as unknown as CmsApplication[];
}

export function getApplicationById(id: string): CmsApplication | null {
  const row = getCmsDb().prepare(`SELECT * FROM cms_applications WHERE id = ?`).get(id);
  return (row as unknown as CmsApplication) || null;
}

export function updateApplication(id: string, patch: { status?: ApplicationStatus; notes?: string }): CmsApplication | null {
  const existing = getApplicationById(id);
  if (!existing) return null;
  getCmsDb()
    .prepare(`UPDATE cms_applications SET status = ?, notes = ? WHERE id = ?`)
    .run(patch.status ?? existing.status, patch.notes ?? existing.notes, id);
  return getApplicationById(id);
}

export function getCmsStats() {
  const db = getCmsDb();
  const count = (sql: string) => Number((db.prepare(sql).get() as any)?.c || 0);
  return {
    totalBlogs: count(`SELECT COUNT(*) as c FROM cms_blogs`),
    publishedBlogs: count(`SELECT COUNT(*) as c FROM cms_blogs WHERE status = 'PUBLISHED'`),
    totalCaseStudies: count(`SELECT COUNT(*) as c FROM cms_case_studies`),
    publishedCaseStudies: count(`SELECT COUNT(*) as c FROM cms_case_studies WHERE status = 'PUBLISHED'`),
    totalJobs: count(`SELECT COUNT(*) as c FROM cms_jobs`),
    openJobs: count(`SELECT COUNT(*) as c FROM cms_jobs WHERE status = 'OPEN'`),
    totalApplications: count(`SELECT COUNT(*) as c FROM cms_applications`),
    newApplications: count(`SELECT COUNT(*) as c FROM cms_applications WHERE status = 'NEW'`),
    totalEvents: count(`SELECT COUNT(*) as c FROM cms_events`),
    publishedEvents: count(`SELECT COUNT(*) as c FROM cms_events WHERE status = 'PUBLISHED'`),
  };
}

// ─── EVENTS ───────────────────────────────────────────────────────────────────

export const DEFAULT_EVENT_SECTIONS: EventSectionConfig[] = [
  { key: 'hero', label: 'Upcoming Event Hero', visible: true },
  { key: 'intro', label: 'Featured Event Introduction', visible: true },
  { key: 'about', label: 'About the Event', visible: true },
  { key: 'highlights', label: 'Why Webkorps Is Participating', visible: true },
  { key: 'showcasing', label: "What We're Showcasing", visible: true },
  { key: 'gallery', label: 'Event Image Gallery', visible: false },
  { key: 'cta_banner', label: 'Event CTA Banner', visible: true },
  { key: 'related', label: 'Related Solutions', visible: true },
  { key: 'meet_us', label: 'Meet Us at the Event', visible: true },
  { key: 'credibility', label: 'Company Credibility', visible: true },
  { key: 'recognitions', label: 'Recognised By Top Organizations', visible: true },
  { key: 'testimonials', label: 'Client Testimonials & Final CTA', visible: true },
];

function seedDefaultEventIfEmpty(db: DatabaseSync) {
  const existing = Number((db.prepare(`SELECT COUNT(*) as c FROM cms_events`).get() as any)?.c || 0);
  if (existing > 0) return;

  const now = new Date().toISOString();
  const highlights = [
    { id: 'h1', title: 'Smart Solutions', description: 'Solving business challenges with scalable digital solutions.' },
    { id: 'h2', title: 'Collaborative Innovation', description: 'Building smarter solutions through shared expertise.' },
    { id: 'h3', title: 'Ideas to Impact', description: 'Turning business visions into digital reality.' },
    { id: 'h4', title: 'Global Expertise', description: 'Bringing global insights to local business needs.' },
    { id: 'h5', title: 'Tech Excellence', description: 'Driving growth through AI, 5G, cloud, and IoT.' },
  ];
  const showcasing = [
    { id: 's1', title: 'Logistics & Supply Chain', description: 'Real-time dispatch, fleet telemetry, and automated hub operations.', href: '/industries/logistics' },
    { id: 's2', title: 'Mobile App Development', description: 'Cross-platform and native mobile experiences engineered for scale.', href: '/services/mobile-app-development' },
    { id: 's3', title: 'Web Development', description: 'High-speed, accessible web platforms built for modern enterprises.', href: '/services/web-development' },
    { id: 's4', title: 'Enterprise Software Development', description: 'Resilient core systems tailored to complex operational workflows.', href: '/services/enterprise-software-development' },
    { id: 's5', title: 'AI-ML Development', description: 'Predictive analytics, computer vision, and intelligent automation.', href: '/services/ai-ml-development' },
    { id: 's6', title: 'Blockchain Solutions', description: 'Traceable, tamper-proof digital ledgers and smart contracts.', href: '/services/blockchain-development' },
    { id: 's7', title: 'IoT Application Development', description: 'Connected device ecosystems and edge telemetry pipelines.', href: '/services/iot-application-development' },
    { id: 's8', title: 'Cloud Application Development', description: 'Cloud-native architectures on AWS, Azure, and GCP.', href: '/services/cloud-application-development' },
    { id: 's9', title: 'E-Commerce Development', description: 'Omnichannel storefronts and distributed order management.', href: '/services/ecommerce-solutions' },
    { id: 's10', title: 'IT Staff Augmentation', description: 'Dedicated senior engineering squads integrated into your delivery.', href: '/services/it-staff-augmentation' },
    { id: 's11', title: 'Managed IT Services', description: '24/7 infrastructure monitoring, DevOps, and SLA-backed operations.', href: '/services/managed-it-services' },
  ];
  const related = [
    { id: 'r1', title: 'Healthcare', description: 'Smart systems to improve care, efficiency, and data management.', href: '/industries/healthcare' },
    { id: 'r2', title: 'Banking & Finance', description: 'Secure and scalable solutions for modern financial systems.', href: '/industries/fintech' },
  ];

  db.prepare(
    `INSERT INTO cms_events (
      id, name, slug, eventType, subtitle, shortDescription, fullDescription, organizer,
      location, city, country, venue, startDate, endDate, startTime, endTime, timezone,
      heroImage, featuredImage, galleryJson, ctaLabel, ctaUrl, ctaType, ctaNewTab, contactEmail,
      highlightsJson, showcasingJson, relatedSolutionsJson, sectionsJson,
      isFeatured, showOnLanding, showInFooter, status, scheduledAt,
      seoTitle, seoDescription, ogImage, canonicalUrl, socialTitle, socialDescription,
      publishedAt, updatedAt
    ) VALUES (?, ?, ?, 'Exhibition', ?, ?, ?, 'Webkorps', ?, ?, ?, ?, ?, ?, '09:00', '18:00', 'CET', ?, ?, '[]', 'Schedule a Meeting', '/contact-us', 'Schedule a Meeting', 0, 'contact@webkorps.com', ?, ?, ?, ?, 1, 1, 1, 'PUBLISHED', NULL, ?, ?, '', '/events/mwc-barcelona-2027', ?, ?, ?, ?)`
  ).run(
    'evt_mwc_2027',
    'MWC Barcelona 2027',
    'mwc-barcelona-2027',
    'Explore industry trends, expert perspectives, and innovative ideas shaping the future of business.',
    'Webkorps is thrilled to announce our participation at MWC Barcelona 2027, where innovation meets enterprise transformation at the heart of the connectivity revolution.',
    'MWC Barcelona 2027 is a leading global technology event bringing together innovators, industry leaders, and decision-makers to explore the future of connectivity and digital transformation.\n\nFrom 5G and AI to IoT, cloud, and enterprise mobility, our team will showcase next-gen solutions helping businesses solve complex challenges and unlock new growth opportunities.',
    'Barcelona, Spain',
    'Barcelona',
    'Spain',
    'Fira Gran Via, Barcelona',
    '2027-03-01',
    '2027-03-04',
    '/images/events/mwc-barcelona.png',
    '/images/events/showcasing-mwc.png',
    JSON.stringify(highlights),
    JSON.stringify(showcasing),
    JSON.stringify(related),
    JSON.stringify(DEFAULT_EVENT_SECTIONS),
    'Webkorps at MWC Barcelona 2027 | Events | Webkorps',
    'Connect with Webkorps at MWC Barcelona 2027 to explore AI, cloud, IoT, and enterprise software solutions.',
    'Webkorps at MWC Barcelona 2027',
    'Schedule a meeting with Webkorps leadership at MWC Barcelona 2027.',
    now,
    now
  );
}

export function defaultHeroConfig(eventName = ''): EventHeroConfig {
  return {
    heroLabel: 'Upcoming Event',
    headingPrefix: 'Webkorps at',
    highlightedText: eventName,
    showDate: true,
    showLocation: true,
    showCountdown: true,
    leftImage: {
      url: '',
      alt: 'Event left showcase',
      width: 158,
      height: 158,
      posX: 0,
      posY: 0,
      rotate: -12,
      borderRadius: 16,
      fit: 'cover',
      cropZoom: 1,
      cropX: 0,
      cropY: 0,
      visible: true,
    },
    rightImage: {
      url: '',
      alt: 'Event right showcase',
      width: 158,
      height: 158,
      posX: 0,
      posY: 0,
      rotate: 12,
      borderRadius: 16,
      fit: 'cover',
      cropZoom: 1,
      cropX: 0,
      cropY: 0,
      visible: true,
    },
    countdown: {
      mode: 'AUTO',
      afterMode: 'EVENT_LIVE',
      afterCustomText: 'Event Live',
      customText: 'Registration Open',
      fontSize: 28,
      fontWeight: '700',
      textColor: '#FFFFFF',
      backgroundColor: '#1887C9',
      textAlign: 'center',
    },
  };
}

function mergeHeroConfig(rawJson: unknown, eventName: string): EventHeroConfig {
  const base = defaultHeroConfig(eventName);
  const parsed = parseJson<Partial<EventHeroConfig>>(rawJson, {});
  return {
    ...base,
    ...parsed,
    leftImage: { ...base.leftImage, ...(parsed.leftImage || {}) },
    rightImage: { ...base.rightImage, ...(parsed.rightImage || {}) },
    countdown: { ...base.countdown, ...(parsed.countdown || {}) },
  };
}

function defaultIntroConfig(row: any): EventIntroConfig {
  const name = row?.name || 'Event';
  const shortDesc =
    row?.shortDescription ||
    `Join Webkorps at ${name} to explore enterprise AI, cloud, and custom software engineering.`;
  const fullDesc = row?.fullDescription || '';
  const paragraphs = [
    {
      id: 'intro_p1',
      text: shortDesc,
      fontSize: 17,
      fontWeight: '400' as const,
      lineHeight: 1.65,
      color: '#475569',
      align: 'left' as const,
    },
  ];
  if (fullDesc) {
    paragraphs.push({
      id: 'intro_p2',
      text: fullDesc,
      fontSize: 17,
      fontWeight: '400' as const,
      lineHeight: 1.65,
      color: '#475569',
      align: 'left' as const,
    });
  }
  return {
    visible: true,
    image: {
      url: row?.heroImage || '',
      alt: name,
      widthPercent: 52,
      heightPx: 540,
      aspectRatio: 'auto',
      fit: 'cover',
      cropZoom: 1,
      cropX: 50,
      cropY: 50,
      borderRadius: 0,
      align: 'left',
    },
    heading: {
      text: `Webkorps is Ready for ${name}`,
      fontFamily: 'inherit',
      fontSize: 38,
      fontWeight: '700',
      lineHeight: 1.2,
      letterSpacing: -0.5,
      color: '#0F172A',
      align: 'left',
      maxWidthPx: 560,
    },
    paragraphs,
    cta: {
      label: row?.ctaLabel || 'Schedule a Meeting',
      url: row?.ctaUrl || '/contact-us',
      linkType: (row?.ctaUrl || '').startsWith('http') ? 'external' : 'internal',
      openInNewTab: Boolean(row?.ctaNewTab),
      bgColor: '#1887C9',
      textColor: '#FFFFFF',
      fontSize: 15,
      fontWeight: '600',
      paddingX: 24,
      paddingY: 13,
      borderRadius: 9999,
      width: 'auto',
      showIcon: true,
      icon: 'arrow-up-right',
      iconPosition: 'right',
      align: 'left',
    },
    layout: {
      imagePosition: 'left',
      imageWidthPercent: 52,
      contentWidthPercent: 56,
      panelBackground: '#F8FAFC',
      panelPaddingPx: 52,
      verticalAlign: 'center',
      horizontalAlign: 'start',
      overlapPx: 110,
      paddingTopPx: 72,
      paddingBottomPx: 72,
    },
  };
}

function mergeIntroConfig(rawJson: unknown, row: any): EventIntroConfig {
  const base = defaultIntroConfig(row);
  const parsed = parseJson<Partial<EventIntroConfig>>(rawJson, {});
  return {
    ...base,
    ...parsed,
    image: { ...base.image, ...(parsed.image || {}) },
    heading: { ...base.heading, ...(parsed.heading || {}) },
    paragraphs: Array.isArray(parsed.paragraphs) && parsed.paragraphs.length > 0 ? parsed.paragraphs : base.paragraphs,
    cta: { ...base.cta, ...(parsed.cta || {}) },
    layout: { ...base.layout, ...(parsed.layout || {}) },
  };
}

function defaultAboutConfig(row: any): EventIntroConfig {
  const base = defaultIntroConfig(row);
  const name = row?.name || 'Event';
  const aboutText =
    row?.fullDescription ||
    row?.shortDescription ||
    `${name} brings together global innovators, industry leaders, and decision-makers to explore the future of connectivity and digital transformation.`;
  return {
    ...base,
    image: {
      ...base.image,
      url: row?.featuredImage || '',
      alt: `About ${name}`,
    },
    heading: {
      ...base.heading,
      text: `About ${name}`,
    },
    paragraphs: [
      {
        id: 'about_p1',
        text: aboutText,
        fontSize: 17,
        fontWeight: '400',
        lineHeight: 1.65,
        color: '#475569',
        align: 'left',
      },
    ],
    layout: {
      ...base.layout,
      imagePosition: 'right',
    },
  };
}

function mergeAboutConfig(rawJson: unknown, row: any): EventIntroConfig {
  const base = defaultAboutConfig(row);
  const parsed = parseJson<Partial<EventIntroConfig>>(rawJson, {});
  return {
    ...base,
    ...parsed,
    image: { ...base.image, ...(parsed.image || {}) },
    heading: { ...base.heading, ...(parsed.heading || {}) },
    paragraphs: Array.isArray(parsed.paragraphs) && parsed.paragraphs.length > 0 ? parsed.paragraphs : base.paragraphs,
    cta: { ...base.cta, ...(parsed.cta || {}) },
    layout: { ...base.layout, ...(parsed.layout || {}) },
  };
}

function makeHighlightCard(id: string, title: string, description: string): EventHighlightCardConfig {
  return {
    id,
    title,
    description,
    visible: true,
    titleFontSize: 22,
    titleFontWeight: '700',
    titleColor: '#0F172A',
    descFontSize: 15,
    descFontWeight: '400',
    descColor: '#475569',
    lineHeight: 1.55,
    widthPx: 0,
    minHeightPx: 196,
    bgColor: '#FFFFFF',
    paddingPx: 28,
    borderRadius: 16,
    borderColor: '#1887C9',
    leftBorderWidth: 4,
    shadow: 'md',
    textAlign: 'left',
  };
}

function defaultHighlightsConfig(row: any): EventHighlightsConfig {
  const name = row?.name || 'This Event';
  const legacyHighlights = parseJson<Array<{ id?: string; title?: string; description?: string }>>(row?.highlightsJson, []);
  const cards: EventHighlightCardConfig[] =
    legacyHighlights.length > 0
      ? legacyHighlights.map((h, idx) =>
        makeHighlightCard(
          h.id || `hl_${idx + 1}`,
          h.title || 'Highlight',
          h.description || ''
        )
      )
      : [
        makeHighlightCard('hl_1', 'Smart Solutions', 'Solving business challenges with scalable digital solutions.'),
        makeHighlightCard('hl_2', 'Collaborative Innovation', 'Building smarter solutions through shared expertise.'),
        makeHighlightCard('hl_3', 'Ideas to Impact', 'Turning business visions into digital reality.'),
        makeHighlightCard('hl_4', 'Global Expertise', 'Bringing global insights to local business needs.'),
        makeHighlightCard('hl_5', 'Tech Excellence', 'Driving growth through AI, 5G, cloud, and IoT.'),
      ];

  return {
    visible: true,
    header: {
      headingPrefix: 'Why WebKorps at',
      highlightedText: name,
      headingSuffix: '?',
      highlightColor: '#1887C9',
      fontFamily: 'inherit',
      fontSize: 40,
      fontWeight: '700',
      lineHeight: 1.2,
      align: 'center',
      subtitle: 'Driving innovation and building connections.',
      subtitleFontSize: 16,
      subtitleFontWeight: '400',
      subtitleColor: '#475569',
      subtitleLineHeight: 1.5,
      bottomSpacingPx: 44,
    },
    layout: {
      preset: '3-2-centered',
      columns: 3,
      cardGapPx: 24,
      rowGapPx: 24,
      containerMaxWidthPx: 1140,
      justifyContent: 'center',
      alignItems: 'stretch',
      paddingTopPx: 72,
      paddingBottomPx: 72,
    },
    cards,
  };
}

function mergeHighlightsConfig(rawJson: unknown, row: any): EventHighlightsConfig {
  const base = defaultHighlightsConfig(row);
  const parsed = parseJson<Partial<EventHighlightsConfig>>(rawJson, {});
  const mergedCards =
    Array.isArray(parsed.cards) && parsed.cards.length > 0
      ? parsed.cards.map((c, i) => ({
        ...makeHighlightCard(c.id || `hl_${i + 1}`, c.title || '', c.description || ''),
        ...c,
      }))
      : base.cards;
  return {
    ...base,
    ...parsed,
    header: { ...base.header, ...(parsed.header || {}) },
    layout: { ...base.layout, ...(parsed.layout || {}) },
    cards: mergedCards,
  };
}

function makeShowcasingItem(
  id: string,
  title: string,
  url = '',
  imageUrl = ''
): EventShowcasingServiceItem {
  return {
    id,
    title,
    description: '',
    url,
    visible: true,
    image: {
      url: imageUrl,
      alt: title,
      widthPercent: 100,
      heightPx: 620,
      aspectRatio: 'auto',
      fit: 'cover',
      cropZoom: 1,
      cropX: 50,
      cropY: 50,
      borderRadius: 4,
    },
  };
}

const DEFAULT_SHOWCASING_TITLES: Array<{ title: string; url: string }> = [
  { title: 'Logistics & Supply Chain', url: '/industries/logistics' },
  { title: 'Mobile App Development', url: '/services/mobile-app-development' },
  { title: 'Web Development', url: '/services/web-development' },
  { title: 'Enterprise Software Development', url: '/services/enterprise-software-development' },
  { title: 'AI-ML Development', url: '/services/ai-ml-development' },
  { title: 'Blockchain Solutions', url: '/services/blockchain-development' },
  { title: 'IoT Application Development', url: '/services/iot-application-development' },
  { title: 'Cloud Application Development', url: '/services/cloud-application-development' },
  { title: 'E-Commerce Development', url: '/services/ecommerce-solutions' },
  { title: 'IT-Staff Augmentation', url: '/services/it-staff-augmentation' },
  { title: 'Managed IT Services', url: '/services/managed-it-services' },
];

function defaultShowcasingConfig(row: any): EventShowcasingConfig {
  const name = row?.name || 'This Event';
  const legacyItems = parseJson<Array<{ id?: string; title?: string; description?: string; url?: string }>>(row?.showcasingJson, []);
  const items: EventShowcasingServiceItem[] =
    legacyItems.length >= 6
      ? legacyItems.map((item, idx) => ({
        ...makeShowcasingItem(
          item.id || `sc_${idx + 1}`,
          item.title || 'Service',
          item.url || '',
          idx === 0 ? '/images/events/showcasing-mwc.png' : ''
        ),
        description: '',
      }))
      : DEFAULT_SHOWCASING_TITLES.map((entry, idx) =>
        makeShowcasingItem(
          `sc_${idx + 1}`,
          entry.title,
          entry.url,
          idx === 0 ? '/images/events/showcasing-mwc.png' : ''
        )
      );

  return {
    visible: true,
    header: {
      headingPrefix: "What We're",
      highlightedText: `Showcasing at ${name}`,
      highlightColor: '#1887C9',
      fontFamily: 'inherit',
      fontSize: 40,
      fontWeight: '700',
      lineHeight: 1.2,
      align: 'left',
      subtitle: 'Explore our latest technologies and digital solutions shaping the future of connected businesses.',
      subtitleFontSize: 16,
      subtitleColor: '#475569',
      bottomSpacingPx: 40,
    },
    list: {
      fontSize: 20,
      fontWeight: '500',
      textColor: '#0F172A',
      activeColor: '#1887C9',
      hoverColor: '#1582C6',
      dividerColor: '#E2E8F0',
      dividerThickness: 1,
      itemPaddingY: 18,
      itemSpacingPx: 0,
    },
    layout: {
      interactionMode: 'both',
      containerMaxWidthPx: 1240,
      leftColumnPercent: 46,
      columnGapPx: 44,
      verticalAlign: 'start',
      paddingTopPx: 72,
      paddingBottomPx: 72,
      backgroundColor: '#FFFFFF',
    },
    items,
  };
}

function mergeShowcasingConfig(rawJson: unknown, row: any): EventShowcasingConfig {
  const base = defaultShowcasingConfig(row);
  const parsed = parseJson<Partial<EventShowcasingConfig>>(rawJson, {});
  const mergedItems =
    Array.isArray(parsed.items) && parsed.items.length > 0
      ? parsed.items.map((item, i) => {
        const def = makeShowcasingItem(item.id || `sc_${i + 1}`, item.title || '', item.url || '');
        return {
          ...def,
          ...item,
          image: { ...def.image, ...(item.image || {}) },
        };
      })
      : base.items;
  return {
    ...base,
    ...parsed,
    header: { ...base.header, ...(parsed.header || {}) },
    list: { ...base.list, ...(parsed.list || {}) },
    layout: { ...base.layout, ...(parsed.layout || {}) },
    items: mergedItems,
  };
}

function defaultCtaBannerConfig(row: any): EventCtaBannerConfig {
  const name = row?.name || 'This Event';
  return {
    visible: true,
    headingPrefix: "Let's Connect at",
    highlightedText: `${name}!`,
    highlightColor: '#FFFFFF',
    headingFontFamily: 'inherit',
    headingFontSize: 48,
    headingFontWeight: '700',
    headingLineHeight: 1.15,
    headingLetterSpacing: -0.5,
    headingColor: '#FFFFFF',
    headingMaxWidthPx: 560,
    headingAlign: 'left',
    description: 'Schedule a meeting with our experts to explore innovative solutions and opportunities.',
    descFontFamily: 'inherit',
    descFontSize: 18,
    descFontWeight: '400',
    descLineHeight: 1.55,
    descColor: '#F0F9FF',
    descMaxWidthPx: 520,
    descAlign: 'left',
    cta: {
      label: row?.ctaLabel || 'Schedule a meeting',
      url: row?.ctaUrl || '/contact-us',
      linkType: (row?.ctaUrl || '').startsWith('http') ? 'external' : 'internal',
      openInNewTab: Boolean(row?.ctaNewTab),
      bgColor: '#FFFFFF',
      textColor: '#0D6EB8',
      fontSize: 15,
      fontWeight: '600',
      paddingX: 24,
      paddingY: 13,
      heightPx: 0,
      borderRadius: 9999,
      width: 'auto',
      showIcon: true,
      icon: 'arrow-up-right',
      iconPosition: 'right',
      align: 'left',
    },
    image: {
      url: '/images/events/mwc-cta.png',
      alt: `Connect at ${name}`,
      widthPx: 380,
      heightPx: 280,
      maxWidthPx: 440,
      maxHeightPx: 340,
      posX: 0,
      posY: 0,
      fit: 'contain',
      align: 'right',
    },
    background: {
      type: 'gradient',
      solidColor: '#0D6EB8',
      gradientStart: '#0D6EB8',
      gradientMid: '#3CA2E8',
      gradientEnd: '#DCEFFB',
      gradientAngle: 105,
    },
    layout: {
      minHeightPx: 360,
      containerMaxWidthPx: 1240,
      contentWidthPercent: 56,
      paddingY: 56,
      paddingX: 24,
      verticalAlign: 'center',
      borderRadius: 0,
    },
  };
}

function mergeCtaBannerConfig(rawJson: unknown, row: any): EventCtaBannerConfig {
  const base = defaultCtaBannerConfig(row);
  const parsed = parseJson<Partial<EventCtaBannerConfig>>(rawJson, {});
  return {
    ...base,
    ...parsed,
    cta: { ...base.cta, ...(parsed.cta || {}) },
    image: { ...base.image, ...(parsed.image || {}) },
    background: { ...base.background, ...(parsed.background || {}) },
    layout: { ...base.layout, ...(parsed.layout || {}) },
  };
}

function defaultMeetUsConfig(row: any): EventMeetUsConfig {
  const name = row?.name || 'This Event';
  return {
    visible: true,
    headingPrefix: 'Meet us at',
    highlightedText: name,
    highlightColor: '#1887C9',
    headingFontFamily: 'inherit',
    headingFontSize: 40,
    headingFontWeight: '700',
    headingLineHeight: 1.2,
    headingColor: '#0F172A',
    headingAlign: 'left',
    description: 'Explore how we can help your business scale, innovate, and lead with confidence.',
    descFontSize: 16,
    descFontWeight: '400',
    descLineHeight: 1.55,
    descColor: '#475569',
    descMaxWidthPx: 540,
    showCta: true,
    cta: {
      label: row?.ctaLabel || 'Schedule a Meeting',
      url: row?.ctaUrl || '/contact-us',
      linkType: (row?.ctaUrl || '').startsWith('http') ? 'external' : 'internal',
      openInNewTab: Boolean(row?.ctaNewTab),
      bgColor: '#1887C9',
      textColor: '#FFFFFF',
      fontSize: 14,
      fontWeight: '600',
      paddingX: 22,
      paddingY: 11,
      borderRadius: 9999,
      width: 'auto',
      showIcon: true,
      icon: 'arrow-up-right',
      iconPosition: 'right',
      align: 'right',
    },
    paddingTopPx: 56,
    paddingBottomPx: 32,
    containerMaxWidthPx: 1140,
  };
}

function mergeMeetUsConfig(rawJson: unknown, row: any): EventMeetUsConfig {
  const base = defaultMeetUsConfig(row);
  const parsed = parseJson<Partial<EventMeetUsConfig>>(rawJson, {});
  return {
    ...base,
    ...parsed,
    cta: { ...base.cta, ...(parsed.cta || {}) },
  };
}

function defaultCredibilityConfig(): EventCredibilityConfig {
  return {
    visible: true,
    iconType: 'brand',
    iconUrl: '',
    heading: '10+ Years of Digital Excellence',
    headingFontFamily: 'inherit',
    headingFontSize: 28,
    headingFontWeight: '700',
    headingColor: '#0F172A',
    description: 'Trusted by 350+ satisfied clients across 30+ countries worldwide.',
    descFontSize: 16,
    descColor: '#64748B',
    align: 'left',
    numberFontSize: 36,
    numberFontWeight: '700',
    numberColor: '#1887C9',
    labelFontSize: 15,
    labelColor: '#64748B',
    columns: 4,
    containerMaxWidthPx: 1140,
    containerBg: '#FFFFFF',
    containerPaddingPx: 44,
    borderRadius: 24,
    shadow: 'md',
    dividerColor: '#E2E8F0',
    dividerThickness: 1,
    statsGapPx: 28,
    paddingTopPx: 24,
    paddingBottomPx: 48,
    stats: [
      { id: 'st_1', value: '10', prefix: '', suffix: '+', label: 'Years of Expertise', description: '', icon: '', visible: true },
      { id: 'st_2', value: '250', prefix: '', suffix: '+', label: 'Skilled Professionals', description: '', icon: '', visible: true },
      { id: 'st_3', value: '500', prefix: '', suffix: '+', label: 'Successful Projects', description: '', icon: '', visible: true },
      { id: 'st_4', value: '30', prefix: '', suffix: '+', label: 'Countries Served', description: '', icon: '', visible: true },
    ],
  };
}

function mergeCredibilityConfig(rawJson: unknown): EventCredibilityConfig {
  const base = defaultCredibilityConfig();
  const parsed = parseJson<Partial<EventCredibilityConfig>>(rawJson, {});
  return {
    ...base,
    ...parsed,
    stats: Array.isArray(parsed.stats) && parsed.stats.length > 0 ? parsed.stats : base.stats,
  };
}

function defaultRecognitionsConfig(): EventRecognitionsConfig {
  return {
    visible: true,
    headingPrefix: 'Recognised By',
    highlightedText: 'Top Organizations',
    highlightColor: '#1887C9',
    headingFontFamily: 'inherit',
    headingFontSize: 38,
    headingFontWeight: '700',
    headingColor: '#0F172A',
    subtitle: 'Our Journey of Remarkable Achievements and Success',
    subtitleFontSize: 16,
    subtitleColor: '#475569',
    align: 'left',
    preset: '2-col',
    columns: 2,
    cardGapPx: 20,
    rowGapPx: 16,
    containerMaxWidthPx: 1140,
    cardTextFontFamily: 'inherit',
    cardTextFontSize: 16,
    cardTextFontWeight: '600',
    cardTextColor: '#0F172A',
    iconColor: '#FFFFFF',
    iconBg: '#1887C9',
    cardBg: '#FFFFFF',
    borderColor: '#1887C9',
    bottomBorderThickness: 2,
    borderRadius: 12,
    cardPaddingPx: 20,
    cardMinHeightPx: 64,
    shadow: 'sm',
    paddingTopPx: 40,
    paddingBottomPx: 64,
    items: [
      { id: 'rec_1', text: 'ISO 9001:2015 & ISO 27001 Certified', description: '', url: '', icon: 'check', imageUrl: '', visible: true },
      { id: 'rec_2', text: '10+ Years of Proven Expertise', description: '', url: '', icon: 'check', imageUrl: '', visible: true },
      { id: 'rec_3', text: 'Team of 250+ Skilled Professionals', description: '', url: '', icon: 'check', imageUrl: '', visible: true },
      { id: 'rec_4', text: '500+ Successful Projects Delivered', description: '', url: '', icon: 'check', imageUrl: '', visible: true },
      { id: 'rec_5', text: 'Global Reach, Local Understanding', description: '', url: '', icon: 'check', imageUrl: '', visible: true },
      { id: 'rec_6', text: 'Recognized by Leading Industry Platforms', description: '', url: '', icon: 'check', imageUrl: '', visible: true },
      { id: 'rec_7', text: 'Serving Startups, SMBs & Enterprises Alike', description: '', url: '', icon: 'check', imageUrl: '', visible: true },
      { id: 'rec_8', text: 'Built on Innovation, Reliability & Client Success', description: '', url: '', icon: 'check', imageUrl: '', visible: true },
    ],
  };
}

function mergeRecognitionsConfig(rawJson: unknown): EventRecognitionsConfig {
  const base = defaultRecognitionsConfig();
  const parsed = parseJson<Partial<EventRecognitionsConfig>>(rawJson, {});
  return {
    ...base,
    ...parsed,
    items: Array.isArray(parsed.items) && parsed.items.length > 0 ? parsed.items : base.items,
  };
}

function ensureEventSections(rawJson: unknown): EventSectionConfig[] {
  const list = parseJson<EventSectionConfig[]>(rawJson, DEFAULT_EVENT_SECTIONS);
  if (!list.some((s) => s.key === 'recognitions')) {
    const idx = list.findIndex((s) => s.key === 'credibility');
    const next = [...list];
    const entry: EventSectionConfig = { key: 'recognitions', label: 'Recognised By Top Organizations', visible: true };
    if (idx >= 0) next.splice(idx + 1, 0, entry);
    else next.push(entry);
    return next;
  }
  return list;
}

function mapEvent(row: any): CmsEvent {
  return {
    id: row.id,
    name: row.name,
    slug: row.slug,
    eventType: row.eventType || 'Conference',
    subtitle: row.subtitle || '',
    shortDescription: row.shortDescription || '',
    fullDescription: row.fullDescription || '',
    organizer: row.organizer || 'Webkorps',
    location: row.location || '',
    city: row.city || '',
    country: row.country || '',
    venue: row.venue || '',
    startDate: row.startDate || '',
    endDate: row.endDate || '',
    startTime: row.startTime || '',
    endTime: row.endTime || '',
    timezone: row.timezone || 'UTC',
    heroImage: row.heroImage || '',
    featuredImage: row.featuredImage || '',
    gallery: parseJson(row.galleryJson, []),
    ctaLabel: row.ctaLabel || 'Schedule a Meeting',
    ctaUrl: row.ctaUrl || '/contact-us',
    ctaType: row.ctaType || 'Schedule a Meeting',
    ctaNewTab: Boolean(row.ctaNewTab),
    contactEmail: row.contactEmail || 'contact@webkorps.com',
    highlights: parseJson(row.highlightsJson, []),
    showcasing: parseJson(row.showcasingJson, []),
    relatedSolutions: parseJson(row.relatedSolutionsJson, []),
    sections: ensureEventSections(row.sectionsJson),
    heroConfig: mergeHeroConfig(row.heroConfigJson, row.name || ''),
    introConfig: mergeIntroConfig(row.introConfigJson, row),
    aboutConfig: mergeAboutConfig(row.aboutConfigJson, row),
    highlightsConfig: mergeHighlightsConfig(row.highlightsConfigJson, row),
    showcasingConfig: mergeShowcasingConfig(row.showcasingConfigJson, row),
    ctaBannerConfig: mergeCtaBannerConfig(row.ctaBannerConfigJson, row),
    meetUsConfig: mergeMeetUsConfig(row.meetUsConfigJson, row),
    credibilityConfig: mergeCredibilityConfig(row.credibilityConfigJson),
    recognitionsConfig: mergeRecognitionsConfig(row.recognitionsConfigJson),
    isFeatured: Boolean(row.isFeatured),
    showOnLanding: row.showOnLanding !== 0,
    showInFooter: row.showInFooter !== 0,
    status: row.status as EventStatus,
    scheduledAt: row.scheduledAt ?? null,
    seoTitle: row.seoTitle || '',
    seoDescription: row.seoDescription || '',
    ogImage: row.ogImage || '',
    canonicalUrl: row.canonicalUrl || '',
    socialTitle: row.socialTitle || '',
    socialDescription: row.socialDescription || '',
    publishedAt: row.publishedAt ?? null,
    updatedAt: row.updatedAt,
  };
}

export function getEventLifecycle(event: Pick<CmsEvent, 'status' | 'startDate' | 'endDate'>): 'UPCOMING' | 'ONGOING' | 'COMPLETED' | 'CANCELLED' | 'ARCHIVED' | 'DRAFT' | 'SCHEDULED' {
  if (event.status !== 'PUBLISHED') return event.status;
  const today = new Date().toISOString().slice(0, 10);
  if (event.endDate && event.endDate < today) return 'COMPLETED';
  if (event.startDate && event.startDate <= today && (!event.endDate || event.endDate >= today)) return 'ONGOING';
  return 'UPCOMING';
}

function promoteScheduledEvents(db: DatabaseSync) {
  const now = new Date().toISOString();
  db.prepare(
    `UPDATE cms_events SET status = 'PUBLISHED', publishedAt = COALESCE(publishedAt, ?), updatedAt = ?
     WHERE status = 'SCHEDULED' AND scheduledAt IS NOT NULL AND scheduledAt <= ?`
  ).run(now, now, now);
}

export function listEvents(onlyPublished = false): CmsEvent[] {
  const db = getCmsDb();
  promoteScheduledEvents(db);
  const sql = onlyPublished
    ? `SELECT * FROM cms_events WHERE status = 'PUBLISHED' ORDER BY isFeatured DESC, startDate ASC, updatedAt DESC`
    : `SELECT * FROM cms_events ORDER BY isFeatured DESC, updatedAt DESC`;
  return db.prepare(sql).all().map(mapEvent);
}

export function getFeaturedEvent(): CmsEvent | null {
  const published = listEvents(true).filter((e) => e.showOnLanding);
  return published.find((e) => e.isFeatured) || published[0] || null;
}

export function getEventById(id: string): CmsEvent | null {
  const db = getCmsDb();
  promoteScheduledEvents(db);
  const row = db.prepare(`SELECT * FROM cms_events WHERE id = ?`).get(id);
  return row ? mapEvent(row) : null;
}

export function getEventBySlug(slug: string, onlyPublished = true): CmsEvent | null {
  const db = getCmsDb();
  promoteScheduledEvents(db);
  const sql = onlyPublished
    ? `SELECT * FROM cms_events WHERE slug = ? AND status IN ('PUBLISHED', 'CANCELLED')`
    : `SELECT * FROM cms_events WHERE slug = ?`;
  const row = db.prepare(sql).get(slug);
  return row ? mapEvent(row) : null;
}

function recordEventRevision(db: DatabaseSync, event: CmsEvent, summary: string) {
  const maxNum = Number(
    (db.prepare(`SELECT MAX(revisionNumber) as m FROM cms_event_revisions WHERE eventId = ?`).get(event.id) as any)?.m || 0
  );
  db.prepare(
    `INSERT INTO cms_event_revisions (id, eventId, revisionNumber, summary, snapshotJson, createdAt)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(uid('erev'), event.id, maxNum + 1, summary, JSON.stringify(event), new Date().toISOString());
}

export function listEventRevisions(eventId: string): CmsEventRevision[] {
  return getCmsDb()
    .prepare(`SELECT * FROM cms_event_revisions WHERE eventId = ? ORDER BY revisionNumber DESC LIMIT 20`)
    .all(eventId) as unknown as CmsEventRevision[];
}

export function createEvent(input: { name: string; eventType?: string; city?: string; country?: string }): CmsEvent {
  const db = getCmsDb();
  const id = uid('evt');
  const now = new Date().toISOString();
  const baseSlug = slugify(input.name);
  const slug = getEventBySlug(baseSlug, false) ? `${baseSlug}-${id.slice(-4)}` : baseSlug;
  const location = [input.city, input.country].filter(Boolean).join(', ');

  db.prepare(
    `INSERT INTO cms_events (
      id, name, slug, eventType, subtitle, shortDescription, fullDescription, organizer,
      location, city, country, venue, startDate, endDate, startTime, endTime, timezone,
      heroImage, featuredImage, galleryJson, ctaLabel, ctaUrl, ctaType, ctaNewTab, contactEmail,
      highlightsJson, showcasingJson, relatedSolutionsJson, sectionsJson,
      isFeatured, showOnLanding, showInFooter, status, scheduledAt,
      seoTitle, seoDescription, ogImage, canonicalUrl, socialTitle, socialDescription,
      publishedAt, updatedAt
    ) VALUES (?, ?, ?, ?, ?, '', '', 'Webkorps', ?, ?, ?, '', '', '', '09:00', '18:00', 'UTC', '', '', '[]', 'Schedule a Meeting', '/contact-us', 'Schedule a Meeting', 0, 'contact@webkorps.com', '[]', '[]', '[]', ?, 0, 1, 1, 'DRAFT', NULL, ?, '', '', ?, ?, '', NULL, ?)`
  ).run(
    id,
    input.name.trim() || 'New Event',
    slug,
    input.eventType || 'Conference',
    'Connect with Webkorps engineering and product leadership.',
    location,
    input.city || '',
    input.country || '',
    JSON.stringify(DEFAULT_EVENT_SECTIONS),
    `${input.name.trim() || 'New Event'} | Webkorps`,
    `/events/${slug}`,
    input.name.trim() || 'New Event',
    now
  );

  const created = getEventById(id)!;
  recordEventRevision(db, created, 'Created event draft');
  return created;
}

export function updateEvent(id: string, patch: Partial<CmsEvent>, summary = 'Updated event'): CmsEvent | null {
  const db = getCmsDb();
  const existing = getEventById(id);
  if (!existing) return null;

  const now = new Date().toISOString();
  const nextStatus = patch.status ?? existing.status;
  const nextIsFeatured = patch.isFeatured ?? existing.isFeatured;

  if (nextIsFeatured) {
    db.prepare(`UPDATE cms_events SET isFeatured = 0 WHERE id != ?`).run(id);
  }

  const nextPublishedAt =
    nextStatus === 'PUBLISHED'
      ? existing.publishedAt || now
      : nextStatus === 'DRAFT'
        ? null
        : existing.publishedAt;

  const nextCity = patch.city ?? existing.city;
  const nextCountry = patch.country ?? existing.country;
  const nextLocation =
    patch.location !== undefined
      ? patch.location
      : [nextCity, nextCountry].filter(Boolean).join(', ') || existing.location;

  db.prepare(
    `UPDATE cms_events SET
      name = ?, slug = ?, eventType = ?, subtitle = ?, shortDescription = ?, fullDescription = ?, organizer = ?,
      location = ?, city = ?, country = ?, venue = ?, startDate = ?, endDate = ?, startTime = ?, endTime = ?, timezone = ?,
      heroImage = ?, featuredImage = ?, galleryJson = ?,
      ctaLabel = ?, ctaUrl = ?, ctaType = ?, ctaNewTab = ?, contactEmail = ?,
      highlightsJson = ?, showcasingJson = ?, relatedSolutionsJson = ?, sectionsJson = ?, heroConfigJson = ?, introConfigJson = ?, aboutConfigJson = ?, highlightsConfigJson = ?, showcasingConfigJson = ?, ctaBannerConfigJson = ?, meetUsConfigJson = ?, credibilityConfigJson = ?, recognitionsConfigJson = ?,
      isFeatured = ?, showOnLanding = ?, showInFooter = ?, status = ?, scheduledAt = ?,
      seoTitle = ?, seoDescription = ?, ogImage = ?, canonicalUrl = ?, socialTitle = ?, socialDescription = ?,
      publishedAt = ?, updatedAt = ?
     WHERE id = ?`
  ).run(
    patch.name ?? existing.name,
    slugify(patch.slug ?? existing.slug),
    patch.eventType ?? existing.eventType,
    patch.subtitle ?? existing.subtitle,
    patch.shortDescription ?? existing.shortDescription,
    patch.fullDescription ?? existing.fullDescription,
    patch.organizer ?? existing.organizer,
    nextLocation,
    nextCity,
    nextCountry,
    patch.venue ?? existing.venue,
    patch.startDate ?? existing.startDate,
    patch.endDate ?? existing.endDate,
    patch.startTime ?? existing.startTime,
    patch.endTime ?? existing.endTime,
    patch.timezone ?? existing.timezone,
    patch.heroImage ?? existing.heroImage,
    patch.featuredImage ?? existing.featuredImage,
    JSON.stringify(patch.gallery ?? existing.gallery),
    patch.ctaLabel ?? existing.ctaLabel,
    patch.ctaUrl ?? existing.ctaUrl,
    patch.ctaType ?? existing.ctaType,
    (patch.ctaNewTab ?? existing.ctaNewTab) ? 1 : 0,
    patch.contactEmail ?? existing.contactEmail,
    JSON.stringify(patch.highlights ?? existing.highlights),
    JSON.stringify(patch.showcasing ?? existing.showcasing),
    JSON.stringify(patch.relatedSolutions ?? existing.relatedSolutions),
    JSON.stringify(patch.sections ?? existing.sections),
    JSON.stringify(patch.heroConfig ?? existing.heroConfig),
    JSON.stringify(patch.introConfig ?? existing.introConfig),
    JSON.stringify(patch.aboutConfig ?? existing.aboutConfig),
    JSON.stringify(patch.highlightsConfig ?? existing.highlightsConfig),
    JSON.stringify(patch.showcasingConfig ?? existing.showcasingConfig),
    JSON.stringify(patch.ctaBannerConfig ?? existing.ctaBannerConfig),
    JSON.stringify(patch.meetUsConfig ?? existing.meetUsConfig),
    JSON.stringify(patch.credibilityConfig ?? existing.credibilityConfig),
    JSON.stringify(patch.recognitionsConfig ?? existing.recognitionsConfig),
    nextIsFeatured ? 1 : 0,
    (patch.showOnLanding ?? existing.showOnLanding) ? 1 : 0,
    (patch.showInFooter ?? existing.showInFooter) ? 1 : 0,
    nextStatus,
    patch.scheduledAt !== undefined ? patch.scheduledAt : existing.scheduledAt,
    patch.seoTitle ?? existing.seoTitle,
    patch.seoDescription ?? existing.seoDescription,
    patch.ogImage ?? existing.ogImage,
    patch.canonicalUrl ?? existing.canonicalUrl,
    patch.socialTitle ?? existing.socialTitle,
    patch.socialDescription ?? existing.socialDescription,
    nextPublishedAt,
    now,
    id
  );

  const updated = getEventById(id)!;
  recordEventRevision(db, updated, summary);
  return updated;
}

export function duplicateEvent(id: string): CmsEvent | null {
  const existing = getEventById(id);
  if (!existing) return null;
  const copy = createEvent({
    name: `${existing.name} (Copy)`,
    eventType: existing.eventType,
    city: existing.city,
    country: existing.country,
  });
  return updateEvent(
    copy.id,
    {
      ...existing,
      id: copy.id,
      name: `${existing.name} (Copy)`,
      slug: copy.slug,
      status: 'DRAFT',
      isFeatured: false,
      publishedAt: null,
    },
    `Duplicated from ${existing.name}`
  );
}

export function deleteEvent(id: string): boolean {
  const db = getCmsDb();
  db.prepare(`DELETE FROM cms_event_revisions WHERE eventId = ?`).run(id);
  const res = db.prepare(`DELETE FROM cms_events WHERE id = ?`).run(id);
  return Number(res.changes) > 0;
}

// ─── TECHNOLOGIES ─────────────────────────────────────────────────────────────

export function defaultTechnologyHeroConfig(
  name = '',
  shortDesc = '',
  logoUrl = ''
): TechnologyHeroConfig {
  const cleanName = name || 'Technology';
  return {
    badgeText: cleanName,
    showBadge: true,
    badgeBg: '#E0F2FE',
    badgeColor: '#0F172A',
    badgeFontSize: 15,
    badgePaddingX: 20,
    badgePaddingY: 7,
    badgeRadius: 9999,
    iconUrl: logoUrl,
    showIcon: true,
    iconWidth: 42,
    iconHeight: 42,
    iconPosition: 'inline-left',
    headingText: `${cleanName} Development Company`,
    highlightedText: '',
    highlightColor: '#1887C9',
    headingFontFamily: 'inherit',
    headingFontSize: 56,
    headingFontWeight: '700',
    headingLineHeight: 1.12,
    headingLetterSpacing: -1,
    headingColor: '#0F172A',
    headingAlign: 'center',
    headingMaxWidthPx: 860,
    showCursor: true,
    descriptionText:
      shortDesc ||
      `Build scalable, secure, and high-performance applications with expert ${cleanName} developers.`,
    descFontSize: 18,
    descColor: '#64748B',
    descLineHeight: 1.55,
    descMaxWidthPx: 660,
    descAlign: 'center',
    ctaLabel: 'Discuss Your Project',
    ctaUrl: '/contact-us',
    ctaLinkType: 'internal',
    ctaOpenInNewTab: false,
    ctaBgColor: '#1887C9',
    ctaTextColor: '#FFFFFF',
    ctaFontSize: 15,
    ctaPaddingX: 26,
    ctaPaddingY: 13,
    ctaRadius: 9999,
    ctaShowIcon: true,
    containerMaxWidthPx: 1140,
    minHeightPx: 440,
    paddingTopPx: 88,
    paddingBottomPx: 72,
    contentAlign: 'center',
    elementGapPx: 20,
    bgMode: 'shared',
    bgColor: '#FFFFFF',
  };
}

export function createDefaultTechnologySection(
  type: TechnologySectionType,
  techName: string
): TechnologySectionItem {
  const id = uid('tsec');
  const name = techName || 'Technology';
  const presets: Record<TechnologySectionType, Partial<TechnologySectionItem>> = {
    overview: {
      label: 'Technology Overview',
      heading: `${name} Engineering Overview`,
      highlightedText: name,
      subheading: `Enterprise-grade architecture and full-lifecycle ${name} delivery.`,
      body: `Our engineering teams build reliable, maintainable ${name} platforms designed for long-term scalability, security, and rapid iteration.`,
      layout: 'split-right',
    },
    why_choose: {
      label: 'Why Choose This Technology',
      heading: `Why Choose ${name}?`,
      highlightedText: name,
      subheading: `Key architectural advantages that make ${name} ideal for modern digital products.`,
      layout: 'grid-3',
      items: [
        { id: uid('ti'), title: 'Rapid Time-to-Market', description: `Accelerate product delivery with proven ${name} conventions and ecosystems.` },
        { id: uid('ti'), title: 'Enterprise Security', description: 'Built-in security best practices, hardened dependencies, and automated testing.' },
        { id: uid('ti'), title: 'Long-Term Scalability', description: 'Modular architecture engineered to handle growing traffic and evolving workflows.' },
      ],
    },
    services: {
      label: 'Our Development Services',
      heading: `Our ${name} Development Services`,
      highlightedText: `${name} Development`,
      subheading: `End-to-end ${name} engineering tailored to your roadmap.`,
      layout: 'grid-2',
      items: [
        { id: uid('ti'), title: `Custom ${name} Application Development`, description: 'Tailored architectures built from the ground up for your domain.' },
        { id: uid('ti'), title: 'Legacy Modernization & Migration', description: 'Upgrade existing platforms with zero-downtime migration strategies.' },
        { id: uid('ti'), title: 'API & Third-Party Integrations', description: 'Connect ERPs, CRMs, payment gateways, and cloud services seamlessly.' },
        { id: uid('ti'), title: 'Dedicated Support & Maintenance', description: '24/7 monitoring, performance tuning, and continuous feature delivery.' },
      ],
    },
    features: {
      label: 'Key Features & Capabilities',
      heading: `Key ${name} Capabilities`,
      highlightedText: 'Capabilities',
      subheading: 'Core engineering strengths we deliver on every engagement.',
      layout: 'grid-3',
      items: [
        { id: uid('ti'), title: 'Clean Modular Codebase', description: 'Strict code reviews, automated CI checks, and maintainable patterns.' },
        { id: uid('ti'), title: 'High Availability', description: 'Resilient cloud deployments with automated failover and observability.' },
        { id: uid('ti'), title: 'Performance Optimization', description: 'Database indexing, caching layers, and sub-second response times.' },
      ],
    },
    advantages: {
      label: 'Technology Advantages',
      heading: `Business Advantages of ${name}`,
      highlightedText: 'Advantages',
      subheading: 'Measurable outcomes for startups and global enterprises.',
      layout: 'grid-2',
      items: [
        { id: uid('ti'), title: 'Lower Total Cost of Ownership', description: 'Mature tooling and reusable components reduce long-term maintenance overhead.' },
        { id: uid('ti'), title: 'Faster Feature Velocity', description: 'Ship new capabilities continuously without sacrificing stability.' },
      ],
    },
    process: {
      label: 'Development Process',
      heading: `Our ${name} Delivery Process`,
      highlightedText: 'Delivery Process',
      subheading: 'Structured engineering from discovery to production support.',
      layout: 'grid-3',
      items: [
        { id: uid('ti'), title: '01. Architecture & Discovery', description: 'Align technical decisions with business goals and scalability targets.' },
        { id: uid('ti'), title: '02. Agile Build & QA', description: 'Iterative sprints with automated testing and continuous staging previews.' },
        { id: uid('ti'), title: '03. Launch & Scale', description: 'Zero-downtime deployment, telemetry, and ongoing optimization.' },
      ],
    },
    tools: {
      label: 'Tools & Ecosystem',
      heading: `${name} Tools & Ecosystem`,
      highlightedText: 'Ecosystem',
      subheading: 'Battle-tested libraries, cloud platforms, and DevOps tooling.',
      layout: 'grid-3',
      items: [
        { id: uid('ti'), title: 'CI/CD & Containers', description: 'Docker, GitHub Actions, and automated deployment pipelines.' },
        { id: uid('ti'), title: 'Databases & Caching', description: 'PostgreSQL, Redis, and cloud-managed data stores.' },
        { id: uid('ti'), title: 'Observability', description: 'Structured logging, APM tracing, and proactive alerting.' },
      ],
    },
    use_cases: {
      label: 'Use Cases',
      heading: `${name} Use Cases`,
      highlightedText: 'Use Cases',
      subheading: `Where ${name} excels across digital products.`,
      layout: 'grid-2',
      items: [
        { id: uid('ti'), title: 'SaaS Platforms', description: 'Multi-tenant cloud applications with role-based access and billing.' },
        { id: uid('ti'), title: 'Enterprise Portals', description: 'High-throughput internal tools and customer-facing workflows.' },
      ],
    },
    industries: {
      label: 'Industry Applications',
      heading: `Industries Powered by ${name}`,
      highlightedText: 'Industries',
      subheading: 'Domain-specific engineering across regulated and high-growth sectors.',
      layout: 'grid-3',
      items: [
        { id: uid('ti'), title: 'FinTech & Banking', description: 'Compliant, auditable financial workflows.', url: '/industries/banking-finance' },
        { id: uid('ti'), title: 'Healthcare', description: 'Interoperable, privacy-first patient and clinical platforms.', url: '/industries/healthcare' },
        { id: uid('ti'), title: 'Logistics & Supply Chain', description: 'Real-time dispatch, fleet, and warehouse platforms.', url: '/industries/logistics' },
      ],
    },
    case_studies: {
      label: 'Case Studies',
      heading: `Featured ${name} Case Studies`,
      highlightedText: 'Case Studies',
      subheading: 'Proven outcomes delivered for global partners.',
      layout: 'grid-2',
      items: [
        { id: uid('ti'), title: 'Safexpress Logistics Transformation', description: 'Modernized mission-critical hub operations across 1,000+ centers.', url: '/case-studies/safexpress' },
        { id: uid('ti'), title: 'Explore All Case Studies', description: 'See how Webkorps engineers scalable enterprise platforms.', url: '/case-studies' },
      ],
    },
    faqs: {
      label: 'FAQs',
      heading: `${name} Development FAQs`,
      highlightedText: 'FAQs',
      subheading: `Common questions about working with our ${name} team.`,
      layout: 'list',
      items: [
        { id: uid('ti'), title: `How quickly can we start a ${name} project?`, description: 'We typically kick off discovery and team onboarding within 1–2 weeks.' },
        { id: uid('ti'), title: `Can you take over an existing ${name} codebase?`, description: 'Yes, we perform a structured technical audit and stabilize delivery without halting releases.' },
      ],
    },
    related_technologies: {
      label: 'Related Technologies',
      heading: 'Explore Related Technologies',
      highlightedText: 'Related Technologies',
      subheading: 'Complementary stacks we combine for full-stack solutions.',
      layout: 'grid-3',
      items: [
        { id: uid('ti'), title: 'All Technologies', description: 'Browse our complete engineering stack.', url: '/technologies' },
      ],
    },
    final_cta: {
      label: 'Final CTA',
      heading: `Ready to Build with ${name}?`,
      highlightedText: name,
      subheading: 'Talk to our architects to scope your roadmap, timeline, and dedicated team.',
      layout: 'banner',
      backgroundColor: '#0F172A',
      headingColor: '#FFFFFF',
      textColor: '#CBD5E1',
      ctaLabel: 'Discuss Your Project',
      ctaUrl: '/contact-us',
    },
  };

  const preset = presets[type] || presets.overview;
  return {
    id,
    type,
    label: preset.label || 'Section',
    visible: true,
    heading: preset.heading || `${name} Section`,
    highlightedText: preset.highlightedText || '',
    subheading: preset.subheading || '',
    body: preset.body || '',
    layout: preset.layout || 'grid-3',
    backgroundColor: preset.backgroundColor || '#FFFFFF',
    headingColor: preset.headingColor || '#0F172A',
    textColor: preset.textColor || '#475569',
    paddingTopPx: 56,
    paddingBottomPx: 56,
    imageUrl: '',
    imageAlt: name,
    imageWidthPercent: 48,
    imageHeightPx: 360,
    imageFit: 'cover',
    ctaLabel: preset.ctaLabel || '',
    ctaUrl: preset.ctaUrl || '/contact-us',
    items: preset.items || [],
  };
}

function mergeTechnologyHeroConfig(
  rawJson: unknown,
  name: string,
  shortDesc: string,
  logoUrl: string
): TechnologyHeroConfig {
  const base = defaultTechnologyHeroConfig(name, shortDesc, logoUrl);
  const parsed = parseJson<Partial<TechnologyHeroConfig>>(rawJson, {});
  return { ...base, ...parsed };
}

export function defaultTechnologyOverviewConfig(
  name = '',
  slug = '',
  logoUrl = ''
): TechnologyOverviewConfig {
  const cleanName = name || 'Technology';
  const isRor = slug === 'ruby-on-rails';
  return {
    visible: true,
    image: {
      url: isRor ? '/images/technologies/rails-overview.png' : logoUrl || '',
      alt: `${cleanName} overview visual`,
      widthPercent: 52,
      heightPx: 540,
      aspectRatio: 'auto',
      fit: isRor ? 'cover' : 'contain',
      cropZoom: 1,
      cropX: 50,
      cropY: 50,
      borderRadius: 0,
      align: 'left',
    },
    background: {
      type: 'gradient',
      solidColor: '#0284C7',
      gradientStart: '#0369A1',
      gradientEnd: '#0EA5E9',
      gradientAngle: 135,
      bgImageUrl: '',
      bgPosition: 'center center',
      overlayOpacity: 0,
    },
    heading: {
      text: `Power Your Business with ${cleanName}.`,
      highlightedText: '',
      highlightColor: '#1887C9',
      fontFamily: 'inherit',
      fontSize: 40,
      fontWeight: '700',
      lineHeight: 1.18,
      letterSpacing: -0.6,
      color: '#0F172A',
      align: 'left',
      maxWidthPx: 560,
    },
    paragraphs: [
      {
        id: 'tov_p1',
        text: isRor
          ? 'Our skilled Ruby on Rails developers focus on rapid development, seamless integrations, and optimized performance to build robust, future-ready applications. From product development and system upgrades to dedicated development services, we deliver flexible and cost-effective solutions that help your business stay ahead in the digital landscape.'
          : `Our skilled ${cleanName} developers focus on rapid development, seamless integrations, and optimized performance to build robust, future-ready applications. From product development and system upgrades to dedicated engineering services, we deliver flexible and cost-effective solutions tailored to your business.`,
        fontSize: 17,
        fontWeight: '400',
        lineHeight: 1.68,
        color: '#475569',
        align: 'left',
      },
    ],
    cta: {
      label: 'Schedule a Meeting',
      url: '/contact-us',
      linkType: 'internal',
      openInNewTab: false,
      bgColor: '#1887C9',
      textColor: '#FFFFFF',
      fontSize: 15,
      fontWeight: '600',
      paddingX: 24,
      paddingY: 13,
      heightPx: 0,
      borderRadius: 9999,
      width: 'auto',
      showIcon: true,
      icon: 'arrow-up-right',
      iconPosition: 'right',
      align: 'left',
    },
    layout: {
      imagePosition: 'left',
      imageWidthPercent: 52,
      contentWidthPercent: 56,
      panelBackground: '#F8FAFC',
      panelPaddingPx: 52,
      verticalAlign: 'center',
      horizontalAlign: 'start',
      overlapPx: 110,
      columnGapPx: 0,
      minHeightPx: 520,
      paddingTopPx: 72,
      paddingBottomPx: 72,
    },
  };
}

function mergeTechnologyOverviewConfig(
  rawJson: unknown,
  name: string,
  slug: string,
  logoUrl: string
): TechnologyOverviewConfig {
  const base = defaultTechnologyOverviewConfig(name, slug, logoUrl);
  const parsed = parseJson<Partial<TechnologyOverviewConfig>>(rawJson, {});
  return {
    ...base,
    ...parsed,
    image: { ...base.image, ...(parsed.image || {}) },
    background: { ...base.background, ...(parsed.background || {}) },
    heading: { ...base.heading, ...(parsed.heading || {}) },
    paragraphs:
      Array.isArray(parsed.paragraphs) && parsed.paragraphs.length > 0
        ? parsed.paragraphs
        : base.paragraphs,
    cta: { ...base.cta, ...(parsed.cta || {}) },
    layout: { ...base.layout, ...(parsed.layout || {}) },
  };
}

function makeWhyChooseCard(
  id: string,
  title: string,
  description: string
): TechnologyWhyChooseCardConfig {
  return {
    id,
    title,
    description,
    icon: '',
    url: '',
    visible: true,
    titleFontFamily: 'inherit',
    titleFontSize: 21,
    titleFontWeight: '700',
    titleColor: '#0F172A',
    descFontFamily: 'inherit',
    descFontSize: 15,
    descFontWeight: '400',
    descColor: '#475569',
    lineHeight: 1.55,
    textAlign: 'left',
    bgColor: '#FFFFFF',
    widthPx: 0,
    minHeightPx: 184,
    paddingPx: 28,
    borderColor: '#1887C9',
    leftBorderWidth: 4,
    borderRadius: 16,
    shadow: 'md',
    contentAlign: 'center',
  };
}

export function defaultTechnologyWhyChooseConfig(name = ''): TechnologyWhyChooseConfig {
  const cleanName = name || 'Technology';
  return {
    visible: true,
    header: {
      headingText: `Why Choose Webkorps for ${cleanName} Development?`,
      highlightedText: `Webkorps for ${cleanName} Development?`,
      highlightColor: '#1887C9',
      fontFamily: 'inherit',
      fontSize: 40,
      fontWeight: '700',
      lineHeight: 1.2,
      letterSpacing: -0.5,
      color: '#0F172A',
      align: 'center',
      maxWidthPx: 720,
      subtitle: 'Delivering reliable solutions through expertise and innovation.',
      subtitleFontFamily: 'inherit',
      subtitleFontSize: 16,
      subtitleFontWeight: '400',
      subtitleLineHeight: 1.55,
      subtitleColor: '#475569',
      subtitleAlign: 'center',
      subtitleMaxWidthPx: 620,
    },
    layout: {
      preset: '3-col',
      columns: 3,
      cardGapPx: 24,
      rowGapPx: 24,
      containerMaxWidthPx: 1160,
      justifyContent: 'center',
      headerToCardsGapPx: 44,
      paddingTopPx: 72,
      paddingBottomPx: 72,
      bgColor: '#F8FAFC',
    },
    cards: [
      makeWhyChooseCard('wc_1', 'Experienced Developers', `Skilled ${cleanName} professionals delivering quality solutions.`),
      makeWhyChooseCard('wc_2', 'Custom Development', 'Applications designed around your business needs.'),
      makeWhyChooseCard('wc_3', 'Agile Methodology', 'Flexible workflows and faster project delivery.'),
      makeWhyChooseCard('wc_4', 'Secure Architecture', 'Robust applications built with security in mind.'),
      makeWhyChooseCard('wc_5', 'Scalable Solutions', 'Systems designed to support business growth.'),
      makeWhyChooseCard('wc_6', 'Seamless Integration', 'Easy connectivity with third-party platforms.'),
      makeWhyChooseCard('wc_7', 'On-Time Delivery', 'Efficient development with clear milestones.'),
      makeWhyChooseCard('wc_8', 'Ongoing Support', 'Continuous maintenance and optimization.'),
      makeWhyChooseCard('wc_9', 'Transparent Communication', 'Dedicated reporting and direct collaboration.'),
    ],
  };
}

function mergeTechnologyWhyChooseConfig(
  rawJson: unknown,
  name: string
): TechnologyWhyChooseConfig {
  const base = defaultTechnologyWhyChooseConfig(name);
  const parsed = parseJson<Partial<TechnologyWhyChooseConfig>>(rawJson, {});
  const mergedCards =
    Array.isArray(parsed.cards) && parsed.cards.length > 0
      ? parsed.cards.map((c, i) => ({
          ...makeWhyChooseCard(c.id || `wc_${i + 1}`, c.title || '', c.description || ''),
          ...c,
        }))
      : base.cards;
  return {
    ...base,
    ...parsed,
    header: { ...base.header, ...(parsed.header || {}) },
    layout: { ...base.layout, ...(parsed.layout || {}) },
    cards: mergedCards,
  };
}

export function defaultTechnologyServicesConfig(name = '', slug = ''): TechnologyServicesConfig {
  const cleanName = name || 'Technology';
  const isRor = slug === 'ruby-on-rails';
  const items: TechnologyServiceAccordionItem[] = isRor
    ? [
        { id: 'srv_1', title: 'Ruby on Rails Consulting', description: 'Expert guidance for better architecture and performance.', visible: true },
        { id: 'srv_2', title: 'Custom RoR Web App Development', description: 'Tailored web applications built with clean, maintainable Rails conventions.', visible: true },
        { id: 'srv_3', title: 'Ruby on Rails Portal Development', description: 'Secure enterprise portals with role-based workflows and real-time analytics.', visible: true },
        { id: 'srv_4', title: 'Rails MVP Development', description: 'Rapid prototyping and MVP launches engineered for fast market validation.', visible: true },
        { id: 'srv_5', title: 'Ruby on Rails Upgradation', description: 'Smooth version upgrades with zero downtime and full regression coverage.', visible: true },
        { id: 'srv_6', title: 'RoR Team Augmentation', description: 'Dedicated senior Rails engineers integrated directly into your delivery squad.', visible: true },
        { id: 'srv_7', title: 'Product API Development', description: 'High-throughput REST and GraphQL APIs built for mobile and SaaS products.', visible: true },
        { id: 'srv_8', title: 'API Development & Integration', description: 'Seamless third-party integrations across payments, ERPs, CRMs, and cloud services.', visible: true },
        { id: 'srv_9', title: 'Ruby on Rails Migration', description: 'Safe database and platform migrations from legacy systems to modern Rails stacks.', visible: true },
        { id: 'srv_10', title: 'Ruby on Rails Testing & QA', description: 'Automated RSpec test suites, security audits, and performance benchmarking.', visible: true },
        { id: 'srv_11', title: 'Post-Deployment Support', description: 'Ongoing monitoring, optimization, and SLA-backed maintenance.', visible: true },
      ]
    : [
        { id: 'srv_1', title: `${cleanName} Consulting`, description: `Expert guidance for better ${cleanName} architecture and performance.`, visible: true },
        { id: 'srv_2', title: `Custom ${cleanName} App Development`, description: `Tailored applications engineered around your business workflows using ${cleanName}.`, visible: true },
        { id: 'srv_3', title: `${cleanName} Portal Development`, description: 'Secure enterprise portals with role-based access and real-time analytics.', visible: true },
        { id: 'srv_4', title: `${cleanName} MVP Development`, description: 'Rapid MVP delivery designed for fast market validation and iterative scaling.', visible: true },
        { id: 'srv_5', title: `${cleanName} Upgradation & Modernization`, description: 'Smooth version upgrades and refactoring with zero operational downtime.', visible: true },
        { id: 'srv_6', title: `${cleanName} Team Augmentation`, description: `Dedicated ${cleanName} engineers integrated seamlessly into your delivery team.`, visible: true },
        { id: 'srv_7', title: 'API Development & Integration', description: 'Seamless connectivity with ERPs, CRMs, payment gateways, and cloud platforms.', visible: true },
        { id: 'srv_8', title: `${cleanName} Testing & QA`, description: 'Automated test suites, security hardening, and performance benchmarking.', visible: true },
        { id: 'srv_9', title: 'Post-Deployment Support', description: 'Ongoing monitoring, optimization, and SLA-backed maintenance.', visible: true },
      ];

  return {
    visible: true,
    allowMultipleOpen: false,
    defaultOpenId: items[0].id,
    header: {
      headingText: `Our ${cleanName} Development Services`,
      highlightedText: `${cleanName} Development`,
      highlightColor: '#1887C9',
      fontFamily: 'inherit',
      fontSize: 40,
      fontWeight: '700',
      lineHeight: 1.2,
      color: '#0F172A',
      subtitle: 'End-to-end solutions to build, modernize, and scale your applications.',
      subtitleFontSize: 16,
      subtitleFontWeight: '400',
      subtitleLineHeight: 1.55,
      subtitleColor: '#475569',
      headerBg: '#F8FAFC',
      headerPaddingY: 44,
    },
    style: {
      titleFontFamily: 'inherit',
      titleFontSize: 21,
      titleFontWeight: '500',
      titleColor: '#0F172A',
      expandedTitleColor: '#0F172A',
      descFontSize: 15,
      descFontWeight: '400',
      descLineHeight: 1.6,
      descColor: '#475569',
      dividerColor: '#E2E8F0',
      dividerThickness: 1,
      itemPaddingY: 22,
      itemPaddingX: 0,
      itemSpacingPx: 0,
      itemMinHeightPx: 72,
      expandedTopGapPx: 8,
      iconSize: 18,
      iconColor: '#0F172A',
      iconBg: '#F1F5F9',
      iconWidthPx: 52,
      iconHeightPx: 36,
    },
    layout: {
      containerMaxWidthPx: 1160,
      accordionTopPx: 24,
      accordionBottomPx: 64,
      bgColor: '#FFFFFF',
    },
    items,
  };
}

function mergeTechnologyServicesConfig(
  rawJson: unknown,
  name: string,
  slug: string
): TechnologyServicesConfig {
  const base = defaultTechnologyServicesConfig(name, slug);
  const parsed = parseJson<Partial<TechnologyServicesConfig>>(rawJson, {});
  const mergedItems =
    Array.isArray(parsed.items) && parsed.items.length > 0 ? parsed.items : base.items;
  return {
    ...base,
    ...parsed,
    header: { ...base.header, ...(parsed.header || {}) },
    style: { ...base.style, ...(parsed.style || {}) },
    layout: { ...base.layout, ...(parsed.layout || {}) },
    items: mergedItems,
  };
}

export function defaultTechnologyDeliveryProcessConfig(): TechnologyDeliveryProcessConfig {
  return {
    visible: true,
    headingText: 'A Proven Delivery Process',
    highlightedText: 'A Proven',
    subtitle: 'We follow a structured process to ensure timely delivery, quality results, and lasting business value.',
    steps: [
      { id: 'product-vision', title: 'Product vision', description: 'Understand your goals and challenges.', iconKey: 'product-vision', visible: true },
      { id: 'discovery-requirements', title: 'Discovery & requirements', description: 'Define scope, users and technical needs.', iconKey: 'discovery-requirements', visible: true },
      { id: 'architecture-ux', title: 'Architecture & UX', description: 'Design the solution and plan the architecture.', iconKey: 'architecture-ux', visible: true },
      { id: 'agile-development', title: 'Agile development', description: 'Build in iterative sprints with regular updates.', iconKey: 'agile-development', visible: true },
      { id: 'testing-validation', title: 'Testing & validation', description: 'Ensure quality, security and performance.', iconKey: 'testing-validation', visible: true },
      { id: 'launch-improvement', title: 'Launch & improvement', description: 'Deploy and support your growth journey.', iconKey: 'launch-improvement', visible: true },
    ],
  };
}

function mergeTechnologyDeliveryProcessConfig(rawJson: unknown): TechnologyDeliveryProcessConfig {
  const base = defaultTechnologyDeliveryProcessConfig();
  const parsed = parseJson<Partial<TechnologyDeliveryProcessConfig>>(rawJson, {});
  return {
    ...base,
    ...parsed,
    steps: Array.isArray(parsed.steps) && parsed.steps.length > 0 ? parsed.steps : base.steps,
  };
}

function makeStackItem(id: string, name: string, label: string): TechnologyStackLogoItem {
  return {
    id,
    name,
    label,
    builtinIconId: id,
    logoUrl: '',
    alt: name,
    description: '',
    visible: true,
  };
}

export function defaultTechnologyFutureReadyConfig(): TechnologyFutureReadyConfig {
  const categories: TechnologyStackCategoryConfig[] = [
    {
      id: 'frontend',
      name: 'Frontend Technologies',
      panelTitle: 'Frontend Technologies',
      description: 'Creating fast, responsive, and engaging user experiences across web platforms.',
      visible: true,
      technologies: [
        makeStackItem('html5', 'HTML5', 'HTML'),
        makeStackItem('css3', 'CSS3', 'CSS'),
        makeStackItem('javascript', 'JavaScript', 'JS'),
        makeStackItem('react', 'React JS', 'React JS'),
        makeStackItem('angular', 'Angular', 'ANGULAR'),
        makeStackItem('vue', 'Vue JS', 'VUE JS'),
      ],
    },
    {
      id: 'backend',
      name: 'Backend Technologies',
      panelTitle: 'Backend Technologies',
      description: 'Architecting secure, scalable, and high-performance server-side applications.',
      visible: true,
      technologies: [
        makeStackItem('python', 'Python', 'Python'),
        makeStackItem('java', 'Java', 'Java'),
        makeStackItem('nodejs', 'Node.js', 'Node.js'),
        makeStackItem('php', 'PHP', 'PHP'),
        makeStackItem('dotnet', '.NET Core', '.NET'),
        makeStackItem('ror', 'Ruby on Rails', 'Ruby on Rails'),
      ],
    },
    {
      id: 'mobile',
      name: 'Mobile Development Platforms',
      panelTitle: 'Mobile Development Platforms',
      description: 'Building intuitive native and cross-platform mobile applications for iOS and Android.',
      visible: true,
      technologies: [
        makeStackItem('ios', 'iOS / Apple', 'iOS'),
        makeStackItem('android', 'Android', 'Android'),
        makeStackItem('react-native', 'React Native', 'React Native'),
        makeStackItem('flutter', 'Flutter', 'Flutter'),
        makeStackItem('swift', 'Swift', 'Swift'),
        makeStackItem('kotlin', 'Kotlin', 'Kotlin'),
      ],
    },
    {
      id: 'databases',
      name: 'Databases',
      panelTitle: 'Databases',
      description: 'Reliable relational and NoSQL data stores engineered for speed and integrity.',
      visible: true,
      technologies: [
        makeStackItem('postgresql', 'PostgreSQL', 'PostgreSQL'),
        makeStackItem('mysql', 'MySQL', 'MySQL'),
        makeStackItem('mongodb', 'MongoDB', 'MongoDB'),
        makeStackItem('redis', 'Redis', 'Redis'),
        makeStackItem('oracle', 'Oracle', 'Oracle'),
        makeStackItem('sqlserver', 'SQL Server', 'SQL Server'),
      ],
    },
    {
      id: 'cloud',
      name: 'Cloud',
      panelTitle: 'Cloud',
      description: 'Scalable cloud-native infrastructure and managed services across leading providers.',
      visible: true,
      technologies: [
        makeStackItem('aws', 'AWS', 'AWS'),
        makeStackItem('azure', 'Microsoft Azure', 'Azure'),
        makeStackItem('gcp', 'Google Cloud', 'Google Cloud'),
        makeStackItem('docker-cloud', 'Docker', 'Docker'),
        makeStackItem('kubernetes-cloud', 'Kubernetes', 'Kubernetes'),
        makeStackItem('cloudflare', 'Cloudflare', 'Cloudflare'),
      ],
    },
    {
      id: 'testing',
      name: 'Testing',
      panelTitle: 'Testing',
      description: 'Automated testing frameworks ensuring reliability, security, and performance.',
      visible: true,
      technologies: [
        makeStackItem('selenium', 'Selenium', 'Selenium'),
        makeStackItem('cypress', 'Cypress', 'Cypress'),
        makeStackItem('junit', 'JUnit', 'JUnit'),
        makeStackItem('jmeter', 'Apache JMeter', 'JMeter'),
        makeStackItem('appium', 'Appium', 'Appium'),
        makeStackItem('jest', 'Jest', 'Jest'),
      ],
    },
    {
      id: 'devops',
      name: 'DevOps',
      panelTitle: 'DevOps',
      description: 'Streamlined CI/CD pipelines, containerization, and developer tooling.',
      visible: true,
      technologies: [
        makeStackItem('git', 'Git', 'Git'),
        makeStackItem('docker', 'Docker', 'Docker'),
        makeStackItem('kubernetes', 'Kubernetes', 'Kubernetes'),
        makeStackItem('jira', 'Jira', 'Jira'),
        makeStackItem('vscode', 'VS Code', 'VS Code'),
        makeStackItem('postman', 'Postman', 'Postman'),
      ],
    },
  ];

  return {
    visible: true,
    headingText: 'Future-Ready Technology',
    highlightedText: 'Future-Ready',
    subtitle: 'We use reliable, modern technologies to build secure, scalable software.',
    defaultActiveCategoryId: 'frontend',
    categories,
  };
}

function mergeTechnologyFutureReadyConfig(rawJson: unknown): TechnologyFutureReadyConfig {
  const base = defaultTechnologyFutureReadyConfig();
  const parsed = parseJson<Partial<TechnologyFutureReadyConfig>>(rawJson, {});
  const categories =
    Array.isArray(parsed.categories) && parsed.categories.length > 0
      ? parsed.categories.map((cat) => ({
          ...cat,
          visible: cat.visible !== false,
          technologies: Array.isArray(cat.technologies)
            ? cat.technologies.map((t) => ({ ...t, visible: t.visible !== false }))
            : [],
        }))
      : base.categories;
  return {
    ...base,
    ...parsed,
    categories,
  };
}

export function defaultTechnologyBenefitImage(url = '', alt = ''): TechnologyBenefitImageConfig {
  return {
    url,
    alt,
    widthPercent: 100,
    heightPx: 230,
    aspectRatio: 'auto',
    fit: 'contain',
    cropZoom: 1,
    cropX: 50,
    cropY: 50,
    borderRadius: 12,
    align: 'center',
  };
}

export function defaultTechnologyBenefitsConfig(name = '', _slug = ''): TechnologyBenefitsConfig {
  const techName = name || 'Technology';
  const defaultItems: TechnologyBenefitItemConfig[] = [
    {
      id: 'ben_1',
      title: 'Scalability & Flexibility',
      description: 'Grow your application with changing business needs.',
      detailedDescription: '',
      visible: true,
      layoutOverride: 'inherit',
      image: defaultTechnologyBenefitImage('/images/technology/benefits/scalability.png', 'Scalability & Flexibility'),
    },
    {
      id: 'ben_2',
      title: 'Cost-Effective Development',
      description: 'Reduce development time and complexity.',
      detailedDescription: '',
      visible: true,
      layoutOverride: 'inherit',
      image: defaultTechnologyBenefitImage('/images/technology/benefits/cost-effective.png', 'Cost-Effective Development'),
    },
    {
      id: 'ben_3',
      title: 'Enhanced Security',
      description: 'Protect applications with built-in security features.',
      detailedDescription: '',
      visible: true,
      layoutOverride: 'inherit',
      image: defaultTechnologyBenefitImage('/images/technology/benefits/enhanced-security.png', 'Enhanced Security'),
    },
    {
      id: 'ben_4',
      title: 'Rich Ecosystem',
      description: 'Accelerate development with reusable libraries.',
      detailedDescription: '',
      visible: true,
      layoutOverride: 'inherit',
      image: defaultTechnologyBenefitImage('/images/technology/benefits/rich-ecosystem.png', 'Rich Ecosystem'),
    },
    {
      id: 'ben_5',
      title: 'High Performance',
      description: 'Deliver smooth and reliable application experiences.',
      detailedDescription: '',
      visible: true,
      layoutOverride: 'inherit',
      image: defaultTechnologyBenefitImage('/images/technology/benefits/high-performance.png', 'High Performance'),
    },
    {
      id: 'ben_6',
      title: 'Strong Community',
      description: 'Benefit from continuous improvements and support.',
      detailedDescription: '',
      visible: true,
      layoutOverride: 'inherit',
      image: defaultTechnologyBenefitImage('/images/technology/benefits/strong-community.png', 'Strong Community'),
    },
  ];

  return {
    visible: true,
    header: {
      headingText: `Benefits of ${techName}`,
      highlightedText: techName,
      highlightColor: '#1887C9',
      fontFamily: 'inherit',
      fontSize: 40,
      fontWeight: '700',
      lineHeight: 1.2,
      letterSpacing: -0.5,
      color: '#0F172A',
      align: 'center',
      maxWidthPx: 760,
      subtitle: `Why Choose ${techName} for Your Business?`,
      subtitleFontFamily: 'inherit',
      subtitleFontSize: 16,
      subtitleFontWeight: '400',
      subtitleLineHeight: 1.55,
      subtitleColor: '#64748B',
      subtitleAlign: 'center',
      subtitleMaxWidthPx: 620,
    },
    typography: {
      titleFontFamily: 'inherit',
      titleFontSize: 32,
      titleFontWeight: '700',
      titleLineHeight: 1.22,
      titleColor: '#0F172A',
      titleMaxWidthPx: 360,
      descFontFamily: 'inherit',
      descFontSize: 15,
      descFontWeight: '400',
      descLineHeight: 1.6,
      descColor: '#475569',
      descMaxWidthPx: 360,
    },
    layout: {
      preset: 'alternating',
      textColumnWidthPercent: 48,
      imageColumnWidthPercent: 52,
      columnGapPx: 48,
      rowGapPx: 52,
      headerToListGapPx: 48,
      paddingTopPx: 72,
      paddingBottomPx: 72,
      verticalAlign: 'center',
      bgColor: '#F8FAFC',
      containerMaxWidthPx: 960,
    },
    items: defaultItems,
  };
}

function mergeTechnologyBenefitsConfig(rawJson: unknown, name = '', slug = ''): TechnologyBenefitsConfig {
  const base = defaultTechnologyBenefitsConfig(name, slug);
  const parsed = parseJson<Partial<TechnologyBenefitsConfig>>(rawJson, {});
  const items = Array.isArray(parsed.items)
    ? parsed.items.map((item) => ({
        ...item,
        detailedDescription: item.detailedDescription ?? '',
        visible: item.visible !== false,
        layoutOverride: item.layoutOverride || 'inherit',
        image: {
          ...defaultTechnologyBenefitImage('', item.title || ''),
          ...(item.image || {}),
        },
      }))
    : base.items;
  return {
    ...base,
    ...parsed,
    header: { ...base.header, ...(parsed.header || {}) },
    typography: { ...base.typography, ...(parsed.typography || {}) },
    layout: { ...base.layout, ...(parsed.layout || {}) },
    items,
  };
}

function mapTechnology(row: any): CmsTechnology {
  const name = row.name || 'Technology';
  const shortDesc = row.shortDescription || '';
  const logoUrl = row.logoUrl || '';
  return {
    id: row.id,
    name,
    slug: row.slug,
    previousSlugs: parseJson(row.previousSlugsJson, []),
    category: row.category || 'Backend Development',
    shortDescription: shortDesc,
    fullDescription: row.fullDescription || '',
    logoUrl,
    featuredImage: row.featuredImage || '',
    showOnListing: row.showOnListing !== 0,
    status: row.status as TechnologyStatus,
    scheduledAt: row.scheduledAt ?? null,
    heroConfig: mergeTechnologyHeroConfig(row.heroConfigJson, name, shortDesc, logoUrl),
    overviewConfig: mergeTechnologyOverviewConfig(row.overviewConfigJson, name, row.slug || '', logoUrl),
    whyChooseConfig: mergeTechnologyWhyChooseConfig(row.whyChooseConfigJson, name),
    servicesConfig: mergeTechnologyServicesConfig(row.servicesConfigJson, name, row.slug || ''),
    deliveryProcessConfig: mergeTechnologyDeliveryProcessConfig(row.deliveryProcessConfigJson),
    futureReadyConfig: mergeTechnologyFutureReadyConfig(row.futureReadyConfigJson),
    benefitsConfig: mergeTechnologyBenefitsConfig(row.benefitsConfigJson, name, row.slug || ''),
    sections: parseJson<TechnologySectionItem[]>(row.sectionsJson, []),
    seoTitle: row.seoTitle || '',
    seoDescription: row.seoDescription || '',
    canonicalUrl: row.canonicalUrl || '',
    ogTitle: row.ogTitle || '',
    ogDescription: row.ogDescription || '',
    ogImage: row.ogImage || '',
    noIndex: Boolean(row.noIndex),
    publishedAt: row.publishedAt ?? null,
    updatedAt: row.updatedAt,
  };
}

function promoteScheduledTechnologies(db: DatabaseSync) {
  const now = new Date().toISOString();
  db.prepare(
    `UPDATE cms_technologies SET status = 'PUBLISHED', publishedAt = COALESCE(publishedAt, ?), updatedAt = ?
     WHERE status = 'SCHEDULED' AND scheduledAt IS NOT NULL AND scheduledAt <= ?`
  ).run(now, now, now);
}

function recordTechnologyRevision(db: DatabaseSync, tech: CmsTechnology, summary: string) {
  const maxNum = Number(
    (db.prepare(`SELECT MAX(revisionNumber) as m FROM cms_technology_revisions WHERE technologyId = ?`).get(tech.id) as any)?.m || 0
  );
  db.prepare(
    `INSERT INTO cms_technology_revisions (id, technologyId, revisionNumber, summary, snapshotJson, createdAt)
     VALUES (?, ?, ?, ?, ?, ?)`
  ).run(uid('trev'), tech.id, maxNum + 1, summary, JSON.stringify(tech), new Date().toISOString());
}

export function listTechnologyRevisions(technologyId: string): CmsTechnologyRevision[] {
  return getCmsDb()
    .prepare(`SELECT * FROM cms_technology_revisions WHERE technologyId = ? ORDER BY revisionNumber DESC LIMIT 20`)
    .all(technologyId) as unknown as CmsTechnologyRevision[];
}

function seedDefaultTechnologiesIfEmpty(db: DatabaseSync) {
  const count = Number((db.prepare(`SELECT COUNT(*) as c FROM cms_technologies`).get() as any)?.c || 0);
  if (count > 0) return;

  const now = new Date().toISOString();
  const seeds = [
    {
      id: 'tech_ruby_on_rails',
      name: 'Ruby on Rails',
      slug: 'ruby-on-rails',
      category: 'Backend Development',
      logoUrl: '/images/technologies/rails.png',
      shortDescription:
        'Build scalable, secure, and high-performance web applications with expert Ruby on Rails developers.',
    },
    {
      id: 'tech_java',
      name: 'Java',
      slug: 'java',
      category: 'Enterprise Technologies',
      logoUrl: '/images/technologies/java.png',
      shortDescription:
        "Develop secure, high-performance, and enterprise-grade applications powered by Java's flexibility and reliability.",
    },
    {
      id: 'tech_android',
      name: 'Android',
      slug: 'android',
      category: 'Mobile App Development',
      logoUrl: '/images/technologies/android.png',
      shortDescription:
        'Create intuitive and feature-rich Android applications that deliver seamless experiences across mobile devices.',
    },
    {
      id: 'tech_ios',
      name: 'iOS',
      slug: 'ios',
      category: 'Mobile App Development',
      logoUrl: '/images/technologies/ios.png',
      shortDescription:
        'Transform your ideas into powerful iOS applications designed for performance, usability, and engaging user experiences.',
    },
    {
      id: 'tech_python',
      name: 'Python',
      slug: 'python',
      category: 'AI & Machine Learning',
      logoUrl: '/images/technologies/python.png',
      shortDescription:
        'Build intelligent, scalable, and efficient applications using Python for web development, automation, data processing, and AI-driven solutions.',
    },
    {
      id: 'tech_dotnet',
      name: '.NET',
      slug: 'dotnet',
      category: 'Enterprise Technologies',
      logoUrl: '/images/technologies/dotnet.png',
      shortDescription:
        'Develop secure and enterprise-ready applications with .NET, designed for performance, scalability, and seamless integrations.',
    },
    {
      id: 'tech_react_native',
      name: 'React Native',
      slug: 'react-native',
      category: 'Mobile App Development',
      logoUrl: '/images/technologies/react.png',
      shortDescription:
        'Accelerate mobile app development with cross-platform solutions that deliver consistent experiences across iOS and Android.',
    },
    {
      id: 'tech_php',
      name: 'PHP',
      slug: 'php',
      category: 'Backend Development',
      logoUrl: '/images/technologies/php.png',
      shortDescription:
        'Create dynamic, flexible, and high-performance web applications using PHP and modern development frameworks.',
    },
    {
      id: 'tech_angular',
      name: 'Angular',
      slug: 'angular',
      category: 'Frontend Development',
      logoUrl: '/images/technologies/angular.png',
      shortDescription:
        "Build responsive, scalable, and feature-rich web applications with Angular's structured development framework.",
    },
  ];

  const stmt = db.prepare(
    `INSERT INTO cms_technologies (
      id, name, slug, previousSlugsJson, category, shortDescription, fullDescription,
      logoUrl, featuredImage, showOnListing, status, scheduledAt,
      heroConfigJson, sectionsJson,
      seoTitle, seoDescription, canonicalUrl, ogTitle, ogDescription, ogImage, noIndex,
      publishedAt, updatedAt
    ) VALUES (?, ?, ?, '[]', ?, ?, ?, ?, '', 1, 'PUBLISHED', NULL, ?, ?, ?, ?, ?, ?, ?, ?, 0, ?, ?)`
  );

  for (const s of seeds) {
    const hero = defaultTechnologyHeroConfig(s.name, s.shortDescription, s.logoUrl);
    const sections = [
      createDefaultTechnologySection('overview', s.name),
      createDefaultTechnologySection('services', s.name),
      createDefaultTechnologySection('why_choose', s.name),
      createDefaultTechnologySection('final_cta', s.name),
    ];
    stmt.run(
      s.id,
      s.name,
      s.slug,
      s.category,
      s.shortDescription,
      s.shortDescription,
      s.logoUrl,
      JSON.stringify(hero),
      JSON.stringify(sections),
      `${s.name} Development Company | Webkorps`,
      s.shortDescription,
      `/technologies/${s.slug}`,
      `${s.name} Development Company | Webkorps`,
      s.shortDescription,
      s.logoUrl,
      now,
      now
    );
  }
}

export function listTechnologies(onlyPublished = false): CmsTechnology[] {
  const db = getCmsDb();
  promoteScheduledTechnologies(db);
  const sql = onlyPublished
    ? `SELECT * FROM cms_technologies WHERE status = 'PUBLISHED' ORDER BY updatedAt DESC`
    : `SELECT * FROM cms_technologies ORDER BY updatedAt DESC`;
  return db.prepare(sql).all().map(mapTechnology);
}

export function getTechnologyById(id: string): CmsTechnology | null {
  const db = getCmsDb();
  promoteScheduledTechnologies(db);
  const row = db.prepare(`SELECT * FROM cms_technologies WHERE id = ?`).get(id);
  return row ? mapTechnology(row) : null;
}

export function getTechnologyBySlug(
  slug: string,
  onlyPublished = true
): { tech: CmsTechnology; redirectedFrom?: string } | null {
  const db = getCmsDb();
  promoteScheduledTechnologies(db);
  const statusClause = onlyPublished ? `AND status = 'PUBLISHED'` : '';
  const exact = db.prepare(`SELECT * FROM cms_technologies WHERE slug = ? ${statusClause}`).get(slug);
  if (exact) {
    return { tech: mapTechnology(exact) };
  }
  const all = db.prepare(`SELECT * FROM cms_technologies WHERE 1=1 ${statusClause}`).all().map(mapTechnology);
  const matchedOld = all.find((t) => t.previousSlugs.includes(slug));
  if (matchedOld) {
    return { tech: matchedOld, redirectedFrom: slug };
  }
  return null;
}

export function createTechnology(input: {
  name: string;
  slug?: string;
  category?: string;
  shortDescription?: string;
}): CmsTechnology {
  const db = getCmsDb();
  const id = uid('tech');
  const now = new Date().toISOString();
  const name = input.name.trim() || 'New Technology';
  const baseSlug = slugify(input.slug || name);
  const slug = getTechnologyBySlug(baseSlug, false) ? `${baseSlug}-${id.slice(-4)}` : baseSlug;
  const shortDesc =
    input.shortDescription?.trim() ||
    `Build scalable, secure, and high-performance applications with expert ${name} developers.`;
  const hero = defaultTechnologyHeroConfig(name, shortDesc, '');
  const sections = [
    createDefaultTechnologySection('overview', name),
    createDefaultTechnologySection('services', name),
    createDefaultTechnologySection('final_cta', name),
  ];

  db.prepare(
    `INSERT INTO cms_technologies (
      id, name, slug, previousSlugsJson, category, shortDescription, fullDescription,
      logoUrl, featuredImage, showOnListing, status, scheduledAt,
      heroConfigJson, sectionsJson,
      seoTitle, seoDescription, canonicalUrl, ogTitle, ogDescription, ogImage, noIndex,
      publishedAt, updatedAt
    ) VALUES (?, ?, ?, '[]', ?, ?, ?, '', '', 1, 'DRAFT', NULL, ?, ?, ?, ?, ?, ?, ?, '', 0, NULL, ?)`
  ).run(
    id,
    name,
    slug,
    input.category || 'Backend Development',
    shortDesc,
    shortDesc,
    JSON.stringify(hero),
    JSON.stringify(sections),
    `${name} Development Company | Webkorps`,
    shortDesc,
    `/technologies/${slug}`,
    `${name} Development Company | Webkorps`,
    shortDesc,
    now
  );

  const created = getTechnologyById(id)!;
  recordTechnologyRevision(db, created, 'Created technology draft');
  return created;
}

export function updateTechnology(
  id: string,
  patch: Partial<CmsTechnology>,
  summary = 'Updated technology'
): CmsTechnology | null {
  const db = getCmsDb();
  const existing = getTechnologyById(id);
  if (!existing) return null;

  const now = new Date().toISOString();
  const nextStatus = patch.status ?? existing.status;
  const nextPublishedAt =
    nextStatus === 'PUBLISHED'
      ? existing.publishedAt || now
      : nextStatus === 'DRAFT'
      ? null
      : existing.publishedAt;

  const nextSlug = patch.slug !== undefined ? slugify(patch.slug) : existing.slug;
  const nextPrevSlugs = Array.from(
    new Set([
      ...existing.previousSlugs,
      ...(nextSlug !== existing.slug ? [existing.slug] : []),
    ])
  ).filter((s) => s !== nextSlug);

  db.prepare(
    `UPDATE cms_technologies SET
      name = ?, slug = ?, previousSlugsJson = ?, category = ?, shortDescription = ?, fullDescription = ?,
      logoUrl = ?, featuredImage = ?, showOnListing = ?, status = ?, scheduledAt = ?,
      heroConfigJson = ?, overviewConfigJson = ?, whyChooseConfigJson = ?, servicesConfigJson = ?, deliveryProcessConfigJson = ?, futureReadyConfigJson = ?, benefitsConfigJson = ?, sectionsJson = ?,
      seoTitle = ?, seoDescription = ?, canonicalUrl = ?, ogTitle = ?, ogDescription = ?, ogImage = ?, noIndex = ?,
      publishedAt = ?, updatedAt = ?
     WHERE id = ?`
  ).run(
    patch.name ?? existing.name,
    nextSlug,
    JSON.stringify(nextPrevSlugs),
    patch.category ?? existing.category,
    patch.shortDescription ?? existing.shortDescription,
    patch.fullDescription ?? existing.fullDescription,
    patch.logoUrl ?? existing.logoUrl,
    patch.featuredImage ?? existing.featuredImage,
    (patch.showOnListing ?? existing.showOnListing) ? 1 : 0,
    nextStatus,
    patch.scheduledAt !== undefined ? patch.scheduledAt : existing.scheduledAt,
    JSON.stringify(patch.heroConfig ?? existing.heroConfig),
    JSON.stringify(patch.overviewConfig ?? existing.overviewConfig),
    JSON.stringify(patch.whyChooseConfig ?? existing.whyChooseConfig),
    JSON.stringify(patch.servicesConfig ?? existing.servicesConfig),
    JSON.stringify(patch.deliveryProcessConfig ?? existing.deliveryProcessConfig),
    JSON.stringify(patch.futureReadyConfig ?? existing.futureReadyConfig),
    JSON.stringify(patch.benefitsConfig ?? existing.benefitsConfig),
    JSON.stringify(patch.sections ?? existing.sections),
    patch.seoTitle ?? existing.seoTitle,
    patch.seoDescription ?? existing.seoDescription,
    patch.canonicalUrl ?? existing.canonicalUrl,
    patch.ogTitle ?? existing.ogTitle,
    patch.ogDescription ?? existing.ogDescription,
    patch.ogImage ?? existing.ogImage,
    (patch.noIndex ?? existing.noIndex) ? 1 : 0,
    nextPublishedAt,
    now,
    id
  );

  const updated = getTechnologyById(id)!;
  recordTechnologyRevision(db, updated, summary);
  return updated;
}

function seedDefaultBlogsIfEmpty(db: DatabaseSync) {
  const count = Number((db.prepare(`SELECT COUNT(*) as c FROM cms_blogs`).get() as any)?.c || 0);
  if (count > 0) return;

  const now = new Date().toISOString();
  const seeds = [
    {
      id: 'blog_app_cost_2026',
      title: 'Best NoviSign Alternatives: 9 Digital Signage Platforms Compared',
      slug: 'best-novisign-alternatives-digital-signage',
      category: 'Communications',
      author: 'Webkorps Editorial',
      excerpt:
        'If you are evaluating a NoviSign alternative, you are likely weighing cost per screen, security controls, integration depth or how well the platform...',
      publishedAt: '2026-12-01T00:00:00.000Z',
    },
    {
      id: 'blog_industrial_iot_2026',
      title: 'Industrial IoT Pilots Are Failing. Here Is Where to Fix Them',
      slug: 'industrial-iot-pilots-are-failing',
      category: 'AI-ML Development',
      author: 'Webkorps Editorial',
      excerpt:
        'Most IIoT initiatives stall between proof-of-concept and factory rollout. Learn how edge telemetry, unified data pipelines, and resilient cloud sync...',
      publishedAt: '2026-11-18T00:00:00.000Z',
    },
    {
      id: 'blog_power_bi_2026',
      title: 'Power BI Consulting for Enterprise Digital Transformation',
      slug: 'power-bi-consulting-digital-transformation',
      category: 'Technology',
      author: 'Webkorps Editorial',
      excerpt:
        'Turn fragmented ERP and CRM data into real-time executive dashboards. Explore governance, row-level security, and semantic modeling patterns...',
      publishedAt: '2026-11-04T00:00:00.000Z',
    },
    {
      id: 'blog_rails_scale_2026',
      title: 'Scaling Ruby on Rails Applications for High-Traffic Platforms',
      slug: 'scaling-ruby-on-rails-applications',
      category: 'Engineering',
      author: 'Webkorps Editorial',
      excerpt:
        'From database read replicas and Sidekiq worker tuning to fragment caching and zero-downtime migrations, discover proven Rails scaling...',
      publishedAt: '2026-10-22T00:00:00.000Z',
    },
    {
      id: 'blog_cloud_finops_2026',
      title: 'Cloud FinOps: Cutting AWS & Kubernetes Spend Without Slowing Teams',
      slug: 'cloud-finops-aws-kubernetes-spend',
      category: 'Cloud & DevOps',
      author: 'Webkorps Editorial',
      excerpt:
        'Right-sizing compute, autoscaling spot nodes, and eliminating idle storage can reduce monthly cloud bills by 30%+ without sacrificing...',
      publishedAt: '2026-10-08T00:00:00.000Z',
    },
    {
      id: 'blog_ai_agents_2026',
      title: 'Production AI Workflows: Guardrails, Evals & Latency Optimization',
      slug: 'production-ai-workflows-guardrails-evals',
      category: 'AI-ML Development',
      author: 'Webkorps Editorial',
      excerpt:
        'Moving generative AI from demo to production requires deterministic tool contracts, automated evaluation suites, and strict cost controls...',
      publishedAt: '2026-09-25T00:00:00.000Z',
    },
  ];

  const stmt = db.prepare(
    `INSERT INTO cms_blogs (
      id, title, slug, category, author, excerpt, featuredImage, blocksJson,
      status, seoTitle, seoDescription, publishedAt, updatedAt
    ) VALUES (?, ?, ?, ?, ?, ?, '', ?, 'PUBLISHED', ?, ?, ?, ?)`
  );

  for (const s of seeds) {
    const blocks = [
      { id: `${s.id}_p1`, type: 'paragraph', content: s.excerpt },
    ];
    stmt.run(
      s.id,
      s.title,
      s.slug,
      s.category,
      s.author,
      s.excerpt,
      JSON.stringify(blocks),
      `${s.title} | Webkorps`,
      s.excerpt,
      s.publishedAt,
      now
    );
  }
}

export function duplicateTechnology(id: string): CmsTechnology | null {
  const existing = getTechnologyById(id);
  if (!existing) return null;
  const copy = createTechnology({
    name: `${existing.name} (Copy)`,
    category: existing.category,
    shortDescription: existing.shortDescription,
  });
  return updateTechnology(
    copy.id,
    {
      ...existing,
      id: copy.id,
      name: `${existing.name} (Copy)`,
      slug: copy.slug,
      previousSlugs: [],
      status: 'DRAFT',
      publishedAt: null,
    },
    `Duplicated from ${existing.name}`
  );
}

export function deleteTechnology(id: string): boolean {
  const db = getCmsDb();
  db.prepare(`DELETE FROM cms_technology_revisions WHERE technologyId = ?`).run(id);
  const res = db.prepare(`DELETE FROM cms_technologies WHERE id = ?`).run(id);
  return Number(res.changes) > 0;
}
