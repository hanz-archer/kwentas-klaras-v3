import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { ORIGIN_VALIDATION_MESSAGE } from '../../../constants/originValidation/originValidation'
import {
  isOriginAllowed,
  isSafeHttpMethod,
  parseAllowedOrigins,
  resolveOriginValidation,
} from '../originValidation'

const ALLOWED = ['https://kwentas-klaras-v3.vercel.app', 'https://*.example.com']
const SELF = 'https://kwentas-klaras-v3.vercel.app'

describe('originValidation helpers', () => {
  it('parses a comma-separated allowlist', () => {
    assert.deepEqual(parseAllowedOrigins(' https://a.com, ,https://b.com '), ['https://a.com', 'https://b.com'])
    assert.deepEqual(parseAllowedOrigins(undefined), [])
  })

  it('detects safe methods case-insensitively', () => {
    assert.equal(isSafeHttpMethod('get'), true)
    assert.equal(isSafeHttpMethod('HEAD'), true)
    assert.equal(isSafeHttpMethod('POST'), false)
  })

  it('matches exact and wildcard origins without loose dots', () => {
    assert.equal(isOriginAllowed(SELF, ALLOWED), true)
    assert.equal(isOriginAllowed('https://app.example.com', ALLOWED), true)
    assert.equal(isOriginAllowed('https://appXexample.com', ALLOWED), false)
    assert.equal(isOriginAllowed('https://l.facebook.com', ALLOWED), false)
  })
})

describe('resolveOriginValidation', () => {
  it('never blocks page navigation arriving from external links', () => {
    const result = resolveOriginValidation({ method: 'GET', origin: undefined, allowedOrigins: ALLOWED })
    assert.deepEqual(result, { allowed: true, corsOrigin: null })
  })

  it('does not echo CORS headers for disallowed origins on safe methods', () => {
    const result = resolveOriginValidation({ method: 'GET', origin: 'https://evil.com', allowedOrigins: ALLOWED })
    assert.deepEqual(result, { allowed: true, corsOrigin: null })
  })

  it('returns CORS origin for allowed origins on safe methods', () => {
    const result = resolveOriginValidation({ method: 'GET', origin: SELF, allowedOrigins: ALLOWED })
    assert.deepEqual(result, { allowed: true, corsOrigin: SELF })
  })

  it('requires Origin on unsafe methods', () => {
    const result = resolveOriginValidation({ method: 'POST', origin: undefined, allowedOrigins: ALLOWED })
    assert.deepEqual(result, { allowed: false, message: ORIGIN_VALIDATION_MESSAGE.ORIGIN_REQUIRED })
  })

  it('blocks unsafe methods from disallowed origins', () => {
    const result = resolveOriginValidation({ method: 'DELETE', origin: 'https://evil.com', allowedOrigins: ALLOWED })
    assert.deepEqual(result, { allowed: false, message: ORIGIN_VALIDATION_MESSAGE.ORIGIN_NOT_ALLOWED })
  })

  it('allows unsafe methods from allowed origins', () => {
    const result = resolveOriginValidation({ method: 'POST', origin: SELF, allowedOrigins: ALLOWED })
    assert.deepEqual(result, { allowed: true, corsOrigin: SELF })
  })
})
