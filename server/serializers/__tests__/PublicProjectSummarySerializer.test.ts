import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { PROJECT_LIFECYCLE_STATUS } from '../../../app/utils/project/deriveProjectStatus'
import { PublicProjectSummarySerializer } from '../PublicProjectSummarySerializer'

describe('PublicProjectSummarySerializer', () => {
  it('maps project + financial snapshot into a public-safe summary', () => {
    const now = new Date()
    const startDate = new Date(now)
    startDate.setMonth(startDate.getMonth() - 1)
    const endDate = new Date(now)
    endDate.setMonth(endDate.getMonth() + 1)
    const project = {
      id: 'proj-1',
      name: 'Farm-to-Market Road',
      implementingUnit: 'Municipal Engineering Office',
      appropriation: 1_000_000,
      year: now.getFullYear(),
      services: 'Infrastructure',
      startDate,
      endDate,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      location: 'Poblacion',
      remarks: 'Phase 1',
      code: 'FM-01',
      latitude: 9.6,
      longitude: 123.4,
    }

    const summary = PublicProjectSummarySerializer.format(
      project as never,
      {
        utilizationRate: 40,
        totalBudget: 1_200_000,
        totalAddedBudget: 200_000,
        totalObligations: 800_000,
        totalDisbursements: 480_000,
        remainingBalance: 720_000,
      },
      [
        {
          id: 'act-1',
          projectId: 'proj-1',
          action: 'created',
          description: '<b>Project created</b>',
          userId: 'secret-user',
          metadata: '{"secret":true}',
          createdAt: now,
        } as never,
      ]
    )

    assert.equal(summary.id, 'proj-1')
    assert.equal(summary.location, 'Poblacion')
    assert.equal(summary.status, PROJECT_LIFECYCLE_STATUS.CURRENT)
    assert.equal(summary.financials.totalBudget, 1_200_000)
    assert.equal(summary.financials.utilizedAmount, 480_000)
    assert.equal(summary.activities.length, 1)
    assert.equal(summary.activities[0]?.description, 'Project created')
    assert.equal(
      Object.prototype.hasOwnProperty.call(summary.activities[0], 'userId'),
      false
    )
    assert.equal(
      Object.prototype.hasOwnProperty.call(summary, 'payees'),
      false
    )
  })
})

