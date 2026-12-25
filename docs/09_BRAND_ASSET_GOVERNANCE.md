# 09 — NIRVOR Brand Asset Usage & Governance

**Document Status:** Approved Governance Standard (26 December 2026)  
**Authoritative Repo:** `https://github.com/nirvorbd/nirvor-brand-identity.git`

---

## 1. Two-Repository Separation of Concerns

| Responsibility | Owning Repository |
|---|---|
| Master logos, icons, graphics, brand guidelines, visual tokens (`tokens.json`), voice/tone/messaging docs | `nirvor-brand-identity` |
| Laravel modular monolith, Filament ERP, Vue 3 Customer/Technician PWAs, `packages/design-tokens` implementation, APIs, DB | `nirvor-platform` |

- Never store competing brand guidelines inside `nirvor-platform`.
- Never store application code, API contracts, or business-logic migrations inside `nirvor-brand-identity`.
- Synchronize approved assets and tokens from `nirvor-brand-identity` into `nirvor-platform` (`packages/design-tokens`, public assets) via explicit, verified tasks without using brittle Git submodules.

---

## 2. Asset Modification & Checksum Protection

- **`07_Reference/Asset_register.csv`:** Tracks all 102 core kit files with exact byte sizes and SHA-256 checksums. Keep these master files untouched unless a Founder-approved major brand release replaces them and updates the register.
- **Logo Integrity:** Never stretch, rotate, outline, drop-shadow, trace, or alter paths of `NIRVOR_17`–`25`. Never combine the horizontal artwork with unofficial text lockups.
- **SVG Safety:** Keep `01_Logos/SVG/` `.cls-1` / `.cls-2` files isolated (prefer `<img src="...">` or scoped style wrappers) so multiple logos on one page never inherit each other's fills.
- **Restricted Formats:** Black-only masters, standalone bare monograms (without rounded/square tile), and embroidery digitizations remain **on hold** pending separate Founder authorization and physical vendor proof.

---

## 3. Change Control & Approval Gate

1. Any change to core brand constants (`NIRVOR`, `আপনার বিশ্বস্ত Service Partner.`, `HOME & COMMERCIAL SERVICES`, `#235451`, `#EC5D3D`, `#FDFBEF`), logo geometry, or unverified service/warranty/pricing claims requires explicit Founder approval.
2. When accessibility, Bangla typography, or platform constraints require a token adaptation (e.g., retaining `--nv-orange-text: #C74022` for small text AA contrast), document the rationale in `docs/00_BRAND_SYSTEM_DECISIONS_AND_APPROVALS.md` and synchronize `nirvor-platform` cleanly.
