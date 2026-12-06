# Public Record check UI

The integrity card on the `/` carousel page (and the admin project **Integrity** tab) is called **Record check**. It uses plain language for constituents and mirrors the Morty Quick Pricer card style (white `rounded-2xl` card, numbered pill tabs, `rounded-full` actions).

## Plain-language wording

API enum values (`none`, `pending`, `sealed`, `verified`, `failed`) are unchanged. Only visible text changed:

| Old (technical) | Now |
| --- | --- |
| Sealed / seal | Protected |
| Verified | Nothing has been changed |
| Records altered | Records were changed |
| Merkle root / lock code | Protection code |
| Batch | Saved version |
| Appropriation | Original budget |
| Obligation | Money committed |
| Disbursement | Money paid out |

All copy lives in `app/constants/audit/` (`integrityStatus`, `integrityCopy`, `integrityVerifyDetail`, `integrityPanelCopy`, `followTheMoneyCopy`, …) and is shared by server and UI.

## Layout

| State | UI |
| --- | --- |
| First load (no data yet) | `ProjectIntegrityPanelLoading` — compact bar with a spinner and "Checking records…" (no skeleton) |
| Collapsed (carousel) | `ProjectIntegrityPanelCollapsed` — summary bar + **View details** |
| Expanded | Header, numbered tabs, tab body, footer (**Check again**, **Hide details**) |

Tabs (shown only when they have content): Overview, Timeline, Follow the money, History, How it works.

Timeline, Follow the money, and History share one rail (`ProjectIntegrityRailItem`: tone node + tinted connector) and one detail card style (grey; rose for failures — no left accent border).

- **Timeline** — one rail event per step.
- **Follow the money** — event per money record: icon per kind, amount, grey detail card, `Recorded → Protected` status row, timestamp, proof download.
- **History** — event per saved version: date (+ **Latest**), grey detail card, `Saved → Matches / Changed / Not checked` status row, records covered, proof download.
- Follow the money and History show the first 4 events, then **Show N more events** / **Show fewer events** (`useCollapsibleList`, `ProjectIntegrityShowMoreToggle`).
- **Check result + auditor codes** — the check result is a status card (rose when a saved version did not match, green when all match) with the seal/warning icon; “Codes for auditors” has a code icon + subtitle header and keeps the copy buttons.
- **How it works KPIs** — the same tiles for **Protected on**, **What is protected** (coverage count + bar) and **Earlier versions checked** (matching versions + bar), built by `buildIntegrityTechnicalStats`.
- **Money totals** — the same KPI tiles: **Total budget** (icon, amount, “Original + additional budgets”), **Committed** and **Paid out** (amount, share-of-budget line such as “60% of the total budget”, progress bar; “Nothing paid out yet” when empty).
- **Overview KPIs** — three tiles in a row (`ProjectIntegrityStatTile`): **Protected on** shows the date big with the time + “Latest saved version” underneath; **Updates protected** and **Saved versions that match** show the count big with a plain-language line (“All updates on file are protected”, “1 version did not match”) and a progress bar. Tile colour follows the status: emerald when complete, amber when partial, rose when nothing matches.
- **What changed** (Overview, when records changed) — one card per change: record label above the field name, then a **Before → Now** comparison (neutral “Before” tile with struck-through value → rose “Now” tile, arrow pill between). Labels such as `Additional budget · Amount` are split by `splitAlterationLabel`. Money fields (`Amount`, budget / appropriation, `*.amount` paths) render as **₱X,XXX.XX** via `formatIntegrityAlterationValue`.

## Speed

Server (`AuditIntegrityService.getProjectIntegrity`):

1. Activities, project, budgets, obligations, and disbursements load in one `Promise.all` (financial rows are fetched once, not twice).
2. Saved versions are verified in parallel (`verifyProjectBatches`).
3. Only the **latest** saved version asks the OpenTimestamps calendar (`confirmOtsOnCalendar`): 3 s timeout, 10 min in-memory cache. Older versions only check that the stamp file matches the protection code. A timeout means "confirmation pending", never "changed".

Client (`usePublicProjectIntegrity`):

- Last result per project is cached for 5 minutes (`integrityClientCache`); revisiting a project shows it instantly and refreshes in the background.
- A project never shows another project's result while loading.

Tuning constants: `app/constants/audit/integrityVerifySpeed.ts`.

## Tests

| Area | File |
| --- | --- |
| Panel state / tabs | `app/utils/audit/__tests__/resolveIntegrityPanelState.test.ts`, `buildIntegrityTabItems.test.ts` |
| Overview KPIs + money totals | `app/utils/audit/__tests__/buildIntegrityOverviewStats.test.ts`, `splitIntegrityTimestamp.test.ts`, `buildIntegrityMoneyTotals.test.ts`, `formatIntegrityMoney.test.ts` |
| List collapse / change labels | `app/utils/audit/__tests__/selectVisibleItems.test.ts`, `splitAlterationLabel.test.ts`, `formatIntegrityAlterationValue.test.ts` |
| Seal badge / pack kind | `app/utils/audit/__tests__/resolveSealVerifyBadge.test.ts`, `resolveLeafPackKind.test.ts` |
| TTL cache | `app/utils/audit/__tests__/createTtlCache.test.ts` |
| Copy / tabs constants | `app/constants/audit/__tests__/integrityPanelCopy.test.ts`, `integrityPanelTabs.test.ts`, `followTheMoneyCopy.test.ts`, `integrityListCopy.test.ts`, `integrityAlterationMoneyFields.test.ts` |

Run: `npm run test:unit`
