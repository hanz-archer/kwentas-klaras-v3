import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { FOLLOW_THE_MONEY_INTRO, FOLLOW_THE_MONEY_STEP_LABEL } from '../followTheMoneyCopy'

const JARGON = /appropriation|obligation|disbursement/i

describe('followTheMoneyCopy', () => {
  it('uses plain words for every step label and the intro', () => {
    for (const label of Object.values(FOLLOW_THE_MONEY_STEP_LABEL)) {
      assert.doesNotMatch(label, JARGON)
    }
    assert.doesNotMatch(FOLLOW_THE_MONEY_INTRO, JARGON)
  })
})
