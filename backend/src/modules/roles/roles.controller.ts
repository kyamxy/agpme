import {
  Controller,
  Get,
  Param,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { RolesService } from './roles.service';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { Role } from '@prisma/client';

@ApiTags('Roles')
@Controller('roles')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class RolesController {
  constructor(private readonly rolesService: RolesService) {}

  @Get()
  @ApiOperation({ summary: 'Liste de tous les rôles disponibles' })
  @ApiResponse({ status: 200, description: 'Rôles avec permissions' })
  getRoles() {
    return this.rolesService.getRoles();
  }

  @Get('me')
  @ApiOperation({ summary: 'Mes rôles dans toutes mes entreprises' })
  @ApiResponse({ status: 200, description: 'Mes rôles retournés' })
  getUserRoles(@CurrentUser('id') userId: string) {
    return this.rolesService.getUserRoles(userId);
  }

  @Get('company/:companyId')
  @ApiOperation({ summary: 'Mon rôle dans une entreprise' })
  @ApiResponse({ status: 200, description: 'Rôle retourné' })
  getUserCompanyRole(
    @Param('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.rolesService.getUserCompanyRole(userId, companyId);
  }

  @Get(':roleName')
  @ApiOperation({ summary: 'Détails d un rôle spécifique' })
  @ApiResponse({ status: 200, description: 'Détails du rôle' })
  getRole(@Param('roleName') roleName: string) {
    return this.rolesService.getRole(roleName as Role);
  }
}
