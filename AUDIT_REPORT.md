# 🔍 Weekly Dependency & Security Audit

**Repository:** demo-frontend-node
**Date:** 2026-04-21
**Agent:** Oz Weekly Audit

## Summary

| Category | Issues Found | Severity |
|----------|--------------|----------|
| Outdated Dependencies | 4 | ⚠️ Medium |
| Known CVEs / Advisories (npm audit) | 9 (6 high, 3 low) | 🔴 High |
| Security Issues (hardcoded secrets) | 0 | ✅ None |

## Outdated Dependencies

| Package | Current | Latest | Behind |
|---------|---------|--------|--------|
| express | 4.17.1 | 5.2.1 | major |
| axios | 0.27.2 | 1.15.1 | major |
| lodash | 4.17.20 | 4.18.1 | minor |
| dotenv | 14.0.0 | 17.4.2 | major |

## Known Vulnerabilities (npm audit)

Totals: **6 high, 3 low, 0 critical** across 9 advisories (direct + transitive).

| Package | Direct? | Severity | Advisory | Fix |
|---------|---------|----------|----------|-----|
| axios (<=0.30.3) | yes | high | [GHSA-jr5f-v2jv-69x6](https://github.com/advisories/GHSA-jr5f-v2jv-69x6) SSRF/credential leakage via absolute URL | upgrade to `axios@1.15.1` |
| axios | yes | high | [GHSA-43fc-jf86-j433](https://github.com/advisories/GHSA-43fc-jf86-j433) DoS via `__proto__` in `mergeConfig` | upgrade to `axios@1.15.1` |
| axios | yes | moderate | [GHSA-wf5p-g6vw-rhxx](https://github.com/advisories/GHSA-wf5p-g6vw-rhxx) CSRF | upgrade to `axios@1.15.1` |
| axios | yes | moderate | [GHSA-3p68-rc4w-qgx5](https://github.com/advisories/GHSA-3p68-rc4w-qgx5) NO_PROXY normalization bypass → SSRF | upgrade to `axios@1.15.1` |
| axios | yes | moderate | [GHSA-fvcv-3m26-pcqx](https://github.com/advisories/GHSA-fvcv-3m26-pcqx) cloud-metadata exfiltration via header injection | upgrade to `axios@1.15.1` |
| express (<=4.21.0) | yes | moderate | [GHSA-rv95-896h-c2vc](https://github.com/advisories/GHSA-rv95-896h-c2vc) open redirect via malformed URLs | upgrade to `express@4.22.1` (or `5.x`) |
| express | yes | low | [GHSA-qw6h-vgh9-j6wx](https://github.com/advisories/GHSA-qw6h-vgh9-j6wx) XSS via `response.redirect()` | upgrade to `express@4.22.1` |
| lodash (<=4.17.23) | yes | high | [GHSA-35jh-r3h4-6jhm](https://github.com/advisories/GHSA-35jh-r3h4-6jhm) Command Injection | upgrade to `lodash@4.18.1` |
| lodash | yes | high | [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc) Code injection via `_.template` | upgrade to `lodash@4.18.1` |
| lodash | yes | moderate | [GHSA-29mw-wpgm-hmr9](https://github.com/advisories/GHSA-29mw-wpgm-hmr9) ReDoS | upgrade to `lodash@4.18.1` |
| lodash | yes | moderate | [GHSA-xxjr-mmjv-4gpg](https://github.com/advisories/GHSA-xxjr-mmjv-4gpg) / [GHSA-f23m-r3pf-42rh](https://github.com/advisories/GHSA-f23m-r3pf-42rh) Prototype pollution | upgrade to `lodash@4.18.1` |
| body-parser (<=1.20.2) | transitive (via express) | high | [GHSA-qwcr-r2fm-qrc7](https://github.com/advisories/GHSA-qwcr-r2fm-qrc7) DoS via urlencoded | bumping express fixes |
| path-to-regexp (<=0.1.12) | transitive | high | [GHSA-9wv6-86v2-598j](https://github.com/advisories/GHSA-9wv6-86v2-598j), [GHSA-rhx6-c78j-4q9w](https://github.com/advisories/GHSA-rhx6-c78j-4q9w), [GHSA-37ch-88jc-xwx2](https://github.com/advisories/GHSA-37ch-88jc-xwx2) ReDoS | bumping express fixes |
| qs (<=6.14.1) | transitive | high | [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp) prototype pollution (+ 2 more DoS) | bumping express fixes |
| cookie (<0.7.0) | transitive | low | [GHSA-pxg6-pf52-xh8x](https://github.com/advisories/GHSA-pxg6-pf52-xh8x) OOB chars | bumping express fixes |
| send (<0.19.0) | transitive | low | [GHSA-m6fv-jmcg-4jfg](https://github.com/advisories/GHSA-m6fv-jmcg-4jfg) template-injection XSS | bumping express fixes |
| serve-static (<1.16.0) | transitive | low | [GHSA-cm22-4g7w-348p](https://github.com/advisories/GHSA-cm22-4g7w-348p) template-injection XSS | bumping express fixes |

## Security Issues

| File | Line | Issue | Recommendation |
|------|------|-------|----------------|
| _none_ | — | No hardcoded secrets/tokens detected in tracked source | — |

Note: `package-lock.json` is not committed, which makes deterministic installs and future auditability harder. Consider committing a lockfile so `npm audit` in CI reflects the actual dependency tree.

## Recommendations

1. **Critical / High (fix immediately)**
   - Upgrade `axios` to `^1.15.1` (fixes 5 advisories, incl. high-severity SSRF and DoS).
   - Upgrade `lodash` to `^4.18.1` (fixes command-injection and code-injection).
   - Upgrade `express` to `^4.22.1` (fixes body-parser, path-to-regexp, qs high-severity advisories). Evaluate `express@5.x` as a follow-up.
2. **Medium (this sprint)**
   - Upgrade `dotenv` to `^17.4.2` (major bump; review breaking changes).
   - Commit `package-lock.json` for reproducible builds and CI auditing.
3. **Low (plan for next sprint)**
   - Add `npm audit` / Dependabot / Renovate to CI to catch future advisories automatically.
   - Replace `lodash` with native ES utilities where feasible.

***
*Generated automatically by Oz Weekly Audit Agent*
