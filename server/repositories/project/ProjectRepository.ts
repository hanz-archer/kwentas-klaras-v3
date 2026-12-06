import { prisma } from '../../lib/prisma';
import type { Prisma, PrismaClient, Project } from '@prisma/client';
import { IProjectRepository } from '../../interfaces/repositories/IProjectRepository';
import {
  mongoSoftDeleteActiveWhere,
  mongoSoftDeleteDeletedWhere,
} from '../../utils/mongo/softDeleteWhere';

export class ProjectRepository implements IProjectRepository {
  private client: PrismaClient;

  constructor(client?: PrismaClient) {
    this.client = client || prisma;
  }

  async create(data: Prisma.ProjectCreateInput): Promise<Project> {
    return this.client.project.create({ data });
  }

  async findAll(): Promise<Project[]> {
    return this.client.project.findMany({
      where: { ...mongoSoftDeleteActiveWhere },
      orderBy: [{ createdAt: 'desc' }, { name: 'asc' }],
    });
  }

  async findById(id: string): Promise<Project | null> {
    const project = await this.client.project.findUnique({ where: { id } });
    return project && !project.deletedAt ? project : null;
  }

  async findByIds(ids: string[]): Promise<Project[]> {
    if (ids.length === 0) {
      return [];
    }
    return this.client.project.findMany({
      where: {
        id: { in: ids },
        ...mongoSoftDeleteActiveWhere,
      },
    });
  }

  async countActive(): Promise<number> {
    return this.client.project.count({
      where: { ...mongoSoftDeleteActiveWhere },
    });
  }

  async findUnique(args: { where: { id: string } }): Promise<Project | null> {
    return this.client.project.findUnique(args);
  }

  async updateById(id: string, update: Prisma.ProjectUpdateInput): Promise<Project> {
    return this.client.project.update({ where: { id }, data: update });
  }

  async deleteById(id: string): Promise<Project> {
    return this.client.project.update({
      where: { id },
      data: { deletedAt: new Date() }
    });
  }

  async findDeleted(): Promise<Project[]> {
    return this.client.project.findMany({
      where: { ...mongoSoftDeleteDeletedWhere },
      orderBy: { deletedAt: 'desc' },
    });
  }

  async restoreById(id: string): Promise<Project> {
    return this.client.project.update({
      where: { id },
      data: { deletedAt: null }
    });
  }
}
