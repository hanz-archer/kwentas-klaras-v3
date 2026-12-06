import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { SuperadminSummaryService } from '../SuperadminSummaryService'

describe('SuperadminSummaryService', () => {
  it('returns repository counts after bootstrap without listing entities', async () => {
    let bootstrapCalls = 0
    let getCountsCalls = 0

    const counts = {
      roleCount: 2,
      systemRoleCount: 2,
      permissionCount: 33,
      customPermissionCount: 0,
      barangayCount: 10,
      serviceCount: 4,
      implementingUnitCount: 5,
    }

    const service = new SuperadminSummaryService(
      {
        getCounts: async () => {
          getCountsCalls += 1
          return counts
        },
      } as never,
      {
        ensureDefaults: async () => {
          bootstrapCalls += 1
        },
      } as never
    )

    const summary = await service.getSummary()

    assert.equal(bootstrapCalls, 1)
    assert.equal(getCountsCalls, 1)
    assert.deepEqual(summary, counts)
  })
})
