import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { markAuthReady, resetAuthReadyForTests, waitForAuthReady } from '../useAuthReady'

describe('useAuthReady', () => {
  it('resolves waiters after markAuthReady', async () => {
    resetAuthReadyForTests()

    let resolved = false
    const waiting = waitForAuthReady().then(() => {
      resolved = true
    })

    assert.equal(resolved, false)
    markAuthReady()
    await waiting
    assert.equal(resolved, true)

    await waitForAuthReady()
  })
})
