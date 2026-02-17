import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '@/database/prisma.service';

@Injectable()
export class CompanyAccessGuard implements CanActivate {
  constructor(private prisma: PrismaService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    const companyId = request.params.id || request.params.companyId;

    if (!companyId) {
      return true; // Laisser passer si pas de companyId
    }

    const access = await this.prisma.companyUser.findUnique({
      where: {
        userId_companyId: {
          userId: user.id,
          companyId,
        },
      },
    });

    if (!access) {
      throw new ForbiddenException('Access denied to this company');
    }

    // Ajouter le rôle dans la requête pour usage ultérieur
    request.userCompanyRole = access.role;

    return true;
  }
}