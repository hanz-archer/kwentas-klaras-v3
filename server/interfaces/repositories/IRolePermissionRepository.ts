import type { RolePermission } from '@prisma/client'

export interface IRolePermissionRepository {
  findPermissionIdsByRoleId(roleId: string): Promise<string[]>
  findPermissionIdsByRoleIds(roleIds: string[]): Promise<Map<string, string[]>>
  createLinks(roleId: string, permissionIds: string[]): Promise<void>
  replaceRolePermissions(roleId: string, permissionIds: string[]): Promise<void>
  findByRoleId(roleId: string): Promise<RolePermission[]>
  deleteByRoleId(roleId: string): Promise<void>
  deleteByPermissionId(permissionId: string): Promise<void>
}