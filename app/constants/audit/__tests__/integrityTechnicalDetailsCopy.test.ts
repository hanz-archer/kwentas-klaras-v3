import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import {
  INTEGRITY_INDEPENDENT_VERIFY_MISSING_PROOF_HOW,
  INTEGRITY_INDEPENDENT_VERIFY_STEPS,
  INTEGRITY_TECHNICAL_DETAILS_INTRO,
  INTEGRITY_TECHNICAL_DETAILS_TITLE,
  INTEGRITY_TECHNICAL_FIELD,
  INTEGRITY_TECHNICAL_CODES_INTRO,
  INTEGRITY_TECHNICAL_FOOTER,
  OPENTIMESTAMPS_VERIFY_URL,
  formatTechnicalCoverage,
  formatTechnicalHistory,
} from '../integrityTechnicalDetailsCopy'

const JARGON = /seal|merkle|hash|lock code|batch/i

describe('integrityTechnicalDetailsCopy', () => {
  it('keeps public copy short and plain', () => {
    assert.equal(INTEGRITY_TECHNICAL_DETAILS_TITLE, 'How this protection works')
    assert.ok(INTEGRITY_TECHNICAL_DETAILS_INTRO.length < 180)
    assert.equal(INTEGRITY_TECHNICAL_FIELD.ROOT.label, 'Protection code')
    assert.match(INTEGRITY_TECHNICAL_FOOTER, /receipt/i)
    assert.ok(INTEGRITY_TECHNICAL_CODES_INTRO.length > 0)
  })

  it('avoids technical jargon in visible labels and intro', () => {
    assert.doesNotMatch(INTEGRITY_TECHNICAL_DETAILS_INTRO, JARGON)
    assert.doesNotMatch(INTEGRITY_TECHNICAL_FIELD.SEALED_AT.label, JARGON)
    assert.doesNotMatch(INTEGRITY_TECHNICAL_FIELD.COVERAGE.label, JARGON)
  })

  it('includes short independent verify steps', () => {
    assert.equal(OPENTIMESTAMPS_VERIFY_URL, 'https://opentimestamps.org/')
    assert.equal(INTEGRITY_INDEPENDENT_VERIFY_STEPS.length, 3)
    assert.match(INTEGRITY_INDEPENDENT_VERIFY_STEPS[0], /Download.*stamp/i)
  })

  it('explains how to load a missing stamp file briefly', () => {
    assert.ok(INTEGRITY_INDEPENDENT_VERIFY_MISSING_PROOF_HOW.length >= 1)
    assert.match(INTEGRITY_INDEPENDENT_VERIFY_MISSING_PROOF_HOW[0], /Load stamp file/i)
  })

  it('formats coverage and history with singular and plural wording', () => {
    assert.equal(formatTechnicalCoverage({ sealedCount: 2, activityCount: 3 }), '2 of 3 updates')
    assert.equal(formatTechnicalCoverage({ sealedCount: 1, activityCount: 1 }), '1 of 1 update')
    assert.equal(
      formatTechnicalHistory({ verifiedCount: 2, batchCount: 3 }),
      '2 of 3 saved versions still match'
    )
    assert.equal(
      formatTechnicalHistory({ verifiedCount: 1, batchCount: 1 }),
      '1 of 1 saved version still match'
    )
  })
})
