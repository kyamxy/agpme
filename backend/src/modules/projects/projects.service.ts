import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '@/database/prisma.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { AddMemberDto } from './dto/add-member.dto';
import { UpdateMemberRoleDto } from './dto/update-member-role.dto';

@Injectable()
export class ProjectsService {
  constructor(private prisma: PrismaService) {}

  // ═══════════════════════════════════════════════════════════════
  // CRUD Principal
  // ═══════════════════════════════════════════════════════════════

  /**
   * Créer un projet dans une entreprise
   */
  async create(dto: CreateProjectDto, userId: string) {
    // Vérifier que l'utilisateur appartient à l'entreprise
    await this.checkUserCompanyAccess(userId, dto.companyId);

    const project = await this.prisma.project.create({
      data: {
        name: dto.name,
        description: dto.description,
        companyId: dto.companyId,
        createdBy: userId,
        startDate: dto.startDate ? new Date(dto.startDate) : null,
        endDate: dto.endDate ? new Date(dto.endDate) : null,
        status: dto.status || 'active',
        color: dto.color,
      },
      include: {
        creator: {
          select: { id: true, email: true, firstName: true, lastName: true },
        },
        company: {
          select: { id: true, name: true },
        },
      },
    });

    // Le créateur est automatiquement ajouté comme manager
    await this.prisma.projectMember.create({
      data: {
        projectId: project.id,
        userId: userId,
        role: 'manager',
      },
    });

    return project;
  }

  /**
   * Lister les projets d'une entreprise
   */
  async findAllByCompany(
    companyId: string,
    userId: string,
    page: number = 1,
    limit: number = 10,
    status?: string,
  ) {
    // Vérifier l'accès à l'entreprise
    await this.checkUserCompanyAccess(userId, companyId);

    const skip = (page - 1) * limit;

    const whereClause: any = { companyId };
    if (status) {
      whereClause.status = status;
    }

    const [projects, total] = await Promise.all([
      this.prisma.project.findMany({
        where: whereClause,
        skip,
        take: limit,
        include: {
          creator: {
            select: { id: true, email: true, firstName: true, lastName: true },
          },
          members: {
            include: {
              user: {
                select: { id: true, email: true, firstName: true, lastName: true, avatar: true },
              },
            },
          },
          _count: {
            select: { tasks: true, members: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.project.count({ where: whereClause }),
    ]);

    return {
      data: projects.map((p) => ({
        ...p,
        stats: {
          tasksCount: p._count.tasks,
          membersCount: p._count.members,
        },
      })),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Lister les projets où l'utilisateur est membre
   */
  async findAllForUser(userId: string, page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    const [projects, total] = await Promise.all([
      this.prisma.project.findMany({
        where: {
          members: {
            some: { userId },
          },
        },
        skip,
        take: limit,
        include: {
          company: {
            select: { id: true, name: true },
          },
          creator: {
            select: { id: true, email: true, firstName: true, lastName: true },
          },
          _count: {
            select: { tasks: true, members: true },
          },
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.project.count({
        where: {
          members: {
            some: { userId },
          },
        },
      }),
    ]);

    return {
      data: projects.map((p) => ({
        ...p,
        stats: {
          tasksCount: p._count.tasks,
          membersCount: p._count.members,
        },
      })),
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Obtenir un projet par ID
   */
  async findOne(projectId: string, userId: string) {
    // Vérifier que l'utilisateur est membre du projet
    await this.checkUserProjectAccess(userId, projectId);

    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      include: {
        company: {
          select: { id: true, name: true, logo: true },
        },
        creator: {
          select: { id: true, email: true, firstName: true, lastName: true },
        },
        members: {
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
        tasks: {
          include: {
            assignees: {
              include: {
                user: {
                  select: { id: true, email: true, firstName: true, lastName: true, avatar: true },
                },
              },
            },
          },
          orderBy: { createdAt: 'desc' },
        },
        _count: {
          select: { tasks: true, members: true },
        },
      },
    });

    if (!project) {
      throw new NotFoundException('Project not found');
    }

    return {
      ...project,
      stats: {
        tasksCount: project._count.tasks,
        membersCount: project._count.members,
        tasksByStatus: await this.getTaskStatsByProject(projectId),
      },
    };
  }

  /**
   * Mettre à jour un projet
   */
  async update(projectId: string, dto: UpdateProjectDto, userId: string) {
    // Vérifier que l'utilisateur est manager du projet
    await this.checkUserIsProjectManager(userId, projectId);

    const updateData: any = {};

    if (dto.name) updateData.name = dto.name;
    if (dto.description !== undefined) updateData.description = dto.description;
    if (dto.startDate) updateData.startDate = new Date(dto.startDate);
    if (dto.endDate) updateData.endDate = new Date(dto.endDate);
    if (dto.status) updateData.status = dto.status;
    if (dto.color) updateData.color = dto.color;

    return this.prisma.project.update({
      where: { id: projectId },
      data: updateData,
      include: {
        creator: {
          select: { id: true, email: true, firstName: true, lastName: true },
        },
        company: {
          select: { id: true, name: true },
        },
      },
    });
  }

  /**
   * Supprimer un projet
   */
  async remove(projectId: string, userId: string) {
    // Vérifier que l'utilisateur est manager du projet
    await this.checkUserIsProjectManager(userId, projectId);

    await this.prisma.project.delete({
      where: { id: projectId },
    });

    return { message: 'Project deleted successfully' };
  }

  // ═══════════════════════════════════════════════════════════════
  // Gestion des Membres
  // ═══════════════════════════════════════════════════════════════

  /**
   * Ajouter un membre au projet
   */
  async addMember(projectId: string, dto: AddMemberDto, requestUserId: string) {
    // Vérifier que le requesteur est manager
    await this.checkUserIsProjectManager(requestUserId, projectId);

    // Vérifier que l'utilisateur à ajouter existe
    const user = await this.prisma.user.findUnique({
      where: { id: dto.userId },
    });
    if (!user) {
      throw new NotFoundException('User not found');
    }

    // Vérifier que l'utilisateur n'est pas déjà membre
    const existing = await this.prisma.projectMember.findUnique({
      where: {
        projectId_userId: {
          projectId,
          userId: dto.userId,
        },
      },
    });
    if (existing) {
      throw new BadRequestException('User is already a member of this project');
    }

    // Vérifier que l'utilisateur appartient à la même entreprise
    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
    });
    await this.checkUserCompanyAccess(dto.userId, project!.companyId);

    return this.prisma.projectMember.create({
      data: {
        projectId,
        userId: dto.userId,
        role: dto.role || 'member',
      },
      include: {
        user: {
          select: { id: true, email: true, firstName: true, lastName: true, avatar: true },
        },
      },
    });
  }

  /**
   * Retirer un membre du projet
   */
  async removeMember(
    projectId: string,
    userId: string,
    requestUserId: string,
  ) {
    // Vérifier que le requesteur est manager
    await this.checkUserIsProjectManager(requestUserId, projectId);

    // Ne pas pouvoir retirer le dernier manager
    if (userId === requestUserId) {
      const managerCount = await this.prisma.projectMember.count({
        where: { projectId, role: 'manager' },
      });
      if (managerCount === 1) {
        throw new ForbiddenException('Cannot remove the last manager');
      }
    }

    const member = await this.prisma.projectMember.findUnique({
      where: {
        projectId_userId: { projectId, userId },
      },
    });

    if (!member) {
      throw new NotFoundException('Member not found in project');
    }

    await this.prisma.projectMember.delete({
      where: {
        projectId_userId: { projectId, userId },
      },
    });

    return { message: 'Member removed from project' };
  }

  /**
   * Mettre à jour le rôle d'un membre
   */
  async updateMemberRole(
    projectId: string,
    userId: string,
    dto: UpdateMemberRoleDto,
    requestUserId: string,
  ) {
    // Vérifier que le requesteur est manager
    await this.checkUserIsProjectManager(requestUserId, projectId);

    const member = await this.prisma.projectMember.findUnique({
      where: {
        projectId_userId: { projectId, userId },
      },
    });

    if (!member) {
      throw new NotFoundException('Member not found in project');
    }

    return this.prisma.projectMember.update({
      where: {
        projectId_userId: { projectId, userId },
      },
      data: { role: dto.role },
      include: {
        user: {
          select: { id: true, email: true, firstName: true, lastName: true },
        },
      },
    });
  }

  /**
   * Obtenir les membres d'un projet
   */
  async getMembers(projectId: string, userId: string) {
    await this.checkUserProjectAccess(userId, projectId);

    const members = await this.prisma.projectMember.findMany({
      where: { projectId },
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
      orderBy: { joinedAt: 'desc' },
    });

    return members.map((m) => ({
      ...m.user,
      role: m.role,
      joinedAt: m.joinedAt,
    }));
  }

  // ═══════════════════════════════════════════════════════════════
  // Helpers & Vérifications
  // ═══════════════════════════════════════════════════════════════

  /**
   * Vérifier que l'utilisateur appartient à une entreprise
   */
  private async checkUserCompanyAccess(userId: string, companyId: string) {
    const access = await this.prisma.companyUser.findUnique({
      where: {
        userId_companyId: { userId, companyId },
      },
    });

    if (!access) {
      throw new ForbiddenException('Access denied to this company');
    }

    return access;
  }

  /**
   * Vérifier que l'utilisateur est membre d'un projet
   */
  async checkUserProjectAccess(userId: string, projectId: string) {
    const member = await this.prisma.projectMember.findUnique({
      where: {
        projectId_userId: { projectId, userId },
      },
    });

    if (!member) {
      throw new ForbiddenException('Access denied to this project');
    }

    return member;
  }

  /**
   * Vérifier que l'utilisateur est manager d'un projet
   */
  private async checkUserIsProjectManager(userId: string, projectId: string) {
    const member = await this.checkUserProjectAccess(userId, projectId);

    if (member.role !== 'manager') {
      throw new ForbiddenException('Manager access required');
    }

    return member;
  }

  /**
   * Obtenir les statistiques des tâches par statut pour un projet
   */
  private async getTaskStatsByProject(projectId: string) {
    const stats = await this.prisma.task.groupBy({
      by: ['status'],
      where: { projectId },
      _count: { id: true },
    });

    return {
      TODO: stats.find((s) => s.status === 'TODO')?._count.id || 0,
      IN_PROGRESS: stats.find((s) => s.status === 'IN_PROGRESS')?._count.id || 0,
      IN_REVIEW: stats.find((s) => s.status === 'IN_REVIEW')?._count.id || 0,
      DONE: stats.find((s) => s.status === 'DONE')?._count.id || 0,
    };
  }
}