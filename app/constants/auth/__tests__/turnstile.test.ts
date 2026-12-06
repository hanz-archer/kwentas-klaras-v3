import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  TURNSTILE_ACTION_LOGIN,
  TURNSTILE_ACTION_SUPERADMIN_LOGIN,
  TURNSTILE_TOKEN_FIELD,
} from '../turnstile'

describe('turnstile constants', () => {
  it('exposes login actions and token field name', () => {
    assert.equal(TURNSTILE_ACTION_LOGIN, 'login')
    assert.equal(TURNSTILE_ACTION_SUPERADMIN_LOGIN, 'superadmin-login')
    assert.equal(TURNSTILE_TOKEN_FIELD, 'cf-turnstile-response')
  })
})
