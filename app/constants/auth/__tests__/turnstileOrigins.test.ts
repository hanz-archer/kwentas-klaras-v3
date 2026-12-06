import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { TURNSTILE_CHALLENGES_ORIGIN } from '../turnstileOrigins'

describe('turnstileOrigins', () => {
  it('exports the Cloudflare challenges origin', () => {
    assert.equal(TURNSTILE_CHALLENGES_ORIGIN, 'https://challenges.cloudflare.com')
  })
})
