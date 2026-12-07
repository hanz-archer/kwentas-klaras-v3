import {
  ADMIN_PERMISSION_KEYS,
  DEFAULT_PERMISSION_CATALOG,
  STAFF_PERMISSION_KEYS,
  SYSTEM_ROLE_SLUGS,
} from '../../../app/constants/rbac/permissionCatalog'
import { PermissionRepository } from '../../repositories/rbac/PermissionRepository'
import { RolePermissionRepository } from '../../repositories/rbac/RolePermissionRepository'
import { RoleRepository } from '../../repositories/rbac/RoleRepository'
import {
  findMissingPermissionIds,
  findMissingPermissionSeeds,
  shouldSeedDefaultRolePermissions,
} from '../../utils/rbac/rbacBootstrapPlan'

let ensureDefaultsPromise: Promise<void> | null = null

/** Test helper — clears the in-process bootstrap memo. */
export const resetRbacBootstrapCache = () => {
  ensureDefaultsPromise = null
}

export class RbacBootstrapService {
  private roleRepository: RoleRepository
  private permissionRepository: PermissionRepository
  private rolePermissionRepository: RolePermissionRepository

  constructor(
    roleRepository?: RoleRepository,
    permissionRepository?: PermissionRepository,
    rolePermissionRepository?: RolePermissionRepository
  ) {
    this.roleRepository = roleRepository || new RoleRepository()
    this.permissionRepository = permissionRepository || new PermissionRepository()
    this.rolePermissionRepository = rolePermissionRepository || new RolePermissionRepository()
  }

  async ensureDefaults(): Promise<void> {
    if (!ensureDefaultsPromise) {
      ensureDefaultsPromise = this.runEnsureDefaults().catch((error: unknown) => {
        ensureDefaultsPromise = null
        throw error
      })
    }
    return ensureDefaultsPromise
  }

  private async runEnsureDefaults(): Promise<void> {
    const catalogKeys = DEFAULT_PERMISSION_CATALOG.map((item) => item.key)
    const existingPermissions = await this.permissionRepository.findByKeys(catalogKeys)
    const permissionIdsByKey = new Map(existingPermissions.map((permission) => [permission.key, permission.id]))

    const missingSeeds = findMissingPermissionSeeds(
      DEFAULT_PERMISSION_CATALOG,
      new Set(permissionIdsByKey.keys())
    )

    if (missingSeeds.length > 0) {
      await this.permissionRepository.createMany(
        missingSeeds.map((item) => ({
          key: item.key,
          action: item.action,
          subject: item.subject,
          label: item.label,
          description: item.description,
          isSystem: item.isSystem,
        }))
      )

      const refreshed = await this.permissionRepository.findByKeys(catalogKeys)
      permissionIdsByKey.clear()
      for (const permission of refreshed) {
        permissionIdsByKey.set(permission.key, permission.id)
      }
    }

    const adminRole = await this.ensureRole(
      SYSTEM_ROLE_SLUGS.ADMIN,
      'Admin',
      'Full municipal administrator access'
    )
    const staffRole = await this.ensureRole(
      SYSTEM_ROLE_SLUGS.STAFFS,
      'Staff',
      'Limited municipal staff access'
    )

    await this.ensureRolePermissionLinks(adminRole.id, ADMIN_PERMISSION_KEYS, permissionIdsByKey)
    await this.ensureRolePermissionLinks(staffRole.id, STAFF_PERMISSION_KEYS, permissionIdsByKey)
  }

  private async ensureRole(slug: string, name: string, description: string) {
    const existing = await this.roleRepository.findBySlug(slug)
    if (existing) {
      return existing
    }

    return this.roleRepository.create({
      slug,
      name,
      description,
      isSystem: true,
    })
  }

  private async ensureRolePermissionLinks(
    roleId: string,
    keys: readonly string[],
    permissionIdsByKey: Map<string, string>
  ) {
    const existingIds = new Set(
      await this.rolePermissionRepository.findPermissionIdsByRoleId(roleId)
    )

    // Do not re-apply default packs after Superadmin customizes the role.
    if (!shouldSeedDefaultRolePermissions(existingIds)) {
      return
    }

    const missing = findMissingPermissionIds(keys, permissionIdsByKey, existingIds)
    if (missing.length === 0) {
      return
    }

    await this.rolePermissionRepository.createLinks(roleId, missing)
  }
}
