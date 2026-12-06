import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { TURNSTILE_CHALLENGES_ORIGIN } from '../../auth/turnstileOrigins'
import { CONTENT_SECURITY_POLICY } from '../contentSecurityPolicy'

describe('CONTENT_SECURITY_POLICY', () => {
  it('allows Cloudflare Turnstile script, frame, and connect origins', () => {
    assert.match(
      CONTENT_SECURITY_POLICY,
      new RegExp(`script-src[^;]*${TURNSTILE_CHALLENGES_ORIGIN.replace(/\./g, '\\.')}`)
    )
    assert.match(
      CONTENT_SECURITY_POLICY,
      new RegExp(`frame-src[^;]*${TURNSTILE_CHALLENGES_ORIGIN.replace(/\./g, '\\.')}`)
    )
    assert.match(
      CONTENT_SECURITY_POLICY,
      new RegExp(`connect-src[^;]*${TURNSTILE_CHALLENGES_ORIGIN.replace(/\./g, '\\.')}`)
    )
  })

  it('keeps frame-ancestors none', () => {
    assert.match(CONTENT_SECURITY_POLICY, /frame-ancestors 'none'/)
  })
})
