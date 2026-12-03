import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { selectVisibleItems } from '../selectVisibleItems'

const makeItems = (count: number): number[] => Array.from({ length: count }, (_, index) => index)

describe('selectVisibleItems', () => {
  it('shows everything when the list fits the limit', () => {
    const result = selectVisibleItems(makeItems(3), false, 4)
    assert.equal(result.visible.length, 3)
    assert.equal(result.hiddenCount, 0)
  })

  it('collapses to the limit and reports the hidden count', () => {
    const result = selectVisibleItems(makeItems(7), false, 4)
    assert.deepEqual(result.visible, [0, 1, 2, 3])
    assert.equal(result.hiddenCount, 3)
  })

  it('shows every item when expanded', () => {
    const result = selectVisibleItems(makeItems(7), true, 4)
    assert.equal(result.visible.length, 7)
    assert.equal(result.hiddenCount, 0)
  })
})
