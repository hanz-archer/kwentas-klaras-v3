import type { Prisma, PrismaClient, Role } from '@prisma/client'
import { prisma } from '../../lib/prisma'
import type { IRoleRepository } from '../../interfaces/repositories/IRoleRepository'
import { mongoSoftDeleteActiveWhere } from '../../utils/mongo/softDeleteWhere'

export class RoleRepository implements IRoleRepository {
  private client: PrismaClient

  constructor(client?: PrismaClient) {
    this.client = client || prisma
  }

  async create(data: Prisma.RoleCreateInput): Promise<Role> {
    return this.client.role.create({ data })
  }

  async findAll(): Promise<Role[]> {
    return this.client.role.findMany({
      orderBy: { name: 'asc' },
    })
  }

  async findById(id: string): Promise<Role | null> {
    return this.client.role.findUnique({ where: { id } })
  }

  async findBySlug(slug: string): Promise<Role | null> {
    return this.client.role.findUnique({ where: { slug } })
  }

  async updateById(id: string, data: Prisma.RoleUpdateInput): Promise<Role> {
    return this.client.role.update({ where: { id }, data })
  }

  async deleteById(id: string): Promise<Role> {
    return this.client.role.delete({ where: { id } })
  }

  async countUsersBySlug(slug: string): Promise<number> {
    return this.client.user.count({
      where: {
        role: slug,
        ...mongoSoftDeleteActiveWhere,
      },
    })
  }

  async countUsersBySlugs(slugs: string[]): Promise<Map<string, number>> {
    const counts = new Map<string, number>()
    for (const slug of slugs) {
      counts.set(slug, 0)
    }
    if (slugs.length === 0) {
      return counts
    }

    const rows = await this.client.user.groupBy({
      by: ['role'],
      where: {
        ...mongoSoftDeleteActiveWhere,
        role: { in: slugs },
      },
      _count: { _all: true },
    })

    for (const row of rows) {
      counts.set(row.role, row._count._all)
    }
    return counts
  }
}
