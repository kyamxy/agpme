import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/database/prisma.service';
import { Role } from '@prisma/client';

@Injectable()
export class RolesService {
  constructor(private prisma: PrismaService) {}

  /**
   * Obtenir la liste de tous les rôles disponibles avec descriptions
   */
  getRoles() {
    return [
      {
        name: Role.SUPER_ADMIN,
        label: 'Super Administrateur',
        description: 'Accès complet à tout le système. Peut gérer toutes les entreprises.',
        permissions: [
          'read:all',
          'write:all',
          'delete:all',
          'manage:companies',
          'manage:users',
        ],
      },
      {
        name: Role.COMPANY_ADMIN,
        label: 'Administrateur Entreprise',
        description: 'Gère une entreprise, ses utilisateurs et ses projets.',
        permissions: [
          'read:company',
          'write:company',
          'delete:company',
          'manage:members',
          'manage:projects',
        ],
      },
      {
        name: Role.MANAGER,
        label: 'Manager',
        description: 'Gère les projets et les tâches dans une entreprise.',
        permissions: [
          'read:company',
          'read:projects',
          'write:projects',
          'manage:tasks',
          'manage:project-members',
        ],
      },
      {
        name: Role.MEMBER,
        label: 'Membre',
        description: 'Peut voir et contribuer aux projets où il est assigné.',
        permissions: [
          'read:company',
          'read:projects',
          'read:tasks',
          'write:tasks',
          'write:comments',
        ],
      },
    ];
  }

  /**
   * Obtenir les détails d'un rôle spécifique
   */
  getRole(roleName: Role) {
    const roles = this.getRoles();
    return roles.find((r) => r.name === roleName) || null;
  }

  /**
   * Obtenir le rôle d un utilisateur dans une entreprise
   */
  async getUserCompanyRole(userId: string, companyId: string) {
    const companyUser = await this.prisma.companyUser.findUnique({
      where: {
        userId_companyId: { userId, companyId },
      },
      include: {
        company: {
          select: { id: true, name: true },
        },
      },
    });

    if (!companyUser) {
      return null;
    }

    const roleDetails = this.getRole(companyUser.role);

    return {
      role: companyUser.role,
      roleDetails,
      company: companyUser.company,
      joinedAt: companyUser.joinedAt,
    };
  }

  /**
   * Obtenir tous les rôles de l utilisateur (dans toutes ses entreprises)
   */
  async getUserRoles(userId: string) {
    const companyUsers = await this.prisma.companyUser.findMany({
      where: { userId },
      include: {
        company: {
          select: { id: true, name: true, logo: true },
        },
      },
    });

    return companyUsers.map((cu) => ({
      company: cu.company,
      role: cu.role,
      roleDetails: this.getRole(cu.role),
      joinedAt: cu.joinedAt,
    }));
  }

  /**
   * Vérifier si un utilisateur a un rôle spécifique dans une entreprise
   */
  async hasRole(
    userId: string,
    companyId: string,
    requiredRoles: Role[],
  ): Promise<boolean> {
    const companyUser = await this.prisma.companyUser.findUnique({
      where: {
        userId_companyId: { userId, companyId },
      },
    });

    if (!companyUser) {
      return false;
    }

    return requiredRoles.includes(companyUser.role);
  }
}
