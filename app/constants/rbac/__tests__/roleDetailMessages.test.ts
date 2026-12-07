import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  ROLE_DETAIL_LOAD_FAILED,
  ROLE_DETAIL_MANAGE_ALL_HINT,
  ROLE_DETAIL_SAVE_FAILED,
  ROLE_DETAIL_SAVE_HINT,
  ROLE_DETAIL_SAVE_LABEL,
  ROLE_DETAIL_SAVE_SUCCESS,
  ROLE_DETAIL_SAVING_LABEL,
  ROLE_MANAGE_ALL_PERMISSION_KEY,
} from '../roleDetailMessages'

describe('roleDetailMessages', () => {
  it('exposes stable save button and feedback copy', () => {
    assert.equal(ROLE_DETAIL_SAVE_LABEL, 'Save Role')
    assert.equal(ROLE_DETAIL_SAVING_LABEL, 'Saving...')
    assert.equal(ROLE_DETAIL_SAVE_SUCCESS, 'Role saved.')
    assert.equal(ROLE_DETAIL_SAVE_FAILED, 'Failed to save role')
    assert.equal(ROLE_DETAIL_LOAD_FAILED, 'Failed to load role')
    assert.equal(
      ROLE_DETAIL_SAVE_HINT,
      'Edit name, description, or permissions, then save.'
    )
    assert.equal(ROLE_MANAGE_ALL_PERMISSION_KEY, 'manage:all')
    assert.match(ROLE_DETAIL_MANAGE_ALL_HINT, /Manage All/i)
  })
})

