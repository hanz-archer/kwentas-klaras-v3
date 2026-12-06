import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { formatPublicProjectDate } from '../formatPublicProjectDate'

describe('formatPublicProjectDate', () => {
  it('formats a valid date', () => {
    const label = formatPublicProjectDate('2026-03-15T00:00:00.000Z')
    assert.match(label, /2026/)
    assert.notEqual(label, '—')
  })

  it('returns em dash for empty values', () => {
    assert.equal(formatPublicProjectDate(null), '—')
    assert.equal(formatPublicProjectDate('not-a-date'), '—')
  })
})
