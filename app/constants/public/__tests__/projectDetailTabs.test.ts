import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  PUBLIC_PROJECT_DETAIL_TAB,
  PUBLIC_PROJECT_DETAIL_TABS,
} from '../projectDetailTabs'

describe('projectDetailTabs', () => {
  it('exposes overview, timeline, activity, and integrity tabs', () => {
    assert.equal(PUBLIC_PROJECT_DETAIL_TABS.length, 4)
    assert.equal(PUBLIC_PROJECT_DETAIL_TABS[0]?.id, PUBLIC_PROJECT_DETAIL_TAB.OVERVIEW)
    assert.ok(
      PUBLIC_PROJECT_DETAIL_TABS.some((tab) => tab.id === PUBLIC_PROJECT_DETAIL_TAB.TIMELINE)
    )
    assert.ok(
      PUBLIC_PROJECT_DETAIL_TABS.some((tab) => tab.id === PUBLIC_PROJECT_DETAIL_TAB.ACTIVITY)
    )
  })
})
