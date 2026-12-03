import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { formatAlterationCount } from '../integrityAlterationsCopy'
import {
  INTEGRITY_LIST_SHOW_FEWER,
  INTEGRITY_LIST_VISIBLE_LIMIT,
  formatIntegrityListShowMore,
} from '../integrityListCopy'

describe('integrityListCopy', () => {
  it('words the show-more toggle in singular and plural', () => {
    assert.equal(formatIntegrityListShowMore(1), 'Show 1 more event')
    assert.equal(formatIntegrityListShowMore(4), 'Show 4 more events')
    assert.equal(INTEGRITY_LIST_SHOW_FEWER, 'Show fewer events')
  })

  it('shows a handful of events before collapsing', () => {
    assert.ok(INTEGRITY_LIST_VISIBLE_LIMIT >= 3)
  })

  it('counts changes in singular and plural', () => {
    assert.equal(formatAlterationCount(1), '1 change')
    assert.equal(formatAlterationCount(3), '3 changes')
  })
})
