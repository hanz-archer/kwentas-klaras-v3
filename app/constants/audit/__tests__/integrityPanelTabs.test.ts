import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  INTEGRITY_PANEL_TAB,
  INTEGRITY_PANEL_TAB_LABEL,
  INTEGRITY_PANEL_TAB_ORDER,
} from '../integrityPanelTabs'

describe('integrityPanelTabs', () => {
  it('orders every tab exactly once, Overview first', () => {
    const ids = Object.values(INTEGRITY_PANEL_TAB)
    assert.equal(INTEGRITY_PANEL_TAB_ORDER[0], INTEGRITY_PANEL_TAB.OVERVIEW)
    assert.deepEqual([...INTEGRITY_PANEL_TAB_ORDER].sort(), [...ids].sort())
  })

  it('gives every tab a non-empty plain-language label', () => {
    for (const id of INTEGRITY_PANEL_TAB_ORDER) {
      assert.ok(INTEGRITY_PANEL_TAB_LABEL[id].length > 0)
    }
    assert.equal(INTEGRITY_PANEL_TAB_LABEL[INTEGRITY_PANEL_TAB.DETAILS], 'How it works')
  })
})
