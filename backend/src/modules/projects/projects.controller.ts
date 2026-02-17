import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { ProjectsService } from './projects.service';
import { CreateProjectDto } from './dto/create-project.dto';
import { UpdateProjectDto } from './dto/update-project.dto';
import { AddMemberDto } from './dto/add-member.dto';
import { UpdateMemberRoleDto } from './dto/update-member-role.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { CurrentUser } from '@/common/decorators/current-user.decorator';

@ApiTags('Projects')
@Controller('projects')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) {}

  // ═══════════════════════════════════════════════════════════════
  // CRUD Principal
  // ═══════════════════════════════════════════════════════════════

  @Post()
  @ApiOperation({ summary: 'Créer un projet' })
  @ApiResponse({ status: 201, description: 'Projet créé avec succès' })
  @ApiResponse({ status: 403, description: 'Accès refusé à l entreprise' })
  create(
    @Body() dto: CreateProjectDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.projectsService.create(dto, userId);
  }

  @Get('me')
  @ApiOperation({ summary: 'Mes projets (où je suis membre)' })
  @ApiResponse({ status: 200, description: 'Liste de mes projets' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  findAllForMe(
    @CurrentUser('id') userId: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
  ) {
    return this.projectsService.findAllForUser(
      userId,
      Number(page) || 1,
      Number(limit) || 10,
    );
  }

  @Get('company/:companyId')
  @ApiOperation({ summary: 'Projets d une entreprise' })
  @ApiResponse({ status: 200, description: 'Liste des projets' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, type: String })
  findAllByCompany(
    @Param('companyId') companyId: string,
    @CurrentUser('id') userId: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('status') status?: string,
  ) {
    return this.projectsService.findAllByCompany(
      companyId,
      userId,
      Number(page) || 1,
      Number(limit) || 10,
      status,
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détails d un projet' })
  @ApiResponse({ status: 200, description: 'Projet avec détails complets' })
  @ApiResponse({ status: 403, description: 'Pas membre du projet' })
  findOne(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.projectsService.findOne(id, userId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour un projet' })
  @ApiResponse({ status: 200, description: 'Projet mis à jour' })
  @ApiResponse({ status: 403, description: 'Droit manager requis' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateProjectDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.projectsService.update(id, dto, userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer un projet' })
  @ApiResponse({ status: 200, description: 'Projet supprimé' })
  @ApiResponse({ status: 403, description: 'Droit manager requis' })
  remove(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.projectsService.remove(id, userId);
  }

  // ═══════════════════════════════════════════════════════════════
  // Gestion des Membres
  // ═══════════════════════════════════════════════════════════════

  @Get(':id/members')
  @ApiOperation({ summary: 'Membres d un projet' })
  @ApiResponse({ status: 200, description: 'Liste des membres' })
  getMembers(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.projectsService.getMembers(id, userId);
  }

  @Post(':id/members')
  @ApiOperation({ summary: 'Ajouter un membre au projet' })
  @ApiResponse({ status: 201, description: 'Membre ajouté' })
  @ApiResponse({ status: 403, description: 'Droit manager requis' })
  addMember(
    @Param('id') id: string,
    @Body() dto: AddMemberDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.projectsService.addMember(id, dto, userId);
  }

  @Delete(':id/members/:memberId')
  @ApiOperation({ summary: 'Retirer un membre du projet' })
  @ApiResponse({ status: 200, description: 'Membre retiré' })
  @ApiResponse({ status: 403, description: 'Droit manager requis' })
  removeMember(
    @Param('id') projectId: string,
    @Param('memberId') memberId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.projectsService.removeMember(projectId, memberId, userId);
  }

  @Patch(':id/members/:memberId/role')
  @ApiOperation({ summary: 'Changer le rôle d un membre' })
  @ApiResponse({ status: 200, description: 'Rôle mis à jour' })
  @ApiResponse({ status: 403, description: 'Droit manager requis' })
  updateMemberRole(
    @Param('id') projectId: string,
    @Param('memberId') memberId: string,
    @Body() dto: UpdateMemberRoleDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.projectsService.updateMemberRole(
      projectId,
      memberId,
      dto,
      userId,
    );
  }
}