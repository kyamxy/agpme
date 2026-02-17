import { Injectable, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '@/database/prisma.service';
import { TaskStatus, TaskPriority } from '@prisma/client';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  // ═══════════════════════════════════════════════════════════════
  // Statistiques de l entreprise
  // ═══════════════════════════════════════════════════════════════

  /**
   * Obtenir les statistiques globales d'une entreprise
   */
  async getCompanyStats(companyId: string, userId: string) {
    // Vérifier l'accès à l'entreprise
    await this.checkUserCompanyAccess(userId, companyId);

    const [
      totalUsers,
      totalProjects,
      totalTasks,
      completedTasks,
      tasksByStatus,
      tasksByPriority,
      recentProjects,
      recentTasks,
    ] = await Promise.all([
      // Nombre total d'utilisateurs
      this.prisma.companyUser.count({ where: { companyId } }),

      // Nombre total de projets
      this.prisma.project.count({ where: { companyId } }),

      // Nombre total de tâches
      this.prisma.task.count({
        where: { project: { companyId } },
      }),

      // Nombre de tâches complétées
      this.prisma.task.count({
        where: {
          project: { companyId },
          status: TaskStatus.DONE,
        },
      }),

      // Tâches groupées par statut
      this.prisma.task.groupBy({
        by: ['status'],
        where: { project: { companyId } },
        _count: { id: true },
      }),

      // Tâches groupées par priorité
      this.prisma.task.groupBy({
        by: ['priority'],
        where: { project: { companyId } },
        _count: { id: true },
      }),

      // 5 derniers projets
      this.prisma.project.findMany({
        where: { companyId },
        include: {
          creator: {
            select: { id: true, firstName: true, lastName: true, avatar: true },
          },
          _count: {
            select: { tasks: true, members: true },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),

      // 10 dernières tâches
      this.prisma.task.findMany({
        where: { project: { companyId } },
        include: {
          project: {
            select: { id: true, name: true },
          },
          creator: {
            select: { id: true, firstName: true, lastName: true, avatar: true },
          },
          assignees: {
            include: {
              user: {
                select: { id: true, firstName: true, lastName: true, avatar: true },
              },
            },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 10,
      }),
    ]);

    // Tâches en retard (dueDate passée et pas DONE)
    const overdueTasks = await this.prisma.task.count({
      where: {
        project: { companyId },
        status: { not: TaskStatus.DONE },
        dueDate: { lt: new Date() },
      },
    });

    return {
      overview: {
        totalUsers,
        totalProjects,
        totalTasks,
        completedTasks,
        overdueTasks,
        completionRate:
          totalTasks > 0
            ? Math.round((completedTasks / totalTasks) * 100)
            : 0,
      },
      tasksByStatus: this.formatGroupBy<TaskStatus>(tasksByStatus, 'status'),
      tasksByPriority: this.formatGroupBy<TaskPriority>(tasksByPriority, 'priority'),
      recentProjects: recentProjects.map((p) => ({
        id: p.id,
        name: p.name,
        status: p.status,
        createdAt: p.createdAt,
        creator: p.creator,
        stats: {
          tasksCount: p._count.tasks,
          membersCount: p._count.members,
        },
      })),
      recentTasks,
    };
  }

  // ═══════════════════════════════════════════════════════════════
  // Statistiques du projet
  // ═══════════════════════════════════════════════════════════════

  /**
   * Obtenir les statistiques d'un projet
   */
  async getProjectStats(projectId: string, userId: string) {
    // Vérifier l'accès au projet
    const member = await this.prisma.projectMember.findUnique({
      where: {
        projectId_userId: { projectId, userId },
      },
    });

    if (!member) {
      throw new ForbiddenException('Access denied to this project');
    }

    const project = await this.prisma.project.findUnique({
      where: { id: projectId },
      include: {
        company: {
          select: { id: true, name: true },
        },
        creator: {
          select: { id: true, firstName: true, lastName: true },
        },
        members: {
          include: {
            user: {
              select: { id: true, firstName: true, lastName: true, avatar: true },
            },
          },
        },
      },
    });

    const [
      totalTasks,
      tasksByStatus,
      tasksByPriority,
      tasksByAssignee,
      overdueTasks,
      completedTasksThisWeek,
    ] = await Promise.all([
      this.prisma.task.count({ where: { projectId } }),

      this.prisma.task.groupBy({
        by: ['status'],
        where: { projectId },
        _count: { id: true },
      }),

      this.prisma.task.groupBy({
        by: ['priority'],
        where: { projectId },
        _count: { id: true },
      }),

      // Tâches par assignee
      this.prisma.taskAssignee.groupBy({
        by: ['userId'],
        where: { task: { projectId } },
        _count: { id: true },
      }),

      // Tâches en retard
      this.prisma.task.count({
        where: {
          projectId,
          status: { not: TaskStatus.DONE },
          dueDate: { lt: new Date() },
        },
      }),

      // Tâches complétées cette semaine
      this.prisma.task.count({
        where: {
          projectId,
          status: TaskStatus.DONE,
          completedAt: {
            gte: this.getStartOfWeek(),
          },
        },
      }),
    ]);

    // Enrichir les données des assignees avec les noms
    const assigneeStats = await Promise.all(
      tasksByAssignee.map(async (a) => {
        const user = await this.prisma.user.findUnique({
          where: { id: a.userId },
          select: { id: true, firstName: true, lastName: true, avatar: true },
        });
        return {
          user,
          tasksCount: a._count.id,
        };
      }),
    );

    return {
      project: {
        id: project!.id,
        name: project!.name,
        status: project!.status,
        startDate: project!.startDate,
        endDate: project!.endDate,
        company: project!.company,
        creator: project!.creator,
        members: project!.members.map((m) => ({
          ...m.user,
          role: m.role,
        })),
      },
      overview: {
        totalTasks,
        overdueTasks,
        completedTasksThisWeek,
        completionRate:
          totalTasks > 0
            ? Math.round(
                ((this.formatGroupBy<TaskStatus>(tasksByStatus, 'status')[
                  'DONE'
                ] as number) /
                  totalTasks) *
                  100,
              )
            : 0,
      },
      tasksByStatus: this.formatGroupBy<TaskStatus>(tasksByStatus, 'status'),
      tasksByPriority: this.formatGroupBy<TaskPriority>(tasksByPriority, 'priority'),
      assigneeStats,
    };
  }

  // ═══════════════════════════════════════════════════════════════
  // Statistiques personnelles de l utilisateur
  // ═══════════════════════════════════════════════════════════════

  /**
   * Obtenir le tableau de bord personnel de l utilisateur
   */
  async getUserDashboard(userId: string) {
    const [
      myCompanies,
      myProjects,
      myTasks,
      myTasksByStatus,
      myOverdueTasks,
      myCompletedThisWeek,
      recentActivity,
    ] = await Promise.all([
      // Mes entreprises
      this.prisma.companyUser.findMany({
        where: { userId },
        include: {
          company: {
            select: { id: true, name: true, logo: true },
          },
        },
      }),

      // Mes projets
      this.prisma.projectMember.findMany({
        where: { userId },
        include: {
          project: {
            select: { id: true, name: true, status: true, company: { select: { id: true, name: true } } },
          },
        },
      }),

      // Mes tâches assignées
      this.prisma.taskAssignee.count({
        where: { userId },
      }),

      // Mes tâches par statut
      this.prisma.task.groupBy({
        by: ['status'],
        where: {
          assignees: { some: { userId } },
        },
        _count: { id: true },
      }),

      // Mes tâches en retard
      this.prisma.task.count({
        where: {
          assignees: { some: { userId } },
          status: { not: TaskStatus.DONE },
          dueDate: { lt: new Date() },
        },
      }),

      // Mes tâches complétées cette semaine
      this.prisma.task.count({
        where: {
          assignees: { some: { userId } },
          status: TaskStatus.DONE,
          completedAt: { gte: this.getStartOfWeek() },
        },
      }),

      // Activité récente (mes derniers commentaires + tâches modifiées)
      this.prisma.comment.findMany({
        where: { userId },
        include: {
          task: {
            select: { id: true, title: true, project: { select: { id: true, name: true } } },
          },
        },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
    ]);

    return {
      overview: {
        companiesCount: myCompanies.length,
        projectsCount: myProjects.length,
        totalTasks: myTasks,
        overdueTasks: myOverdueTasks,
        completedThisWeek: myCompletedThisWeek,
      },
      companies: myCompanies.map((cu) => cu.company),
      projects: myProjects.map((pm) => pm.project),
      tasksByStatus: this.formatGroupBy<TaskStatus>(myTasksByStatus, 'status'),
      recentActivity: recentActivity.map((c) => ({
        type: 'comment',
        id: c.id,
        taskId: c.task.id,
        taskTitle: c.task.title,
        projectName: c.task.project.name,
        createdAt: c.createdAt,
      })),
    };
  }

  // ═══════════════════════════════════════════════════════════════
  // Helpers
  // ═══════════════════════════════════════════════════════════════

  /**
   * Vérifier l'accès à une entreprise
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
   * Formater le résultat d'un groupBy en objet lisible
   */
  private formatGroupBy<T>(
    results: Array<{ _count: { id: number } } & Record<string, any>>,
    key: string,
  ): Record<string, number> {
    const formatted: Record<string, number> = {};
    for (const item of results) {
      formatted[item[key] as string] = item._count.id;
    }
    return formatted;
  }

  /**
   * Obtenir le début de la semaine courante (lundi)
   */
  private getStartOfWeek(): Date {
    const now = new Date();
    const day = now.getDay(); // 0 = dimanche, 1 = lundi, etc.
    const diff = now.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(now.setDate(diff));
    monday.setHours(0, 0, 0, 0);
    return monday;
  }
}
