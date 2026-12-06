import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { formatProjectDuration } from '../formatProjectDuration'

describe('formatProjectDuration', () => {
  it('formats a multi-month span', () => {
    const label = formatProjectDuration('2026-01-01', '2026-04-01')
    assert.match(label, /month/)
  })

  it('returns N/A for missing dates', () => {
    assert.equal(formatProjectDuration(null, null), 'N/A')
  })
})
