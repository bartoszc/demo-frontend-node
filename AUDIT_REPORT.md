# 🔍 Weekly Dependency & Security Audit

**Repository:** demo-frontend-node
**Date:** 2026-04-21
**Agent:** Oz Weekly Audit

## Summary

| Category | Issues Found | Severity |
|----------|--------------|----------|
| Outdated Dependencies | 4 | ⚠️ Medium |
| Known CVEs | 3 | 🔴 High |
| Security Issues | 0 | ✅ None |

## Outdated Dependencies

| Package | Current | Latest | Behind |
|---------|---------|--------|--------|
| express | 4.17.1 | 4.21.x | minor/patch |
| axios | 0.27.2 | 1.7.x | major |
| lodash | 4.17.20 | 4.17.21 | patch |
| dotenv | 14.0.0 | 16.x | major |

## Known Vulnerabilities (CVEs)

| Package | CVE ID | Severity | Description |
|---------|--------|----------|-------------|
| axios@0.27.2 | CVE-2023-45857 | 🔴 High | CSRF token exposed in requests; upgrade to >= 1.6.0 |
| lodash@4.17.20 | CVE-2021-23337 | 🔴 High | Command injection via `template` function; fixed in 4.17.21 |
| express@4.17.1 | GHSA-rv95-896h-c2vc | ⚠️ Medium | Open redirect in `res.location`/`res.redirect`; fixed in 4.19.2 |

## Security Issues

No hardcoded secrets or unsafe patterns detected in source files.

## Recommendations

1. **Critical** (fix immediately):
   - Upgrade `axios` to `^1.7.0` to remediate CVE-2023-45857.
   - Upgrade `lodash` to `4.17.21` to remediate CVE-2021-23337.
2. **High** (fix this sprint):
   - Upgrade `express` to `^4.21.0` (or migrate to 5.x) to remediate GHSA-rv95-896h-c2vc and receive ongoing patches.
3. **Medium** (plan for next sprint):
   - Upgrade `dotenv` to `^16.4.0` for latest features and fixes.
   - Add a `package-lock.json`, `engines` field, and enable `npm audit` in CI.

## Notes / Tooling

- `npm audit` / `npm outdated` were referenced; no lockfile is present in the repo so results are based on declared versions and upstream advisories.

---
*Generated automatically by Oz Weekly Audit Agent*
