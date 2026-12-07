import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import type { PermissionSeedItem } from '../../../../app/constants/rbac/permissionCatalog'
import {
  buildPermissionCatalogFingerprint,
  findMissingPermissionIds,
  findMissingPermissionSeeds,
  shouldSeedDefaultRolePermissions,
} from '../rbacBootstrapPlan'

const seed = (key: string): PermissionSeedItem => ({
  key,
  action: key.split(':')[0] || 'read',
  subject: key.split(':')[1] || 'all',
  label: key,
  description: key,
  isSystem: true,
})

describe('rbacBootstrapPlan', () => {
  it('builds a stable fingerprint from catalog keys', () => {
    assert.equal(
      buildPermissionCatalogFingerprint([seed('read:A'), seed('create:B')]),
      'read:A|create:B'
    )
  })

  it('finds only missing permission seeds', () => {
    const missing = findMissingPermissionSeeds(
      [seed('read:A'), seed('create:B'), seed('update:C')],
      new Set(['read:A', 'update:C'])
    )
    assert.deepEqual(
      missing.map((item) => item.key),
      ['create:B']
    )
  })

  it('finds only missing role-permission ids', () => {
    const idsByKey = new Map([
      ['read:A', 'id-a'],
      ['create:B', 'id-b'],
      ['update:C', 'id-c'],
    ])
    const missing = findMissingPermissionIds(
      ['read:A', 'create:B', 'update:C'],
      idsByKey,
      new Set(['id-a', 'id-c'])
    )
    assert.deepEqual(missing, ['id-b'])
  })

  it('seeds default role permissions only when the role has no links yet', () => {
    assert.equal(shouldSeedDefaultRolePermissions(new Set()), true)
    assert.equal(shouldSeedDefaultRolePermissions(new Set(['perm-1'])), false)
  })
})

