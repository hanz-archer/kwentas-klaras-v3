import type { PrismaClient } from '@prisma/client'
import { prisma } from '../../lib/prisma'

export interface SuperadminSummaryCounts {
  roleCount: number
  systemRoleCount: number
  permissionCount: number
  customPermissionCount: number
  barangayCount: number
  serviceCount: number
  implementingUnitCount: number
}

export class SuperadminSummaryRepository {
  private client: PrismaClient

  constructor(client?: PrismaClient) {
    this.client = client || prisma
  }

  async getCounts(): Promise<SuperadminSummaryCounts> {
    const [
      roleCount,
      systemRoleCount,
      permissionCount,
      customPermissionCount,
      barangayCount,
      serviceCount,
      implementingUnitCount,
    ] = await Promise.all([
      this.client.role.count(),
      this.client.role.count({ where: { isSystem: true } }),
      this.client.permission.count(),
      this.client.permission.count({ where: { isSystem: false } }),
      this.client.location.count(),
      this.client.service.count(),
      this.client.department.count(),
    ])

    return {
      roleCount,
      systemRoleCount,
      permissionCount,
      customPermissionCount,
      barangayCount,
      serviceCount,
      implementingUnitCount,
    }
  }
}
