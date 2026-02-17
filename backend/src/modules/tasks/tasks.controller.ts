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
import { TasksService } from './tasks.service';
import { CreateTaskDto } from './dto/create-task.dto';
import { UpdateTaskDto } from './dto/update-task.dto';
import { AssignUserDto } from './dto/assign-user.dto';
import { ChangeStatusDto } from './dto/change-status.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { TaskStatus, TaskPriority } from '@prisma/client';

@ApiTags('Tasks')
@Controller('tasks')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class TasksController {
  constructor(private readonly tasksService: TasksService) {}

  // ═══════════════════════════════════════════════════════════════
  // CRUD Principal
  // ═══════════════════════════════════════════════════════════════

  @Post()
  @ApiOperation({ summary: 'Créer une tâche' })
  @ApiResponse({ status: 201, description: 'Tâche créée avec succès' })
  create(
    @Body() dto: CreateTaskDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.tasksService.create(dto, userId);
  }

  @Get('me')
  @ApiOperation({ summary: 'Mes tâches assignées' })
  @ApiResponse({ status: 200, description: 'Liste de mes tâches' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, enum: TaskStatus })
  findAllForMe(
    @CurrentUser('id') userId: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('status') status?: TaskStatus,
  ) {
    return this.tasksService.findAllForUser(
      userId,
      Number(page) || 1,
      Number(limit) || 10,
      status,
    );
  }

  @Get('project/:projectId')
  @ApiOperation({ summary: 'Tâches d un projet' })
  @ApiResponse({ status: 200, description: 'Liste des tâches' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'status', required: false, enum: TaskStatus })
  @ApiQuery({ name: 'priority', required: false, enum: TaskPriority })
  @ApiQuery({ name: 'assigneeId', required: false, type: String })
  findAllByProject(
    @Param('projectId') projectId: string,
    @CurrentUser('id') userId: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('status') status?: TaskStatus,
    @Query('priority') priority?: TaskPriority,
    @Query('assigneeId') assigneeId?: string,
  ) {
    return this.tasksService.findAllByProject(
      projectId,
      userId,
      Number(page) || 1,
      Number(limit) || 10,
      { status, priority, assigneeId },
    );
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détails d une tâche' })
  @ApiResponse({ status: 200, description: 'Tâche avec commentaires' })
  findOne(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.tasksService.findOne(id, userId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Mettre à jour une tâche' })
  @ApiResponse({ status: 200, description: 'Tâche mise à jour' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateTaskDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.tasksService.update(id, dto, userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une tâche' })
  @ApiResponse({ status: 200, description: 'Tâche supprimée' })
  @ApiResponse({ status: 403, description: 'Droit manager requis' })
  remove(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.tasksService.remove(id, userId);
  }

  // ═══════════════════════════════════════════════════════════════
  // Changement de statut rapide
  // ═══════════════════════════════════════════════════════════════

  @Patch(':id/status')
  @ApiOperation({ summary: 'Changer le statut d une tâche' })
  @ApiResponse({ status: 200, description: 'Statut mis à jour' })
  changeStatus(
    @Param('id') id: string,
    @Body() dto: ChangeStatusDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.tasksService.changeStatus(id, dto.status, userId);
  }

  // ═══════════════════════════════════════════════════════════════
  // Gestion des Assignees
  // ═══════════════════════════════════════════════════════════════

  @Post(':id/assignees')
  @ApiOperation({ summary: 'Assigner des utilisateurs' })
  @ApiResponse({ status: 201, description: 'Utilisateurs assignés' })
  assignUsers(
    @Param('id') id: string,
    @Body() dto: AssignUserDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.tasksService.assignUsers(id, dto.userIds, userId);
  }

  @Delete(':id/assignees/:assigneeId')
  @ApiOperation({ summary: 'Retirer un assignee' })
  @ApiResponse({ status: 200, description: 'Assignee retiré' })
  unassignUser(
    @Param('id') taskId: string,
    @Param('assigneeId') assigneeId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.tasksService.unassignUser(taskId, assigneeId, userId);
  }

  @Get(':id/assignees')
  @ApiOperation({ summary: 'Liste des assignees' })
  @ApiResponse({ status: 200, description: 'Assignees retournés' })
  getAssignees(@Param('id') id: string) {
    return this.tasksService.getAssignees(id);
  }
}
