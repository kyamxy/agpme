import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from '@/database/prisma.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { AssignUserDto } from './dto/assign-user.dto';
import { TaskStatus, TaskPriority } from '@prisma/client';

@Injectable()
export class TasksService {
  constructor(private prisma: PrismaService) {}

  // ═══════════════════════════════════════════════════════════════
  // CRUD Principal
  // ═══════════════════════════════════════════════════════════════

  /**
   * Créer une tâche dans un projet
   */
  async create(dto: CreateTaskDto, userId: string) {
    // Vérifier que l'utilisateur est membre du projet
    await this.checkUserProjectAccess(userId, dto.projectId);

    const task = await this.prisma.task.create({
      data: {
        title: dto.title,
        description: dto.description,
        projectId: dto.projectId,
        createdBy: userId,
        status: dto.status || TaskStatus.TODO,
        priority: dto.priority || TaskPriority.MEDIUM,
        dueDate: dto.dueDate ? new Date(dto.dueDate) : null,
      },
      include: {
        creator: {
          select: { id: true, email: true, firstName: true, lastName: true },
        },
        project: {
          select: { id: true, name: true },
        },
        assignees: {
          include: {
            user: {
              select: { id: true, email: true, firstName: true, lastName: true, avatar: true },
            },
          },
        },
      },
    });

    // Si des assignees sont fournis dans le DTO, les ajouter
    if (dto.assigneeIds && dto.assigneeIds.length > 0) {
      await this.assignUsers(task.id, dto.assigneeIds, userId);
    }

    return task;
  }

  /**
   * Lister les tâches d'un projet
   */
  async findAllByProject(
    projectId: string,
    userId: string,
    page: number = 1,
    limit: number = 10,
    filters?: {
      status?: TaskStatus;
      priority?: TaskPriority;
      assigneeId?: string;
    },
  ) {
    // Vérifier l'accès au projet
    await this.checkUserProjectAccess(userId, projectId);

    const skip = (page - 1) * limit;

    const whereClause: any = { projectId };

    if (filters?.status) whereClause.status = filters.status;
    if (filters?.priority) whereClause.priority = filters.priority;
    if (filters?.assigneeId) {
      whereClause.assignees = {
        some: { userId: filters.assigneeId },
      };
    }

    const [tasks, total] = await Promise.all([
      this.prisma.task.findMany({
        where: whereClause,
        skip,
        take: limit,
        include: {
          creator: {
            select: { id: true, email: true, firstName: true, lastName: true },
          },
          assignees: {
            include: {
              user: {
                select: { id: true, email: true, firstName: true, lastName: true, avatar: true },
              },
            },
          },
          _count: {
            select: { comments: true },
          },
        },
        orderBy: [
          { priority: 'desc' },
          { createdAt: 'desc' },
        ],
      }),
      this.prisma.task.count({ where: whereClause }),
    ]);

    return {
      data: tasks.map((t) => ({
        ...t,
        commentsCount: t._count.comments,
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
   * Lister les tâches assignées à un utilisateur
   */
  async findAllForUser(
    userId: string,
    page: number = 1,
    limit: number = 10,
    status?: TaskStatus,
  ) {
    const skip = (page - 1) * limit;

    const whereClause: any = {
      assignees: {
        some: { userId },
      },
    };

    if (status) whereClause.status = status;

    const [tasks, total] = await Promise.all([
      this.prisma.task.findMany({
        where: whereClause,
        skip,
        take: limit,
        include: {
          project: {
            select: { id: true, name: true },
          },
          creator: {
            select: { id: true, email: true, firstName: true, lastName: true },
          },
          assignees: {
            include: {
              user: {
                select: { id: true, email: true, firstName: true, lastName: true, avatar: true },
              },
            },
          },
        },
        orderBy: [
          { priority: 'desc' },
          { createdAt: 'desc' },
        ],
      }),
      this.prisma.task.count({ where: whereClause }),
    ]);

    return {
      data: tasks,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }

  /**
   * Obtenir une tâche par ID
   */
  async findOne(taskId: string, userId: string) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
      include: {
        project: {
          select: { id: true, name: true, companyId: true },
        },
        creator: {
          select: { id: true, email: true, firstName: true, lastName: true },
        },
        assignees: {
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
        comments: {
          include: {
            user: {
              select: { id: true, email: true, firstName: true, lastName: true, avatar: true },
            },
          },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // Vérifier l'accès via le projet
    await this.checkUserProjectAccess(userId, task.projectId);

    return task;
  }

  /**
   * Mettre à jour une tâche
   */
  async update(taskId: string, dto: UpdateTaskDto, userId: string) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // Vérifier l'accès au projet
    await this.checkUserProjectAccess(userId, task.projectId);

    const updateData: any = {};

    if (dto.title) updateData.title = dto.title;
    if (dto.description !== undefined) updateData.description = dto.description;
    if (dto.status) {
      updateData.status = dto.status;
      // Si la tâche est marquée comme DONE, enregistrer la date
      if (dto.status === TaskStatus.DONE) {
        updateData.completedAt = new Date();
      } else {
        updateData.completedAt = null;
      }
    }
    if (dto.priority) updateData.priority = dto.priority;
    if (dto.dueDate !== undefined) {
      updateData.dueDate = dto.dueDate ? new Date(dto.dueDate) : null;
    }

    return this.prisma.task.update({
      where: { id: taskId },
      data: updateData,
      include: {
        creator: {
          select: { id: true, email: true, firstName: true, lastName: true },
        },
        assignees: {
          include: {
            user: {
              select: { id: true, email: true, firstName: true, lastName: true, avatar: true },
            },
          },
        },
      },
    });
  }

  /**
   * Supprimer une tâche
   */
  async remove(taskId: string, userId: string) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // Vérifier que l'utilisateur est manager du projet
    await this.checkUserIsProjectManager(userId, task.projectId);

    await this.prisma.task.delete({
      where: { id: taskId },
    });

    return { message: 'Task deleted successfully' };
  }

  // ═══════════════════════════════════════════════════════════════
  // Gestion des Assignees
  // ═══════════════════════════════════════════════════════════════

  /**
   * Assigner des utilisateurs à une tâche
   */
  async assignUsers(taskId: string, userIds: string[], requestUserId: string) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // Vérifier l'accès au projet
    await this.checkUserProjectAccess(requestUserId, task.projectId);

    const results = [];

    for (const userId of userIds) {
      // Vérifier que l'utilisateur existe
      const user = await this.prisma.user.findUnique({
        where: { id: userId },
      });
      if (!user) {
        throw new NotFoundException(`User ${userId} not found`);
      }

      // Vérifier que l'utilisateur est membre du projet
      const isMember = await this.prisma.projectMember.findUnique({
        where: {
          projectId_userId: { projectId: task.projectId, userId },
        },
      });
      if (!isMember) {
        throw new BadRequestException(
          `User ${userId} is not a member of this project`,
        );
      }

      // Vérifier s'il n'est pas déjà assigné
      const existing = await this.prisma.taskAssignee.findUnique({
        where: {
          taskId_userId: { taskId, userId },
        },
      });

      if (!existing) {
        const assignee = await this.prisma.taskAssignee.create({
          data: { taskId, userId },
          include: {
            user: {
              select: { id: true, email: true, firstName: true, lastName: true, avatar: true },
            },
          },
        });
        results.push(assignee);
      }
    }

    return results;
  }

  /**
   * Retirer un utilisateur d'une tâche
   */
  async unassignUser(taskId: string, userId: string, requestUserId: string) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    // Vérifier l'accès au projet
    await this.checkUserProjectAccess(requestUserId, task.projectId);

    const assignee = await this.prisma.taskAssignee.findUnique({
      where: {
        taskId_userId: { taskId, userId },
      },
    });

    if (!assignee) {
      throw new NotFoundException('User is not assigned to this task');
    }

    await this.prisma.taskAssignee.delete({
      where: {
        taskId_userId: { taskId, userId },
      },
    });

    return { message: 'User unassigned from task' };
  }

  /**
   * Obtenir les assignees d'une tâche
   */
  async getAssignees(taskId: string) {
    const assignees = await this.prisma.taskAssignee.findMany({
      where: { taskId },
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
    });

    return assignees.map((a) => ({
      ...a.user,
      assignedAt: a.assignedAt,
    }));
  }

  // ═══════════════════════════════════════════════════════════════
  // Changement rapide de statut
  // ═══════════════════════════════════════════════════════════════

  /**
   * Changer le statut d'une tâche rapidement
   */
  async changeStatus(taskId: string, status: TaskStatus, userId: string) {
    const task = await this.prisma.task.findUnique({
      where: { id: taskId },
    });

    if (!task) {
      throw new NotFoundException('Task not found');
    }

    await this.checkUserProjectAccess(userId, task.projectId);

    const updateData: any = { status };

    if (status === TaskStatus.DONE) {
      updateData.completedAt = new Date();
    } else if (task.status === TaskStatus.DONE) {
      // Si on revient de DONE, on retire la date de complétion
      updateData.completedAt = null;
    }

    return this.prisma.task.update({
      where: { id: taskId },
      data: updateData,
      include: {
        creator: {
          select: { id: true, email: true, firstName: true, lastName: true },
        },
        assignees: {
          include: {
            user: {
              select: { id: true, email: true, firstName: true, lastName: true, avatar: true },
            },
          },
        },
      },
    });
  }

  // ═══════════════════════════════════════════════════════════════
  // Helpers
  // ═══════════════════════════════════════════════════════════════

  /**
   * Vérifier que l'utilisateur est membre d'un projet
   */
  private async checkUserProjectAccess(userId: string, projectId: string) {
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
}
