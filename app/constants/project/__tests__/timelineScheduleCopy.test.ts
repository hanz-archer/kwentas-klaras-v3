import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  TIMELINE_SCHEDULE_ELAPSED_LABEL,
  TIMELINE_SCHEDULE_ELAPSED_SUB,
} from '../timelineScheduleCopy'

describe('timelineScheduleCopy', () => {
  it('names the meter as schedule elapsed, not project progress', () => {
    assert.equal(TIMELINE_SCHEDULE_ELAPSED_LABEL, 'Schedule elapsed')
    assert.match(TIMELINE_SCHEDULE_ELAPSED_SUB, /start and end dates/i)
    assert.doesNotMatch(TIMELINE_SCHEDULE_ELAPSED_LABEL, /progress/i)
  })
})
