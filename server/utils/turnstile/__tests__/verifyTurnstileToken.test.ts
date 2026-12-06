import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  isValidTurnstileTokenShape,
  parseTurnstileHostnames,
} from '../verifyTurnstileToken'

describe('verifyTurnstileToken helpers', () => {
  it('parses hostname allowlists', () => {
    const hosts = parseTurnstileHostnames('localhost, 127.0.0.1, Example.COM')
    assert.equal(hosts.has('localhost'), true)
    assert.equal(hosts.has('127.0.0.1'), true)
    assert.equal(hosts.has('example.com'), true)
    assert.equal(parseTurnstileHostnames('').size, 0)
  })

  it('validates token shape', () => {
    assert.equal(isValidTurnstileTokenShape('abc'), true)
    assert.equal(isValidTurnstileTokenShape(''), false)
    assert.equal(isValidTurnstileTokenShape(null), false)
    assert.equal(isValidTurnstileTokenShape('x'.repeat(2049)), false)
  })
})
