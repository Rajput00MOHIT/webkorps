# Physical ERD & Integrity Specification (Phase 02.1)

- **Database**: PostgreSQL 16+
- **ORM / Migration Strategy**: Prisma Client (`@prisma/client`) + versioned SQL migrations (`prisma/migrations/`) with `pg` driver support.
- **Key Conventions**: UUID primary keys (`uuid`), UTC timestamps (`timestamptz(3)`), optimistic locking (`lock_version`), soft deletion (`deleted_at` on `cms_entries`), immutable revision snapshots (`cms_revisions`).

```mermaid
erDiagram
  cms_users ||--o{ cms_user_roles : has
  cms_roles ||--o{ cms_user_roles : assigned
  cms_roles ||--o{ cms_role_permissions : grants
  cms_permissions ||--o{ cms_role_permissions : mapped
  cms_users ||--o{ cms_sessions : owns
  cms_users ||--o{ cms_tokens : receives
  cms_users ||--o{ cms_audit_events : triggers
  cms_entries ||--o{ cms_revisions : versions
  cms_revisions ||--o{ cms_sections : contains
  cms_sections ||--o{ cms_placements : references
  cms_entries ||--o{ cms_placements : targeted_by
  cms_revisions ||--o| cms_seo_metadata : describes
  cms_entries ||--o{ cms_route_bindings : binds
  cms_revisions ||--o{ cms_reviews : reviewed_in
  cms_revisions ||--o{ cms_schedules : scheduled_for
  cms_entries ||--o{ cms_publications : publishes
  cms_media_assets ||--o{ cms_media_versions : versions
  cms_media_versions ||--o{ cms_media_usages : used_in
  cms_job_entries ||--o{ cms_applications : receives
  cms_applications ||--o{ cms_candidate_notes : has
  cms_applications ||--o{ cms_stage_changes : tracks
  cms_applications ||--o{ cms_private_files : stores
  cms_users ||--o{ cms_recruitment_grants : scoped_by
```

## Database-Level Integrity Rules (Enforced in SQL Migrations)
1. **Same-Entry Pointer Enforcement**: Composite FKs `(id, published_revision_id) -> cms_revisions(entry_id, id)` and `(id, working_revision_id) -> cms_revisions(entry_id, id)` prevent cross-entry pointer corruption.
2. **Append-Only Audit Protection**: `BEFORE UPDATE OR DELETE` trigger on `cms_audit_events` raises an exception for all non-superuser/application roles.
3. **Domain CHECK Constraints**:
   - `cms_job_entries`: `salary_min IS NULL OR salary_max IS NULL OR salary_max >= salary_min`, and `opens_at IS NULL OR closes_at IS NULL OR closes_at > opens_at`.
   - `cms_applications`: `(job_id IS NOT NULL AND is_general_interest = false) OR (job_id IS NULL AND is_general_interest = true)`.
   - `cms_private_files`: `bytes > 0 AND bytes <= 5242880` (5 MB hard cap).
4. **Least-Privilege Roles**: Separate `webkorps_migrator` (DDL + migrations) and `webkorps_app` (DML only, no `TRUNCATE`/`DROP`, no `UPDATE`/`DELETE` on `cms_audit_events`).
