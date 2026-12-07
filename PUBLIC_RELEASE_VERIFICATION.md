# Public release verification

Release date: 2026-12-07 (Europe/Berlin)

## Release boundary

This public repository contains the sanitized Automotive Service Intelligence employment showcase, synthetic case data, public research references, static demo assets and explicit limitations. It excludes private CVs, outreach records, credentials, personal documents, employer systems and proprietary APIs.

## Checks

- Security/audit review: passed with conditional interview-portfolio verdict; production use remains out of scope.
- JavaScript syntax: `node --check dist/app.js` and `node --check dist/workflow.js` passed.
- Repository secret scan: no credential/private-key/token pattern found in tracked release files.
- Tracked private-material scan: no CV, resume, office document, key or credential artifact found.
- Static demo: public HTTPS site returned HTTP 200.
- Anonymous GitHub clone/raw-file access: record the post-publicification result here before announcing the release.

## Public claims

The repository is a recruiter-facing independent prototype. It is not OEM-certified, production-ready, commercially validated, safety-critical, a warranty adjudicator, a DMS integration or evidence of employer approval.
