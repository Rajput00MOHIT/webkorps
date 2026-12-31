# Deployment, Cutover & Disaster Recovery Runbook (Phase 09.1)

## 1. Environment Separation
| Environment | Frontend Host | Backend Host | Database | Indexing |
| --- | --- | --- | --- | --- |
| Development | `http://localhost:3000` | `http://127.0.0.1:4000` | `embedded-postgres` (`127.0.0.1:5433/webkorps_cms`) | Local only |
| Staging | Vercel Preview / Custom Staging Domain | Node 24+ Runtime | Managed PostgreSQL (TLS + PITR) | `noindex, nofollow` |
| Production | `https://www.webkorps.com` (Vercel Root: `frontend`) | Persistent Node 24+ Runtime | Managed PostgreSQL (TLS + PITR + Read-Only Replica/Pool) | Public indexable (`admin` always `noindex`) |

## 2. Backup & Recovery Objectives
- **Database**: Daily automated encrypted snapshots + continuous WAL Point-in-Time Recovery (RPO <= 5 minutes, RTO <= 30 minutes).
- **Object Storage**: Versioning enabled on both public media and private quarantine buckets; deletion replay procedure re-applies `cms_applications` purge logs after any DB restore.
- **Last-Known-Good Snapshot**: Retain previous immutable build + `extracted-manifest.json` + `webkorps-baseline-e975b6ecb9e9.tar.gz`.

## 3. Fail-Closed & Rollback Policy
1. **Admin, Candidate Data & Writes**: Always fail closed (`503 SERVICE_UNAVAILABLE` if DB is unreachable; `307 -> /admin/login` on unauthenticated SSR).
2. **Withdrawn / Draft / Private Entries**: Never fall back to old static copy; return `404`.
3. **Rollback Sequence**:
   - Set `CMS_READ_ENABLED=false` (reverts public routes to verified static baseline immediately).
   - Revert `frontend` / `backend` deployment to previous immutable build.
   - Never restore an older database snapshot over newer candidate applications without reconciling `cms_applications` and `cms_audit_events`.
