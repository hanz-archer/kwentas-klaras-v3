import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { mapPublicActivitiesToAuditLogs } from '../mapPublicActivitiesToAuditLogs'

describe('mapPublicActivitiesToAuditLogs', () => {
  it('maps newest-first with friendly titles', () => {
    const logs = mapPublicActivitiesToAuditLogs([
      {
        id: '1',
        action: 'created',
        description: 'Opened',
        createdAt: '2026-01-01',
      },
      {
        id: '2',
        action: 'updated',
        description: 'Changed',
        createdAt: '2026-02-01',
      },
    ])

    assert.equal(logs.length, 2)
    assert.equal(logs[0]?.id, '2')
    assert.equal(logs[0]?.title, 'Project Updated')
    assert.equal(logs[1]?.title, 'Project Created')
  })
})
