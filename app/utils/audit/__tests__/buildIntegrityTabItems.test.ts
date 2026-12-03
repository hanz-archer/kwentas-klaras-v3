import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  INTEGRITY_PANEL_TAB,
  INTEGRITY_PANEL_TAB_LABEL,
} from '../../../constants/audit/integrityPanelTabs'
import { buildIntegrityTabItems } from '../buildIntegrityTabItems'

describe('buildIntegrityTabItems', () => {
  it('numbers tabs from 1 with their plain labels', () => {
    const items = buildIntegrityTabItems([INTEGRITY_PANEL_TAB.OVERVIEW, INTEGRITY_PANEL_TAB.MONEY])
    assert.deepEqual(items, [
      { id: INTEGRITY_PANEL_TAB.OVERVIEW, label: INTEGRITY_PANEL_TAB_LABEL.overview, index: 1 },
      { id: INTEGRITY_PANEL_TAB.MONEY, label: INTEGRITY_PANEL_TAB_LABEL.money, index: 2 },
    ])
  })

  it('returns an empty list for no tabs', () => {
    assert.deepEqual(buildIntegrityTabItems([]), [])
  })
})
