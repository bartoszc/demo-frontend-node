# 🔍 Weekly Dependency & Security Audit

**Repository:** demo-frontend-node
**Date:** 2026-04-19
**Agent:** Oz Weekly Audit

## Summary

| Category | Issues Found | Severity |
|----------|-------------|----------|
| Outdated Dependencies | 4 | ⚠️ Medium |
| Known CVEs | 3 | 🔴 High |
| Security Issues | 0 | ✅ None |

## Outdated Dependencies

Pinned versions in `package.json` compared against the latest releases on npm.

| Package | Current | Latest | Behind |
|---------|---------|--------|--------|
| express | 4.17.1 | 4.21.x / 5.x | minor (and one major available) |
| axios | 0.27.2 | 1.7.x | major |
| lodash | 4.17.20 | 4.17.21 | patch |
| dotenv | 14.0.0 | 16.4.x | major (2 versions) |

## Known Vulnerabilities (CVEs)

| Package | CVE ID | Severity | Description |
|---------|--------|----------|-------------|
| express 4.17.1 | CVE-2024-29041 | 🔴 High | Open redirect via malformed URLs in `res.location` / `res.redirect` (fixed in 4.19.2). |
| axios 0.27.2 | CVE-2023-45857 | 🔴 High | Cross-Site Request Forgery: cookies/credentials leaked on cross-origin requests (fixed in 1.6.0). |
| lodash 4.17.20 | CVE-2021-23337 | ⚠️ High | Command injection via `template`/`templateSettings` (fixed in 4.17.21). |

## Security Issues

No hardcoded secrets or obvious insecure patterns detected in `index.js`.

## Recommendations

1. **Critical** (fix immediately):
   - Upgrade `axios` to `^1.7.0` to patch CVE-2023-45857.
   - Upgrade `express` to `^4.21.0` to patch CVE-2024-29041.
2. **High** (fix this sprint):
   - Bump `lodash` to `4.17.21` (single patch release, drop-in).
3. **Medium** (plan for next sprint):
   - Migrate `dotenv` 14 → 16 (review breaking changes in loader).
   - Add a `package-lock.json` to lock transitive versions, and use caret ranges (`^`) instead of exact pins where appropriate.
   - Consider adding `npm audit` to CI.

***
*Generated automatically by Oz Weekly Audit Agent*
