import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { PUBLIC_INTEGRITY_HELPER_DEFAULT } from '../../../constants/audit/integrityCopy'
import { INTEGRITY_PANEL_STATUS_PILL } from '../../../constants/audit/integrityPanelCopy'
import { INTEGRITY_PANEL_TAB } from '../../../constants/audit/integrityPanelTabs'
import { PUBLIC_INTEGRITY_LABELS, PUBLIC_INTEGRITY_STATUS } from '../../../constants/audit/integrityStatus'
import {
  INTEGRITY_TIMELINE_STEP,
  INTEGRITY_TIMELINE_TONE,
} from '../../../constants/audit/integrityTimeline'
import { INTEGRITY_TIMELINE_ICON_PATH } from '../../../constants/audit/integrityTimelineIcons'
import { INTEGRITY_VERIFY_DETAIL } from '../../../constants/audit/integrityVerifyDetail'
import type { PublicProjectIntegrity } from '../../../types/audit/publicIntegrity'
import { resolveIntegrityPanelState } from '../resolveIntegrityPanelState'

const makeIntegrity = (overrides: Partial<PublicProjectIntegrity> = {}): PublicProjectIntegrity => ({
  projectId: 'p1',
  status: PUBLIC_INTEGRITY_STATUS.SEALED,
  label: PUBLIC_INTEGRITY_LABELS[PUBLIC_INTEGRITY_STATUS.SEALED],
  activityCount: 2,
  sealedCount: 2,
  sealedAt: '2026-01-01T00:00:00.000Z',
  merkleRoot: 'root',
  otsProof: null,
  batchId: 'batch-1',
  batchStatus: null,
  verified: null,
  verifyDetail: null,
  timeline: [],
  helperText: '',
  ...overrides,
})

describe('resolveIntegrityPanelState', () => {
  it('falls back to the empty state when nothing has loaded', () => {
    const state = resolveIntegrityPanelState(null)
    assert.equal(state.status, PUBLIC_INTEGRITY_STATUS.NONE)
    assert.equal(state.tone, INTEGRITY_TIMELINE_TONE.NEUTRAL)
    assert.equal(state.title, PUBLIC_INTEGRITY_LABELS[PUBLIC_INTEGRITY_STATUS.NONE])
    assert.equal(state.helperText, PUBLIC_INTEGRITY_HELPER_DEFAULT)
    assert.deepEqual(state.tabs, [INTEGRITY_PANEL_TAB.OVERVIEW])
  })

  it('shows a success tone and the shield icon for protected records', () => {
    const state = resolveIntegrityPanelState(makeIntegrity())
    assert.equal(state.tone, INTEGRITY_TIMELINE_TONE.SUCCESS)
    assert.equal(state.isAltered, false)
    assert.equal(state.pillLabel, INTEGRITY_PANEL_STATUS_PILL[PUBLIC_INTEGRITY_STATUS.SEALED])
    assert.equal(state.iconPath, INTEGRITY_TIMELINE_ICON_PATH[INTEGRITY_TIMELINE_STEP.SEALED])
  })

  it('uses the specific reason as the title when records changed', () => {
    const state = resolveIntegrityPanelState(
      makeIntegrity({
        status: PUBLIC_INTEGRITY_STATUS.FAILED,
        label: PUBLIC_INTEGRITY_LABELS[PUBLIC_INTEGRITY_STATUS.FAILED],
        verifyDetail: INTEGRITY_VERIFY_DETAIL.PROJECT_DATA_MISMATCH,
      })
    )
    assert.equal(state.isAltered, true)
    assert.equal(state.tone, INTEGRITY_TIMELINE_TONE.DANGER)
    assert.equal(state.title, INTEGRITY_VERIFY_DETAIL.PROJECT_DATA_MISMATCH)
    assert.equal(state.iconPath, INTEGRITY_TIMELINE_ICON_PATH[INTEGRITY_TIMELINE_STEP.ALTERED])
  })

  it('only offers tabs that have content, in display order', () => {
    const state = resolveIntegrityPanelState(
      makeIntegrity({
        timeline: [
          {
            kind: INTEGRITY_TIMELINE_STEP.RECORDED,
            label: 'Updates recorded',
            detail: null,
            at: null,
            tone: INTEGRITY_TIMELINE_TONE.NEUTRAL,
          },
        ],
        sealHistory: [],
      })
    )
    assert.deepEqual(state.tabs, [
      INTEGRITY_PANEL_TAB.OVERVIEW,
      INTEGRITY_PANEL_TAB.TIMELINE,
      INTEGRITY_PANEL_TAB.DETAILS,
    ])
  })

  it('hides the details tab when there is no protection code yet', () => {
    const state = resolveIntegrityPanelState(makeIntegrity({ merkleRoot: null }))
    assert.deepEqual(state.tabs, [INTEGRITY_PANEL_TAB.OVERVIEW])
  })
})
