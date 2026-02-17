import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '@/database/prisma.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { AssignUserDto } from './dto/assign-user.dto';
import { Role } from '@prisma/client';

@Injectable()
export class CompaniesService {
  constructor(private prisma: PrismaService) {}

  /**
   * Créer une entreprise
   */
  async create(dto: CreateCompanyDto, creatorId: string) {
    const company = await this.prisma.company.create({
      data: {
        name: dto.name,
        description: dto.description,
        logo: dto.logo,
      },
    });

    // Ajouter le créateur comme admin de l'entreprise
    await this.prisma.companyUser.create({
      data: {
        companyId: company.id,
        userId: creatorId,
        role: Role.COMPANY_ADMIN,
      },
    });

    return company;
  }

  /**
   * Trouver toutes les entreprises d'un utilisateur
   */
  async findAllForUser(userId: string) {
    const companyUsers = await this.prisma.companyUser.findMany({
      where: { userId },
      include: {
        company: {
          include: {
            _count: {
              select: {
                users: true,
                projects: true,
              },
            },
          },
        },
      },
      orderBy: {
        joinedAt: 'desc',
      },
    });

    return companyUsers.map((cu) => ({
      ...cu.company,
      role: cu.role,
      joinedAt: cu.joinedAt,
      stats: {
        usersCount: cu.company._count.users,
        projectsCount: cu.company._count.projects,
      },
    }));
  }

  /**
   * Trouver une entreprise par ID
   */
  async findOne(id: string, userId: string) {
    // Vérifier que l'utilisateur appartient à l'entreprise
    await this.checkUserAccess(userId, id);

    const company = await this.prisma.company.findUnique({
      where: { id },
      include: {
        users: {
          include: {
            user: {
              select: {
                id: true,
                email: true,
                firstName: true,
                lastName: true,
                avatar: true,
              },
            },
          },
        },
        projects: {
          select: {
            id: true,
            name: true,
            status: true,
          },
        },
        _count: {
          select: {
            users: true,
            projects: true,
          },
        },
      },
    });

    if (!company) {
      throw new NotFoundException('Company not found');
    }

    return {
      ...company,
      members: company.users.map((cu) => ({
        ...cu.user,
        role: cu.role,
        joinedAt: cu.joinedAt,
      })),
      stats: {
        usersCount: company._count.users,
        projectsCount: company._count.projects,
      },
    };
  }

  /**
   * Mettre à jour une entreprise
   */
  async update(id: string, dto: UpdateCompanyDto, userId: string) {
    // Vérifier que l'utilisateur est admin de l'entreprise
    await this.checkUserIsAdmin(userId, id);

    return this.prisma.company.update({
      where: { id },
      data: dto,
    });
  }

  /**
   * Supprimer une entreprise
   */
  async remove(id: string, userId: string) {
    // Vérifier que l'utilisateur est admin de l'entreprise
    await this.checkUserIsAdmin(userId, id);

    await this.prisma.company.delete({
      where: { id },
    });

    return { message: 'Company deleted successfully' };
  }

  /**
   * Assigner un utilisateur à une entreprise
   */
  async assignUser(companyId: string, dto: AssignUserDto, requestUserId: string) {
    // Vérifier que le requesteur est admin
    await this.checkUserIsAdmin(requestUserId, companyId);

    // Vérifier que l'utilisateur à assigner existe
    const user = await this.prisma.user.findUnique({
      where: { id: dto.userId },
    });

    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Vérifier si l'utilisateur n'est pas déjà dans l'entreprise
    const existing = await this.prisma.companyUser.findUnique({
      where: {
        userId_companyId: {
          userId: dto.userId,
          companyId,
        },
      },
    });

    if (existing) {
      throw new ForbiddenException('User already in company');
    }

    return this.prisma.companyUser.create({
      data: {
        companyId,
        userId: dto.userId,
        role: dto.role || Role.MEMBER,
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });
  }

  /**
   * Retirer un utilisateur d'une entreprise
   */
  async removeUser(companyId: string, userId: string, requestUserId: string) {
    // Vérifier que le requesteur est admin
    await this.checkUserIsAdmin(requestUserId, companyId);

    // Ne pas pouvoir se retirer soi-même si on est le dernier admin
    if (userId === requestUserId) {
      const adminCount = await this.prisma.companyUser.count({
        where: {
          companyId,
          role: Role.COMPANY_ADMIN,
        },
      });

      if (adminCount === 1) {
        throw new ForbiddenException('Cannot remove the last admin');
      }
    }

    await this.prisma.companyUser.delete({
      where: {
        userId_companyId: {
          userId,
          companyId,
        },
      },
    });

    return { message: 'User removed from company' };
  }

  /**
   * Changer le rôle d'un utilisateur dans une entreprise
   */
  async updateUserRole(
    companyId: string,
    userId: string,
    role: Role,
    requestUserId: string,
  ) {
    // Vérifier que le requesteur est admin
    await this.checkUserIsAdmin(requestUserId, companyId);

    return this.prisma.companyUser.update({
      where: {
        userId_companyId: {
          userId,
          companyId,
        },
      },
      data: { role },
    });
  }

  /**
   * Obtenir les membres d'une entreprise
   */
  async getMembers(companyId: string, userId: string) {
    // Vérifier l'accès
    await this.checkUserAccess(userId, companyId);

    const members = await this.prisma.companyUser.findMany({
      where: { companyId },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            avatar: true,
            isActive: true,
          },
        },
      },
      orderBy: {
        joinedAt: 'desc',
      },
    });

    return members.map((cu) => ({
      ...cu.user,
      role: cu.role,
      joinedAt: cu.joinedAt,
    }));
  }

  /**
   * Vérifier si un utilisateur a accès à une entreprise
   */
  async checkUserAccess(userId: string, companyId: string) {
    const access = await this.prisma.companyUser.findUnique({
      where: {
        userId_companyId: {
          userId,
          companyId,
        },
      },
    });

    if (!access) {
      throw new ForbiddenException('Access denied to this company');
    }

    return access;
  }

  /**
   * Vérifier si un utilisateur est admin d'une entreprise
   */
  async checkUserIsAdmin(userId: string, companyId: string) {
    const access = await this.checkUserAccess(userId, companyId);

    if (access.role !== Role.COMPANY_ADMIN && access.role !== Role.SUPER_ADMIN) {
      throw new ForbiddenException('Admin access required');
    }

    return access;
  }

  /**
   * Obtenir le rôle d'un utilisateur dans une entreprise
   */
  async getUserRole(userId: string, companyId: string): Promise<Role | null> {
    const companyUser = await this.prisma.companyUser.findUnique({
      where: {
        userId_companyId: {
          userId,
          companyId,
        },
      },
    });

    return companyUser?.role || null;
  }
}