import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { hasProjectCoordinates } from '../hasProjectCoordinates'

describe('hasProjectCoordinates', () => {
  it('accepts finite latitude and longitude', () => {
    assert.equal(hasProjectCoordinates(9.62, 123.48), true)
  })

  it('rejects missing or non-finite values', () => {
    assert.equal(hasProjectCoordinates(null, 123.48), false)
    assert.equal(hasProjectCoordinates(9.62, undefined), false)
    assert.equal(hasProjectCoordinates(Number.NaN, 123.48), false)
  })
})
