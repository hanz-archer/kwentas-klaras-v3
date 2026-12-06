import { prisma } from '../../lib/prisma';
import type { Prisma, PrismaClient, User } from '@prisma/client';
import { IUserRepository } from '../../interfaces/repositories/IUserRepository';
import {
  mongoSoftDeleteActiveWhere,
  mongoSoftDeleteDeletedWhere,
} from '../../utils/mongo/softDeleteWhere';

const activeUserProfileWhere: Prisma.UserWhereInput = {
  ...mongoSoftDeleteActiveWhere,
  firebaseId: { not: null },
  firstName: { not: null },
  lastName: { not: null },
  username: { not: null },
  email: { not: null },
  department: { not: null },
};

export class UserRepository implements IUserRepository {
  private client: PrismaClient;

  constructor(client?: PrismaClient) {
    this.client = client || prisma;
  }

  async create(data: Prisma.UserCreateInput): Promise<User> {
    return this.client.user.create({ data });
  }

  async findAll(): Promise<User[]> {
    return this.client.user.findMany({
      where: { ...activeUserProfileWhere },
      orderBy: { createdAt: 'desc' },
    });
  }

  async countActive(): Promise<number> {
    return this.client.user.count({
      where: { ...activeUserProfileWhere },
    });
  }

  async findDeleted(): Promise<User[]> {
    return this.client.user.findMany({
      where: { ...mongoSoftDeleteDeletedWhere },
      orderBy: { deletedAt: 'desc' },
    });
  }

  async restoreById(id: string): Promise<User> {
    return this.client.user.update({
      where: { id },
      data: { deletedAt: null }
    });
  }

  async findById(id: string): Promise<User | null> {
    const user = await this.client.user.findUnique({ where: { id } });
    return user && !user.deletedAt ? user : null;
  }

  async updateById(id: string, update: Prisma.UserUpdateInput): Promise<User> {
    return this.client.user.update({ where: { id }, data: update });
  }

  async deleteById(id: string): Promise<User> {
    return this.client.user.update({
      where: { id },
      data: { deletedAt: new Date() }
    });
  }

  async findByFirebaseId(firebaseId: string): Promise<User | null> {
    const user = await this.client.user.findUnique({ where: { firebaseId } });
    return user && !user.deletedAt ? user : null;
  }

  async findByFirebaseIdForAuth(firebaseId: string): Promise<User | null> {
    return this.client.user.findUnique({ 
      where: { firebaseId }
    });
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.client.user.findUnique({ where: { email } });
    return user && !user.deletedAt ? user : null;
  }

  async findByUsername(username: string): Promise<User | null> {
    const user = await this.client.user.findUnique({ where: { username } });
    return user && !user.deletedAt ? user : null;
  }

  async findAllIncludingNullFirebaseId(): Promise<User[]> {
    const users = await this.client.user.findMany();
    const activeUsers = users.filter(user => !user.deletedAt);
    return activeUsers.sort((a, b) => {
      const aTime = a.createdAt?.getTime() ?? 0;
      const bTime = b.createdAt?.getTime() ?? 0;
      return bTime - aTime;
    });
  }
}

