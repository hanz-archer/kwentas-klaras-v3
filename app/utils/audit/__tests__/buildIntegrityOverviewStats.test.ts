import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  INTEGRITY_PANEL_STAT_DETAIL,
  INTEGRITY_PANEL_STAT_LABEL,
} from '../../../constants/audit/integrityPanelCopy'
import { INTEGRITY_OVERVIEW_STAT_ICON_PATH } from '../../../constants/audit/integrityOverviewStatIcons'
import { INTEGRITY_TIMELINE_TONE } from '../../../constants/audit/integrityTimeline'
import { PUBLIC_INTEGRITY_STATUS } from '../../../constants/audit/integrityStatus'
import { INTEGRITY_TECHNICAL_NOT_PROTECTED } from '../../../constants/audit/integrityTechnicalDetailsCopy'
import type { PublicProjectIntegrity } from '../../../types/audit/publicIntegrity'
import { buildIntegrityOverviewStats } from '../buildIntegrityOverviewStats'

const makeIntegrity = (overrides: Partial<PublicProjectIntegrity> = {}): PublicProjectIntegrity => ({
  projectId: 'p1',
  status: PUBLIC_INTEGRITY_STATUS.SEALED,
  label: 'Records protected',
  activityCount: 3,
  sealedCount: 2,
  sealedAt: null,
  merkleRoot: null,
  otsProof: null,
  batchId: null,
  batchStatus: null,
  verified: null,
  verifyDetail: null,
  timeline: [],
  helperText: '',
  ...overrides,
})

describe('buildIntegrityOverviewStats', () => {
  it('returns nothing before data loads', () => {
    assert.deepEqual(buildIntegrityOverviewStats(null), [])
  })

  it('shows not protected yet when there is no seal date', () => {
    const stats = buildIntegrityOverviewStats(makeIntegrity())
    assert.equal(stats[0]?.value, INTEGRITY_TECHNICAL_NOT_PROTECTED)
    assert.equal(stats[1]?.label, INTEGRITY_PANEL_STAT_LABEL.UPDATES)
    assert.equal(stats[1]?.value, '2 of 3')
    assert.equal(stats.length, 2)
  })

  it('adds the saved-versions tile only when there is history', () => {
    const stats = buildIntegrityOverviewStats(
      makeIntegrity({ historyBatchCount: 4, historyVerifiedCount: 3 })
    )
    assert.equal(stats.length, 3)
    assert.equal(stats[2]?.label, INTEGRITY_PANEL_STAT_LABEL.VERSIONS)
    assert.equal(stats[2]?.value, '3 of 4')
  })
  it('splits the protected date from its time and marks it protected', () => {
    const stats = buildIntegrityOverviewStats(
      makeIntegrity({ sealedAt: '2026-11-24T00:00:00.000Z' })
    )
    assert.match(stats[0]?.value || '', /2026/)
    assert.ok(
      (stats[0]?.detail || '').includes(INTEGRITY_PANEL_STAT_DETAIL.LATEST_VERSION)
    )
    assert.equal(stats[0]?.tone, INTEGRITY_TIMELINE_TONE.SUCCESS)
    assert.equal(stats[0]?.iconPath, INTEGRITY_OVERVIEW_STAT_ICON_PATH.protectedOn)
  })

  it('reports partial coverage with a progress ratio and warning tone', () => {
    const stats = buildIntegrityOverviewStats(makeIntegrity())
    assert.equal(stats[1]?.tone, INTEGRITY_TIMELINE_TONE.WARNING)
    assert.equal(stats[1]?.ratio, 67)
    assert.match(stats[1]?.detail || '', /still waiting/)
  })

  it('marks unmatched saved versions as warning, or danger when none match', () => {
    const partial = buildIntegrityOverviewStats(
      makeIntegrity({ historyBatchCount: 4, historyVerifiedCount: 3 })
    )
    assert.equal(partial[2]?.tone, INTEGRITY_TIMELINE_TONE.WARNING)
    assert.equal(partial[2]?.ratio, 75)
    assert.equal(partial[2]?.detail, '1 version did not match')

    const none = buildIntegrityOverviewStats(
      makeIntegrity({ historyBatchCount: 2, historyVerifiedCount: 0 })
    )
    assert.equal(none[2]?.tone, INTEGRITY_TIMELINE_TONE.DANGER)
    assert.equal(none[2]?.ratio, 0)
  })
})
