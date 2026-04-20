# 🔍 Weekly Dependency & Security Audit

**Repository:** demo-frontend-node
**Date:** 2026-04-20
**Agent:** Oz Weekly Audit

## Summary

| Category | Issues Found | Severity |
|----------|--------------|----------|
| Outdated Dependencies | 4 | ⚠️ Medium |
| Known CVEs (advisories) | 9 | 🔴 High |
| Security Issues | 0 | ✅ None |

Tooling used: `npm outdated`, `npm audit` (direct + transitive).

## Outdated Dependencies

| Package | Current | Latest | Behind |
|---------|---------|--------|--------|
| express | 4.17.1  | 5.2.1  | major  |
| axios   | 0.27.2  | 1.15.1 | major  |
| lodash  | 4.17.20 | 4.18.1 | minor  |
| dotenv  | 14.0.0  | 17.4.2 | major  |

## Known Vulnerabilities (CVEs / GHSA)

### Direct dependencies

| Package | Advisory | Severity | CVSS | Vulnerable range | Description |
|---------|----------|----------|------|------------------|-------------|
| axios   | [GHSA-wf5p-g6vw-rhxx](https://github.com/advisories/GHSA-wf5p-g6vw-rhxx) | moderate | 6.5 | >=0.8.1 <0.28.0 | Cross-Site Request Forgery |
| axios   | [GHSA-jr5f-v2jv-69x6](https://github.com/advisories/GHSA-jr5f-v2jv-69x6) | high | - | <0.30.0 | SSRF & credential leakage via absolute URL |
| axios   | [GHSA-43fc-jf86-j433](https://github.com/advisories/GHSA-43fc-jf86-j433) | high | 7.5 | <=0.30.2 | DoS via `__proto__` in mergeConfig |
| axios   | [GHSA-3p68-rc4w-qgx5](https://github.com/advisories/GHSA-3p68-rc4w-qgx5) | moderate | 4.8 | <0.31.0 | NO_PROXY hostname normalization bypass → SSRF |
| axios   | [GHSA-fvcv-3m26-pcqx](https://github.com/advisories/GHSA-fvcv-3m26-pcqx) | moderate | 4.8 | <0.31.0 | Cloud metadata exfiltration via header injection |
| express | [GHSA-qw6h-vgh9-j6wx](https://github.com/advisories/GHSA-qw6h-vgh9-j6wx) | high | 5.0 | <4.20.0 | XSS via `response.redirect()` |
| express | [GHSA-rv95-896h-c2vc](https://github.com/advisories/GHSA-rv95-896h-c2vc) | high | 6.1 | <4.19.2 | Open Redirect in malformed URLs |
| lodash  | [GHSA-35jh-r3h4-6jhm](https://github.com/advisories/GHSA-35jh-r3h4-6jhm) | high | 7.2 | <4.17.21 | Command Injection |
| lodash  | [GHSA-29mw-wpgm-hmr9](https://github.com/advisories/GHSA-29mw-wpgm-hmr9) | moderate | 5.3 | >=4.0.0 <4.17.21 | ReDoS |
| lodash  | [GHSA-xxjr-mmjv-4gpg](https://github.com/advisories/GHSA-xxjr-mmjv-4gpg) | moderate | 6.5 | <=4.17.22 | Prototype Pollution in `_.unset`/`_.omit` |
| lodash  | [GHSA-r5fr-rjxr-66jc](https://github.com/advisories/GHSA-r5fr-rjxr-66jc) | high | 8.1 | <=4.17.23 | Code Injection via `_.template` |
| lodash  | [GHSA-f23m-r3pf-42rh](https://github.com/advisories/GHSA-f23m-r3pf-42rh) | moderate | 6.5 | <=4.17.23 | Prototype Pollution via array path bypass |

### Transitive dependencies (via express)

| Package | Advisory | Severity | CVSS | Description |
|---------|----------|----------|------|-------------|
| body-parser    | [GHSA-qwcr-r2fm-qrc7](https://github.com/advisories/GHSA-qwcr-r2fm-qrc7) | high | 7.5 | DoS when URL encoding enabled |
| cookie         | [GHSA-pxg6-pf52-xh8x](https://github.com/advisories/GHSA-pxg6-pf52-xh8x) | low  | -   | OOB chars in name/path/domain |
| path-to-regexp | [GHSA-9wv6-86v2-598j](https://github.com/advisories/GHSA-9wv6-86v2-598j), [GHSA-rhx6-c78j-4q9w](https://github.com/advisories/GHSA-rhx6-c78j-4q9w), [GHSA-37ch-88jc-xwx2](https://github.com/advisories/GHSA-37ch-88jc-xwx2) | high | 7.5 | ReDoS / backtracking regex |
| qs             | [GHSA-hrpp-h998-j3pp](https://github.com/advisories/GHSA-hrpp-h998-j3pp), [GHSA-w7fw-mjwx-w883](https://github.com/advisories/GHSA-w7fw-mjwx-w883), [GHSA-6rw7-vpxm-498p](https://github.com/advisories/GHSA-6rw7-vpxm-498p) | high | 7.5 | Prototype pollution / DoS |
| send           | [GHSA-m6fv-jmcg-4jfg](https://github.com/advisories/GHSA-m6fv-jmcg-4jfg) | low  | 5.0 | Template injection → XSS |
| serve-static   | [GHSA-cm22-4g7w-348p](https://github.com/advisories/GHSA-cm22-4g7w-348p) | low  | 5.0 | Template injection → XSS |

`npm audit` summary: **9 vulnerabilities (3 low, 6 high)**.

## Security Issues

No hardcoded secrets or risky patterns detected in `index.js`.

## Recommendations

1. **Critical (fix immediately):**
   - Upgrade `axios` to `^1.15.1` (resolves 5 advisories including SSRF/CSRF/DoS).
   - Upgrade `lodash` to `^4.17.21` (preferably latest `4.18.1`) — command injection fix.
   - Upgrade `express` to `^4.22.1` (patches XSS + open redirect, pulls fixed `body-parser`, `cookie`, `path-to-regexp`, `qs`, `send`, `serve-static`).
2. **High (this sprint):**
   - Consider migrating to Express 5.x (breaking changes but fully supported).
3. **Medium (next sprint):**
   - Upgrade `dotenv` to `^17.4.2`.
   - Add `package-lock.json` to version control to lock transitive versions.
   - Add `npm audit` to CI pipeline.

### Suggested one-shot fix

```bash
npm install express@^4.22.1 axios@^1.15.1 lodash@^4.17.21 dotenv@^17.4.2
```

***
*Generated automatically by Oz Weekly Audit Agent*
