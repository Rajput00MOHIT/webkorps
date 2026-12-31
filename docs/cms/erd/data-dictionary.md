# CMS Data Dictionary (Phase 02.1)

| Table | Purpose | Primary Key | Key Constraints & Indexes |
| --- | --- | --- | --- |
| `cms_users` | Admin/editorial/recruiter identities | `id` (`uuid`) | Unique `email`, `normalized_email`; `lock_version` |
| `cms_roles` | 7 system RBAC roles (`super_admin`, `admin`, `content_manager`, `content_editor`, `seo_manager`, `viewer`, `recruiter`) | `id` (`uuid`) | Unique `key` |
| `cms_permissions` | Granular `resource:action` permission keys | `id` (`uuid`) | Unique `key`, unique `(resource, action)` |
| `cms_user_roles` | User-to-role assignments | `(user_id, role_id)` | Cascade on user/role delete |
| `cms_role_permissions` | Role-to-permission grants | `(role_id, permission_id)` | Cascade on role/permission delete |
| `cms_sessions` | Revocable server-side sessions (digest only) | `id` (`uuid`) | Unique `token_digest`; index `(user_id, expires_at)` |
| `cms_tokens` | Single-use expiring invite/reset token digests | `id` (`uuid`) | Unique `token_digest`; index `(user_id, kind)` |
| `cms_entries` | Immutable editorial identity (`kind`, `source_key`, `slug`) | `id` (`uuid`) | Composite FKs to `cms_revisions(entry_id, id)` for `published_revision_id` & `working_revision_id` |
| `cms_revisions` | Immutable revision snapshots (`number`, `payload` JSONB, `checksum`) | `id` (`uuid`) | Unique `(entry_id, number)`, unique `(entry_id, id)` |
| `cms_sections` | Ordered template sections per revision | `id` (`uuid`) | Unique `(revision_id, position)`, `(revision_id, section_key)` |
| `cms_placements` | Ordered references to reusable entries + placement overrides | `id` (`uuid`) | Unique `(section_id, position)`; `Restrict` delete on referenced entry |
| `cms_seo_metadata` | Per-revision SEO, OG, Twitter, JSON-LD, sitemap inclusion | `id` (`uuid`) | Unique `revision_id` |
| `cms_route_bindings` | Normalized primary routes, aliases, 308 redirects, static reservations | `id` (`uuid`) | Unique `path`, unique `normalized_path` |
| `cms_reviews` | Editorial review decisions & comments | `id` (`uuid`) | Index `(revision_id)` |
| `cms_schedules` | UTC scheduled publication leases | `id` (`uuid`) | Index `(status, publish_at_utc)` |
| `cms_publications` | Immutable publish/unpublish/archive history | `id` (`uuid`) | Index `(entry_id, published_at)` |
| `cms_outbox_events` | Durable post-commit invalidation/webhook outbox | `id` (`uuid`) | Unique `delivery_key`; index `(status, available_at)` |
| `cms_audit_events` | Append-only redacted audit log | `id` (`uuid`) | Protected by `trg_cms_audit_immutable` trigger |
| `cms_media_assets` | Logical media asset identity | `id` (`uuid`) | Unique `stable_key` |
| `cms_media_versions` | Deduplicated binary/repo media versions (`sha256`, `scan_status`) | `id` (`uuid`) | Unique `storage_key`; index `(sha256)` |
| `cms_media_usages` | Slot usage + contextual alt per revision | `id` (`uuid`) | Unique `(revision_id, slot)`; `Restrict` delete |
| `cms_job_entries` | Job listing status, salary visibility, application window | `id` (`uuid`) | `chk_job_salary_range`, `chk_job_window_order` |
| `cms_recruitment_grants` | Per-job or general-interest recruiter access grants | `id` (`uuid`) | Unique `(user_id, scope_kind, job_id)` |
| `cms_applications` | Encrypted candidate intake (`job_id` XOR `is_general_interest`) | `id` (`uuid`) | `chk_application_job_or_general`; index `(job_id, stage, submitted_at)`, `(retention_until)` |
| `cms_candidate_notes` | Encrypted internal recruiter notes | `id` (`uuid`) | Index `(application_id, created_at)` |
| `cms_stage_changes` | Application stage transition log | `id` (`uuid`) | Index `(application_id, created_at)` |
| `cms_private_files` | Quarantined/scanned résumé metadata (<= 5 MB) | `id` (`uuid`) | `chk_private_file_size_limit`; unique `object_key` |
| `cms_import_runs` | Migration/import batch metadata & checkpoints | `id` (`uuid`) | Tracks `source_sha`, `environment`, `status` |
| `cms_source_mappings` | Imported source key -> `entry_id` reconciliation map | `id` (`uuid`) | Unique `(import_run_id, source_key)` |
