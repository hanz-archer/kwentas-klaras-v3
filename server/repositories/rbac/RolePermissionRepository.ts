import type { PrismaClient, RolePermission } from '@prisma/client'
import { prisma } from '../../lib/prisma'
import type { IRolePermissionRepository } from '../../interfaces/repositories/IRolePermissionRepository'

export class RolePermissionRepository implements IRolePermissionRepository {
  private client: PrismaClient

  constructor(client?: PrismaClient) {
    this.client = client || prisma
  }

  async findPermissionIdsByRoleId(roleId: string): Promise<string[]> {
    const links = await this.client.rolePermission.findMany({
      where: { roleId },
      select: { permissionId: true },
    })
    return links.map((link) => link.permissionId)
  }

  async findPermissionIdsByRoleIds(roleIds: string[]): Promise<Map<string, string[]>> {
    const map = new Map<string, string[]>()
    for (const roleId of roleIds) {
      map.set(roleId, [])
    }
    if (roleIds.length === 0) {
      return map
    }

    const links = await this.client.rolePermission.findMany({
      where: { roleId: { in: roleIds } },
      select: { roleId: true, permissionId: true },
    })
    for (const link of links) {
      const current = map.get(link.roleId) || []
      current.push(link.permissionId)
      map.set(link.roleId, current)
    }
    return map
  }

  async findByRoleId(roleId: string): Promise<RolePermission[]> {
    return this.client.rolePermission.findMany({ where: { roleId } })
  }

  async createLinks(roleId: string, permissionIds: string[]): Promise<void> {
    if (permissionIds.length === 0) {
      return
    }
    await this.client.rolePermission.createMany({
      data: permissionIds.map((permissionId) => ({
        roleId,
        permissionId,
      })),
    })
  }

  async replaceRolePermissions(roleId: string, permissionIds: string[]): Promise<void> {
    await this.client.rolePermission.deleteMany({ where: { roleId } })
    await this.createLinks(roleId, permissionIds)
  }

  async deleteByRoleId(roleId: string): Promise<void> {
    await this.client.rolePermission.deleteMany({ where: { roleId } })
  }

  async deleteByPermissionId(permissionId: string): Promise<void> {
    await this.client.rolePermission.deleteMany({ where: { permissionId } })
  }
}
