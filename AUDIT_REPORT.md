# 🔍 Weekly Dependency & Security Audit

**Repository:** demo-frontend-node
**Date:** 2026-04-19
**Agent:** Oz Weekly Audit

## Summary

| Category | Issues Found | Severity |
|----------|--------------|----------|
| Outdated Dependencies | 4 | ⚠️ Medium |
| Known CVEs | 9 | 🔴 High |
| Security Issues | 0 | ✅ None |

Tools used: `npm audit`, `npm outdated`.

## Outdated Dependencies

Direct dependencies from `package.json`:

| Package | Current | Latest | Behind |
|---------|---------|--------|--------|
| axios | 0.27.2 | 1.15.0 | **major** |
| express | 4.17.1 | 5.2.1 | **major** |
| lodash | 4.17.20 | 4.18.1 | minor |
| dotenv | 14.0.0 | 17.4.2 | **major** |

## Known Vulnerabilities (CVEs)

`npm audit` detected the following advisories (includes transitive dependencies pulled in by `express`):

| Package | Installed Range | Advisory | CVSS | Fix |
|---------|-----------------|----------|------|-----|
| axios | `0.8.1 – <0.28.0` | GHSA-wf5p-g6vw-rhxx – Cross-Site Request Forgery | 6.5 | 1.15.0 |
| axios | `<0.30.0` | GHSA-jr5f-v2jv-69x6 – SSRF & credential leakage via absolute URL | — | 1.15.0 |
| axios | `<=0.30.2` | GHSA-43fc-jf86-j433 – DoS via `__proto__` key in `mergeConfig` | 7.5 | 1.15.0 |
| axios | `<0.31.0` | GHSA-3p68-rc4w-qgx5 – NO_PROXY hostname bypass → SSRF | 4.8 | 1.15.0 |
| axios | `<0.31.0` | GHSA-fvcv-3m26-pcqx – Cloud metadata exfiltration via header injection | 4.8 | 1.15.0 |
| body-parser (transitive) | `<1.20.3` | GHSA-qwcr-r2fm-qrc7 – DoS when url-encoding enabled | 7.5 | express 4.22.1 |
| cookie (transitive) | `<0.7.0` | GHSA-pxg6-pf52-xh8x – Accepts OOB characters in name/path/domain | — | express 4.22.1 |
| express | `<4.20.0` | GHSA-qw6h-vgh9-j6wx – XSS via `response.redirect()` | 5.0 | 4.22.1 |
| express | `<4.20.0` | Open redirect via malformed URLs | — | 4.22.1 |

## Security Issues

No hardcoded secrets detected in `index.js` or `package.json`.
Repository lacks a committed lockfile (`package-lock.json`/`yarn.lock`), which hampers reproducible audits and dependency pinning.

## Recommendations

1. **Critical** (fix immediately):
   - Bump `axios` to `^1.15.0` — fixes 5 advisories including DoS (CVSS 7.5) and multiple SSRF paths.
   - Bump `express` to `^4.22.1` (or migrate to `5.x`) — fixes XSS redirect, open redirect, transitive `body-parser` DoS, and `cookie` OOB character acceptance.
2. **High** (fix this sprint):
   - Commit a `package-lock.json` so `npm audit` runs deterministically in CI.
   - Add `npm audit --audit-level=high` (or `better-npm-audit`) as a CI gate.
3. **Medium** (plan for next sprint):
   - Update `dotenv` to `^17.x` and `lodash` to `^4.18.x`.
   - Evaluate migration to `express@5` (breaking changes in routing/error handling).

***
*Generated automatically by Oz Weekly Audit Agent*
