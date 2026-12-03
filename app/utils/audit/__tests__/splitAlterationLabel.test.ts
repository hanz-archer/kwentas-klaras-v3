import { describe, it } from 'node:test'
import assert from 'node:assert/strict'
import { splitAlterationLabel } from '../splitAlterationLabel'

describe('splitAlterationLabel', () => {
  it('splits "record · field" into its two parts', () => {
    assert.deepEqual(splitAlterationLabel('Additional budget · Amount'), {
      record: 'Additional budget',
      field: 'Amount',
    })
  })

  it('keeps extra separators (like a payee) in the record part', () => {
    assert.deepEqual(splitAlterationLabel('Money committed · ABC Corp · Amount'), {
      record: 'Money committed · ABC Corp',
      field: 'Amount',
    })
  })

  it('returns only a field when there is no separator', () => {
    assert.deepEqual(splitAlterationLabel('Project name'), { record: null, field: 'Project name' })
  })
})
