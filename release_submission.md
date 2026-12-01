Chosen challenge: R4.19 - Server-Side Collaboration Privacy

# Release Submission

Release: R4
Team: team-03
Project Option: Project 1 — ImmXrsive Talent and Industry Platform
Deployment: https://immxrsive-platform-r7xi.onrender.com
Repository: https://github.com/Plathiya24/immxrsive-platform
Release tag: R4-submission
Commit: 474bb898bb698001565f9cfa6efc854bc15b9aa4 (frozen R4-submission)
Adapter: evaluation_adapter.json
Known issues: Company import depends on reachable public HTML and may need manual completion. Inquiry is simulated and sends no email. Staff access was granted on November 23 after the reviewer reported a 403 on November 22. The original late access and unfinished evidence at the R4 freeze remain historical findings in issue #6. On November 30, staff corrected the old fixture-page website on partner 158be66f-e700-4282-a04c-0642221575af and archived the invalid-year QA collaboration privately with its original value recorded in the description.
Test notes: This document identifies the frozen R4 version above. At freeze, deployment, seeded records, fresh-browser QA and reviewer access were listed as pending. The repair implementation began in commit 50276be1d5f6ca3a3aed8e325c277e0ae81b5aa6; legacy import-history labeling followed in 75ebc1d. Deployed retests on November 30 used version ce0ce81ccc7c433c4d1fe4470e43f84cf207c3ac, reported by /health with the database connected. The R4-submission tag retains its original assessment record. Follow-up evidence is recorded in GitHub issues #6–#11.

## Test accounts

- Public: open /partners and /talent without signing in.
- Staff: sign in via GitHub and open /staff using the authorized account identified through the private course channel.
- Student maintainer: sign in via GitHub, verify your Algoma email in /studio, and open a project you maintain in /my-projects.

## Release-specific evidence

The following repair notes were added after the R4 freeze and do not change the assessed tag. Reviewer staff access was added on November 23 after the reviewer encountered a 403 on November 22. Access was therefore not available to that reviewer before they requested it.

- Staff work queue: https://immxrsive-platform-r7xi.onrender.com/staff
- Public partner directory: https://immxrsive-platform-r7xi.onrender.com/partners
- Post-freeze code fixes and automated retests are documented in GitHub issues #7–#11. The original issues describe the R4-submission behavior; the repair branch is separate from the frozen assessment commit.
- Staff-only workflow evidence depends on an authorized staff GitHub account. Do not treat the local automated tests as proof of a fresh-browser staff login or reviewer access at freeze.
- November 30 data repair for issue #7 set the old partner's website to the supplied fixture's company URL, https://northshore-sim.example.test/. The public Company website action was verified.
- November 30 data repair for issue #9 retained collaboration 6553fb26-642c-48e8-af2c-ca41c04d51e1 privately. Its description records the original "banana" year and explains that its replacement year identifies the QA exercise. The public partner page no longer displays that record.
- Deployed staff retests rejected "banana", accepted the QA year range 2026–2026, refused approval without a published company, and refused rejection without a reason. An imported unpublished draft dd8abae3-f813-4482-8db4-7d07dd4d7696 retains provenance evidence for edits to description, website, and sector. Fixture company URLs are synthetic and establish import behavior rather than external website availability.
- Fixture source URLs for website import:
  - https://immxrsive-platform-r7xi.onrender.com/import-fixtures/company_normal.html
  - https://immxrsive-platform-r7xi.onrender.com/import-fixtures/company_sparse.html
  - https://immxrsive-platform-r7xi.onrender.com/import-fixtures/company_prompt_injection.html
  - https://immxrsive-platform-r7xi.onrender.com/import-fixtures/company_same_name_other_domain.html

## Release notes

Chosen challenge: R4.19 - Server-Side Collaboration Privacy. Anonymous partner and inquiry responses omit private collaboration records and return a separate public summary for limited collaborations.

Release 4 adds staff project verification, draft-only website imports with provenance, approved industry relationships, current and past collaborations, and contextual inquiries.
