import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { PublicProjectActivitySerializer } from '../PublicProjectActivitySerializer'

describe('PublicProjectActivitySerializer', () => {
  it('strips HTML and omits sensitive fields', () => {
    const formatted = PublicProjectActivitySerializer.format({
      id: 'a1',
      projectId: 'p1',
      action: 'updated',
      description: '<p>Budget <strong>raised</strong></p>',
      userId: 'u1',
      metadata: 'secret',
      createdAt: new Date('2026-01-02T00:00:00.000Z'),
    } as never)

    assert.equal(formatted.description, 'Budget raised')
    assert.equal(formatted.action, 'updated')
    assert.equal(Object.prototype.hasOwnProperty.call(formatted, 'userId'), false)
    assert.equal(Object.prototype.hasOwnProperty.call(formatted, 'metadata'), false)
  })

  it('keeps the newest activities when over the limit', () => {
    const rows = Array.from({ length: 105 }, (_, index) => ({
      id: `a-${index}`,
      projectId: 'p1',
      action: 'updated',
      description: `Row ${index}`,
      createdAt: new Date(2026, 0, 1 + index),
    }))

    const list = PublicProjectActivitySerializer.list(rows as never)
    assert.equal(list.length, 100)
    assert.equal(list[0]?.id, 'a-5')
    assert.equal(list[99]?.id, 'a-104')
  })
})
