import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  PROJECT_LIFECYCLE_STATUS,
  deriveProjectStatus,
} from '../deriveProjectStatus'

describe('deriveProjectStatus', () => {
  it('returns Unknown when dates are missing', () => {
    assert.equal(deriveProjectStatus(null, null), PROJECT_LIFECYCLE_STATUS.UNKNOWN)
  })

  it('returns Current when today is within the range', () => {
    const now = new Date('2026-06-15T12:00:00.000Z')
    assert.equal(
      deriveProjectStatus('2026-01-01', '2026-12-31', now),
      PROJECT_LIFECYCLE_STATUS.CURRENT
    )
  })

  it('returns Continuing when the project has not started yet', () => {
    const now = new Date('2026-01-01T12:00:00.000Z')
    assert.equal(
      deriveProjectStatus('2026-06-01', '2026-12-31', now),
      PROJECT_LIFECYCLE_STATUS.CONTINUING
    )
  })

  it('returns Completed when the end date is in the past', () => {
    const now = new Date('2026-06-15T12:00:00.000Z')
    assert.equal(
      deriveProjectStatus('2025-01-01', '2025-12-31', now),
      PROJECT_LIFECYCLE_STATUS.COMPLETED
    )
  })
})
