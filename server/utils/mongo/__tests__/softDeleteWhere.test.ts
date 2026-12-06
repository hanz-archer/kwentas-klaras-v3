import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  mongoSoftDeleteActiveWhere,
  mongoSoftDeleteDeletedWhere,
} from '../softDeleteWhere'

describe('softDeleteWhere', () => {
  it('treats missing or null deletedAt as active', () => {
    assert.deepEqual(mongoSoftDeleteActiveWhere, {
      OR: [{ deletedAt: null }, { deletedAt: { isSet: false } }],
    })
  })

  it('requires deletedAt to be set and non-null for deleted rows', () => {
    assert.deepEqual(mongoSoftDeleteDeletedWhere, {
      AND: [{ deletedAt: { isSet: true } }, { NOT: { deletedAt: null } }],
    })
  })
})
