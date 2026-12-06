import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { PUBLIC_PROJECT_MAP_TITLE } from '../projectMapCopy'

describe('projectMapCopy', () => {
  it('exposes the public project map title', () => {
    assert.equal(PUBLIC_PROJECT_MAP_TITLE, 'Project map')
  })
})
