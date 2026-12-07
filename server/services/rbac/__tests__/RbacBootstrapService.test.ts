import assert from 'node:assert/strict'
import { describe, it, beforeEach } from 'node:test'
import type { Permission, Role } from '@prisma/client'
import { DEFAULT_PERMISSION_CATALOG } from '../../../../app/constants/rbac/permissionCatalog'
import { RbacBootstrapService, resetRbacBootstrapCache } from '../RbacBootstrapService'

const makePermission = (key: string, id: string): Permission =>
  ({
    id,
    key,
    action: key.split(':')[0] || 'read',
    subject: key.split(':')[1] || 'all',
    label: key,
    description: key,
    isSystem: true,
    createdAt: null,
    updatedAt: null,
  }) as Permission

describe('RbacBootstrapService', () => {
  beforeEach(() => {
    resetRbacBootstrapCache()
  })

  it('loads permissions in one batched lookup when catalog already exists', async () => {
    let findByKeysCalls = 0
    let createManyCalls = 0
    let createLinkCalls = 0

    const existing = DEFAULT_PERMISSION_CATALOG.map((item, index) =>
      makePermission(item.key, `perm-${index}`)
    )

    const permissionRepository = {
      findByKeys: async () => {
        findByKeysCalls += 1
        return existing
      },
      createMany: async () => {
        createManyCalls += 1
        return 0
      },
    }

    const roleRepository = {
      findBySlug: async (slug: string) =>
        ({
          id: `role-${slug}`,
          slug,
          name: slug,
          description: null,
          isSystem: true,
          createdAt: null,
          updatedAt: null,
        }) as Role,
      create: async () => {
        throw new Error('create should not run when roles exist')
      },
    }

    const rolePermissionRepository = {
      findPermissionIdsByRoleId: async () => existing.map((permission) => permission.id),
      createLinks: async () => {
        createLinkCalls += 1
      },
    }

    const service = new RbacBootstrapService(
      roleRepository as never,
      permissionRepository as never,
      rolePermissionRepository as never
    )

    await service.ensureDefaults()
    await service.ensureDefaults()

    assert.equal(findByKeysCalls, 1)
    assert.equal(createManyCalls, 0)
    assert.equal(createLinkCalls, 0)
  })

  it('does not re-grant removed admin permissions after a customized save', async () => {
    let createLinkCalls = 0
    const existing = DEFAULT_PERMISSION_CATALOG.map((item, index) =>
      makePermission(item.key, `perm-${index}`)
    )
    // Simulate Superadmin leaving only one permission on admin.
    const customizedAdminPermissionIds = [existing[0]!.id]

    const permissionRepository = {
      findByKeys: async () => existing,
      createMany: async () => 0,
    }

    const roleRepository = {
      findBySlug: async (slug: string) =>
        ({
          id: `role-${slug}`,
          slug,
          name: slug,
          description: null,
          isSystem: true,
          createdAt: null,
          updatedAt: null,
        }) as Role,
      create: async () => {
        throw new Error('create should not run when roles exist')
      },
    }

    const rolePermissionRepository = {
      findPermissionIdsByRoleId: async (roleId: string) => {
        if (roleId === 'role-admin') {
          return customizedAdminPermissionIds
        }
        // Staff still empty → may seed once; not under test here.
        return customizedAdminPermissionIds
      },
      createLinks: async () => {
        createLinkCalls += 1
      },
    }

    const service = new RbacBootstrapService(
      roleRepository as never,
      permissionRepository as never,
      rolePermissionRepository as never
    )

    await service.ensureDefaults()

    assert.equal(createLinkCalls, 0)
  })

  it('seeds default links when a system role has zero permissions', async () => {
    let createLinkCalls = 0
    const existing = DEFAULT_PERMISSION_CATALOG.map((item, index) =>
      makePermission(item.key, `perm-${index}`)
    )

    const permissionRepository = {
      findByKeys: async () => existing,
      createMany: async () => 0,
    }

    const roleRepository = {
      findBySlug: async (slug: string) =>
        ({
          id: `role-${slug}`,
          slug,
          name: slug,
          description: null,
          isSystem: true,
          createdAt: null,
          updatedAt: null,
        }) as Role,
      create: async () => {
        throw new Error('create should not run when roles exist')
      },
    }

    const rolePermissionRepository = {
      findPermissionIdsByRoleId: async () => [],
      createLinks: async () => {
        createLinkCalls += 1
      },
    }

    const service = new RbacBootstrapService(
      roleRepository as never,
      permissionRepository as never,
      rolePermissionRepository as never
    )

    await service.ensureDefaults()

    // admin + staffs both empty → two seed createLinks calls
    assert.equal(createLinkCalls, 2)
  })
})
