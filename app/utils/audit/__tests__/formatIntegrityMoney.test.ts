import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { formatIntegrityMoney } from '../formatIntegrityMoney'

describe('formatIntegrityMoney', () => {
  it('prefixes the peso sign and groups thousands with two decimals', () => {
    assert.equal(formatIntegrityMoney(1250), '₱1,250.00')
    assert.equal(formatIntegrityMoney(0), '₱0.00')
  })
})
