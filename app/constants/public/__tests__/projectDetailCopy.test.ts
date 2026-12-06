import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  PUBLIC_PROJECT_DETAIL_BACK_LABEL,
  PUBLIC_PROJECT_DETAIL_VIEW_LABEL,
} from '../projectDetailCopy'

describe('projectDetailCopy', () => {
  it('exposes public project detail labels', () => {
    assert.equal(PUBLIC_PROJECT_DETAIL_BACK_LABEL, 'Back to projects')
    assert.equal(PUBLIC_PROJECT_DETAIL_VIEW_LABEL, 'View full project')
  })
})
