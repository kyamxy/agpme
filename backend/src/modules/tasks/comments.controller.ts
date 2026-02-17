import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
} from '@nestjs/swagger';
import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { UpdateCommentDto } from './dto/update-comment.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { CurrentUser } from '@/common/decorators/current-user.decorator';

@ApiTags('Tasks')
@Controller('tasks')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class CommentsController {
  constructor(private readonly commentsService: CommentsService) {}

  @Post(':taskId/comments')
  @ApiOperation({ summary: 'Ajouter un commentaire' })
  @ApiResponse({ status: 201, description: 'Commentaire créé' })
  create(
    @Param('taskId') taskId: string,
    @Body() dto: CreateCommentDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.commentsService.create(taskId, dto, userId);
  }

  @Get(':taskId/comments')
  @ApiOperation({ summary: 'Commentaires d une tâche' })
  @ApiResponse({ status: 200, description: 'Liste des commentaires' })
  findAllByTask(@Param('taskId') taskId: string) {
    return this.commentsService.findAllByTask(taskId);
  }

  @Patch(':taskId/comments/:commentId')
  @ApiOperation({ summary: 'Modifier un commentaire' })
  @ApiResponse({ status: 200, description: 'Commentaire modifié' })
  update(
    @Param('taskId') _taskId: string,
    @Param('commentId') commentId: string,
    @Body() dto: UpdateCommentDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.commentsService.update(commentId, dto, userId);
  }

  @Delete(':taskId/comments/:commentId')
  @ApiOperation({ summary: 'Supprimer un commentaire' })
  @ApiResponse({ status: 200, description: 'Commentaire supprimé' })
  remove(
    @Param('taskId') _taskId: string,
    @Param('commentId') commentId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.commentsService.remove(commentId, userId);
  }
}