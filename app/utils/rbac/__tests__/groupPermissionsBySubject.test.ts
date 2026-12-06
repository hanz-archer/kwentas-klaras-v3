import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import type { PermissionItem } from '../../../types/rbac/permission'
import { groupPermissionsBySubject } from '../groupPermissionsBySubject'

const permission = (
  id: string,
  subject: string,
  key: string
): PermissionItem => ({
  id,
  key,
  action: key.split(':')[0] || 'read',
  subject,
  label: key,
  isSystem: true,
})

describe('groupPermissionsBySubject', () => {
  it('groups permissions by subject and preserves order of first appearance', () => {
    const groups = groupPermissionsBySubject([
      permission('1', 'Budget', 'read:Budget'),
      permission('2', 'Document', 'read:Document'),
      permission('3', 'Budget', 'create:Budget'),
    ])

    assert.deepEqual(
      groups.map((group) => ({
        subject: group.subject,
        ids: group.items.map((item) => item.id),
      })),
      [
        { subject: 'Budget', ids: ['1', '3'] },
        { subject: 'Document', ids: ['2'] },
      ]
    )
  })

  it('returns an empty list for no permissions', () => {
    assert.deepEqual(groupPermissionsBySubject([]), [])
  })
})
