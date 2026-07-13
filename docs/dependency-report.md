## Dependency Watch (2026-07-13)

---

### `package.json` (root)

**Audit summary:** 0 vulnerabilities across 10 production dependencies (531 total including dev).

---

#### CRITICAL / HIGH Security Advisories

None.

---

#### Major Version Bumps

None.

---

#### Minor / Patch Bumps (low priority — batch in monthly sweep)

| Package | Installed range | Wanted (in-range latest) | Latest on registry | Kind |
|---|---|---|---|---|
| `@sentry/browser` | `^10.53.1` | `10.65.0` | `10.65.0` | minor (10.53 → 10.65) |
| `react` | `^19.2.4` | `19.2.7` | `19.2.7` | patch (19.2.4 → 19.2.7) |
| `react-dom` | `^19.2.4` | `19.2.7` | `19.2.7` | patch (19.2.4 → 19.2.7) |

All three updates satisfy the existing semver ranges in `package.json`; a plain `npm install` after bumping the lock file is sufficient. No breaking-change risk.

Dev dependencies: all current — none reported by `npm outdated`.

---

No actionable findings.
