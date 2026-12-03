import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  INTEGRITY_PANEL_ACCORDION_HINT,
  INTEGRITY_PANEL_CHECKING_LABEL,
  INTEGRITY_PANEL_COLLAPSE_LABEL,
  INTEGRITY_PANEL_EXPAND_LABEL,
  INTEGRITY_PANEL_RECHECK_LABEL,
} from '../integrityPanelActions'

describe('integrityPanelActions', () => {
  it('exposes plain-language action labels for the record check card', () => {
    assert.equal(INTEGRITY_PANEL_RECHECK_LABEL, 'Check again')
    assert.ok(INTEGRITY_PANEL_CHECKING_LABEL.length > 0)
    assert.equal(INTEGRITY_PANEL_ACCORDION_HINT, 'Tap to see details')
    assert.equal(INTEGRITY_PANEL_EXPAND_LABEL, 'View details')
    assert.equal(INTEGRITY_PANEL_COLLAPSE_LABEL, 'Hide details')
  })
})
