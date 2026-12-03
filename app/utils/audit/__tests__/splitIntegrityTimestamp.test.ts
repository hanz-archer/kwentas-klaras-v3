import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { splitIntegrityTimestamp } from '../splitIntegrityTimestamp'

describe('splitIntegrityTimestamp', () => {
  it('splits a timestamp into a date for the number and a time for the small line', () => {
    const parts = splitIntegrityTimestamp('2026-11-24T00:00:00.000Z')
    assert.ok(parts)
    assert.match(parts.date, /2026/)
    assert.match(parts.date, /Nov/)
    assert.ok(parts.time.length > 0)
  })

  it('returns null for missing or invalid values', () => {
    assert.equal(splitIntegrityTimestamp(null), null)
    assert.equal(splitIntegrityTimestamp(undefined), null)
    assert.equal(splitIntegrityTimestamp('not-a-date'), null)
  })
})
