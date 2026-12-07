import type { PermissionSeedItem } from '../../../app/constants/rbac/permissionCatalog'

export const buildPermissionCatalogFingerprint = (catalog: readonly PermissionSeedItem[]): string => {
  return catalog.map((item) => item.key).join('|')
}

export const findMissingPermissionSeeds = (
  catalog: readonly PermissionSeedItem[],
  existingKeys: ReadonlySet<string>
): PermissionSeedItem[] => {
  return catalog.filter((item) => !existingKeys.has(item.key))
}

export const findMissingPermissionIds = (
  keys: readonly string[],
  permissionIdsByKey: ReadonlyMap<string, string>,
  existingIds: ReadonlySet<string>
): string[] => {
  return keys
    .map((key) => permissionIdsByKey.get(key))
    .filter((id): id is string => Boolean(id) && !existingIds.has(id))
}

/**
 * Default admin/staff packs apply only on first seed (no links yet).
 * Once Superadmin saves a customized set, bootstrap must not re-grant removed perms.
 */
export const shouldSeedDefaultRolePermissions = (
  existingPermissionIds: ReadonlySet<string>
): boolean => existingPermissionIds.size === 0

