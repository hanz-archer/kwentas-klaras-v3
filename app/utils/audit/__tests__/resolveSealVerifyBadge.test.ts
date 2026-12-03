import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { INTEGRITY_TIMELINE_STEP, INTEGRITY_TIMELINE_TONE } from '../../../constants/audit/integrityTimeline'
import { INTEGRITY_TIMELINE_ICON_PATH } from '../../../constants/audit/integrityTimelineIcons'
import { SEAL_HISTORY_VERIFY_LABEL } from '../../../constants/audit/sealHistoryCopy'
import { resolveSealVerifyBadge } from '../resolveSealVerifyBadge'

describe('resolveSealVerifyBadge', () => {
  it('maps true to a matching, success badge with the shield icon', () => {
    assert.deepEqual(resolveSealVerifyBadge(true), {
      label: SEAL_HISTORY_VERIFY_LABEL.MATCHES,
      tone: INTEGRITY_TIMELINE_TONE.SUCCESS,
      iconPath: INTEGRITY_TIMELINE_ICON_PATH[INTEGRITY_TIMELINE_STEP.SEALED],
    })
  })

  it('maps false to a changed, danger badge with the warning icon', () => {
    assert.deepEqual(resolveSealVerifyBadge(false), {
      label: SEAL_HISTORY_VERIFY_LABEL.CHANGED,
      tone: INTEGRITY_TIMELINE_TONE.DANGER,
      iconPath: INTEGRITY_TIMELINE_ICON_PATH[INTEGRITY_TIMELINE_STEP.ALTERED],
    })
  })

  it('maps null to a neutral not-checked badge with the search icon', () => {
    assert.deepEqual(resolveSealVerifyBadge(null), {
      label: SEAL_HISTORY_VERIFY_LABEL.NOT_CHECKED,
      tone: INTEGRITY_TIMELINE_TONE.NEUTRAL,
      iconPath: INTEGRITY_TIMELINE_ICON_PATH[INTEGRITY_TIMELINE_STEP.CHECKED],
    })
  })
})
