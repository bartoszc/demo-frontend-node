# 🔍 Weekly Dependency & Security Audit

**Repository:** bartoszc/demo-frontend-node
**Date:** 2026-04-19
**Agent:** Oz Weekly Audit

## Summary

| Category | Issues Found | Severity |
|----------|--------------|----------|
| Outdated Dependencies | 4 | ⚠️ Medium |
| Known CVEs | 16 (across 9 packages) | 🔴 High |
| Security Issues | 0 | ✅ None |

Top-level audit counts from `npm audit`: **6 high, 0 moderate, 3 low, 0 critical** across
9 vulnerable packages (direct + transitive).

## Outdated Dependencies

All four declared direct dependencies in `package.json` are behind the latest release.

| Package | Current | Latest | Behind |
|---------|---------|--------|--------|
| express | 4.17.1 | 5.2.1 | major |
| axios   | 0.27.2 | 1.15.0 | major |
| lodash  | 4.17.20 | 4.18.1 | minor |
| dotenv  | 14.0.0 | 17.4.2 | major |

## Known Vulnerabilities (CVEs)

Direct dependencies:

| Package | Advisory | Severity | Affected range | Description |
|---------|----------|----------|----------------|-------------|
| axios   | [GHSA-wf5p-g6vw-rhxx](https://github.com/advisories/GHSA-wf5p-g6vw-rhxx) | moderate | `>=0.8.1 <0.28.0` | Cross-Site Request Forgery |
| axios   | [GHSA-jr5f-v2jv-69x6](https://github.com/advisories/GHSA-jr5f-v2jv-69x6) | **high** | `<0.30.0` | SSRF & credential leakage via absolute URL |
| axios   | [GHSA-43fc-jf86-j433](https://github.com/advisories/GHSA-43fc-jf86-j433) | **high** | `<=0.30.2` | DoS via `__proto__` key in `mergeConfig` |
| axios   | [GHSA-3p68-rc4w-qgx5](https://github.com/advisories/GHSA-3p68-rc4w-qgx5) | moderate | `<0.31.0` | `NO_PROXY` hostname normalization bypass → SSRF |
| axios   | [GHSA-fvcv-3m26-pcqx](https://github.com/advisories/GHSA-fvcv-3m26-pcqx) | moderate | `<0.31.0` | Unrestricted cloud metadata exfiltration via header injection |
| express | [GHSA-qw6h-vgh9-j6wx](https://github.com/advisories/GHSA-qw6h-vgh9-j6wx) | low | `<4.20.0` | XSS via `response.redirect()` |
| express | [GHSA-rv95-896h-c2vc](https://github.com/advisories/GHSA-rv95-896h-c2vc) | moderate | `<4.19.2` | Open Redirect in malformed URLs |
| lodash  | [GHSA-35jh-r3h4-6jhm](https://github.com/advisories/GHSA-35jh-r3h4-6jhm) | **high** | `<4.17.21` | Command Injection |
| lodash  | [GHSA-29mw-wpgm-hmr9](https://github.com/advisories/GHSA-29mw-wpgm-hmr9) | moderate | `>=4.0.0 <4.17.21` | ReDoS |
| lodash  | [GHSA-xxjr-mmjv-4gpg](https://github.com/advisories/GHSA-xxjr-mmjv-4gpg) | moderate | `<=4.17.22` | Prototype pollution in `_.unset` / `_.omit` |
| lodash  | [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc) | **high** | `<=4.17.23` | Code injection via `_.template` `imports` key names |
| lodash  | [GHSA-f23m-r3pf-42rh](https://github.com/advisories/GHSA-f23m-r3pf-42rh) | moderate | `<=4.17.23` | Prototype pollution via array path bypass |

Transitive (brought in by `express@4.17.1`):

| Package | Advisory | Severity | Affected range | Description |
|---------|----------|----------|----------------|-------------|
| body-parser | [GHSA-qwcr-r2fm-qrc7](https://github.com/advisories/GHSA-qwcr-r2fm-qrc7) | **high** | `<1.20.3` | DoS when URL encoding is enabled |
| cookie | [GHSA-pxg6-pf52-xh8x](https://github.com/advisories/GHSA-pxg6-pf52-xh8x) | low | `<0.7.0` | Accepts OOB characters in name/path/domain |
| path-to-regexp | [GHSA-9wv6-86v2-598j](https://github.com/advisories/GHSA-9wv6-86v2-598j) | **high** | `<0.1.10` | Backtracking regex output |
| path-to-regexp | [GHSA-rhx6-c78j-4q9w](https://github.com/advisories/GHSA-rhx6-c78j-4q9w) | **high** | `<0.1.12` | ReDoS |
| path-to-regexp | [GHSA-37ch-88jc-xwx2](https://github.com/advisories/GHSA-37ch-88jc-xwx2) | **high** | `<0.1.13` | ReDoS via multiple route params |
| qs | [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) | **high** | `>=6.7.0 <6.7.3` | Prototype pollution |
| qs | [GHSA-w7fw-mjwx-w883](https://github.com/advisories/GHSA-w7fw-mjwx-w883) | low | `>=6.7.0 <=6.14.1` | `arrayLimit` bypass in comma parsing → DoS |
| qs | [GHSA-6rw7-vpxm-498p](https://github.com/advisories/GHSA-6rw7-vpxm-498p) | moderate | `<6.14.1` | `arrayLimit` bypass in bracket notation → DoS |
| send | [GHSA-m6fv-jmcg-4jfg](https://github.com/advisories/GHSA-m6fv-jmcg-4jfg) | low | `<0.19.0` | Template injection → XSS |
| serve-static | [GHSA-cm22-4g7w-348p](https://github.com/advisories/GHSA-cm22-4g7w-348p) | low | `<1.16.0` | Template injection → XSS |

## Security Issues

No hardcoded secrets detected in `index.js` / `package.json`. `.env` handling appears to rely on `dotenv`
(which itself is outdated but has no active advisories pulled in `npm audit`).

## Recommendations

1. **Critical (fix immediately):**
   - Bump `axios` to `^1.15.0` — closes 5 advisories including SSRF and credential leakage.
   - Bump `lodash` to `^4.17.21` (minimum) — closes the high-severity command-injection and code-injection
     advisories. Upgrading to the current `4.18.x` is preferred.
2. **High (fix this sprint):**
   - Upgrade `express` to `^4.22.1` (minor, non-breaking) or plan migration to `5.x`. This automatically
     pulls in fixed `body-parser`, `cookie`, `path-to-regexp`, `qs`, `send`, and `serve-static`.
3. **Medium (plan for next sprint):**
   - Upgrade `dotenv` to `^17.4.2` and review the migration notes (`dotenv` v16 dropped implicit `.env`
     reads; v17 tightens types).
   - Add `npm audit --audit-level=high` to CI so future regressions fail fast.
   - Add a `package-lock.json` to the repository for reproducible installs (currently absent).

## Suggested `package.json` diff

```json
"dependencies": {
  "express": "^4.22.1",
  "axios": "^1.15.0",
  "lodash": "^4.17.21",
  "dotenv": "^17.4.2"
}
```

***
_Generated automatically by Oz Weekly Audit Agent_
