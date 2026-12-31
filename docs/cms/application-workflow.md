# Recruitment & Application Workflow

## Pipeline Stages
`NEW` → `UNDER_REVIEW` → `SHORTLISTED` → `INTERVIEW` (Interview Scheduled / Interviewing) → `SELECTED` / `REJECTED` (or `WITHDRAWN`).

- Every status change writes an immutable `StageChange` row (`actorId`, `fromStage`, `toStage`, `reason`, `createdAt`) and an `AuditEvent`.
- Recruiters can be assigned to applications (`assignedRecruiterId` / `assignedRecruiterName`) and can add private `CandidateNote` records.
- Closing or archiving a job sets `listingStatus = CLOSED | ARCHIVED`, hides the active apply CTA on the public page, and **preserves all historical applications and resumes**.
