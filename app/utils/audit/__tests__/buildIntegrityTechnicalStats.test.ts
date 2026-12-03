import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { INTEGRITY_TIMELINE_TONE } from '../../../constants/audit/integrityTimeline'
import { INTEGRITY_TECHNICAL_NOT_PROTECTED } from '../../../constants/audit/integrityTechnicalDetailsCopy'
import { buildIntegrityTechnicalStats } from '../buildIntegrityTechnicalStats'

const base = {
  sealedAt: '2026-11-24T00:00:00.000Z',
  sealedCount: 5,
  activityCount: 5,
  historyBatchCount: 3,
  historyVerifiedCount: 2,
}

describe('buildIntegrityTechnicalStats', () => {
  it('shows the protected date with its time and a full-coverage bar', () => {
    const stats = buildIntegrityTechnicalStats(base)
    assert.equal(stats.length, 3)
    assert.match(stats[0]?.value || '', /2026/)
    assert.match(stats[0]?.detail || '', /Latest saved version/)
    assert.equal(stats[0]?.tone, INTEGRITY_TIMELINE_TONE.SUCCESS)
    assert.equal(stats[1]?.value, '5 of 5 updates')
    assert.equal(stats[1]?.ratio, 100)
    assert.equal(stats[1]?.tone, INTEGRITY_TIMELINE_TONE.SUCCESS)
  })

  it('marks partial history as warning with the unmatched count', () => {
    const stats = buildIntegrityTechnicalStats(base)
    assert.equal(stats[2]?.value, '2 of 3 saved versions still match')
    assert.equal(stats[2]?.ratio, 67)
    assert.equal(stats[2]?.detail, '1 version did not match')
    assert.equal(stats[2]?.tone, INTEGRITY_TIMELINE_TONE.WARNING)
  })

  it('shows not protected yet with two tiles when there is no history', () => {
    const stats = buildIntegrityTechnicalStats({
      sealedAt: null,
      sealedCount: 0,
      activityCount: 2,
    })
    assert.equal(stats.length, 2)
    assert.equal(stats[0]?.value, INTEGRITY_TECHNICAL_NOT_PROTECTED)
    assert.equal(stats[0]?.tone, INTEGRITY_TIMELINE_TONE.NEUTRAL)
    assert.equal(stats[1]?.ratio, 0)
  })
})
