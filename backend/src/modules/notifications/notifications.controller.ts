import {
  Controller,
  Get,
  Post,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  Body,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiQuery,
} from '@nestjs/swagger';
import { NotificationsService } from './notifications.service';
import { MarkManyAsReadDto } from './dto/mark-many-as-read.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { CurrentUser } from '@/common/decorators/current-user.decorator';
import { NotificationType } from '@prisma/client';

@ApiTags('Notifications')
@Controller('notifications')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class NotificationsController {
  constructor(private readonly notificationsService: NotificationsService) {}

  // ═══════════════════════════════════════════════════════════════
  // Lecture
  // ═══════════════════════════════════════════════════════════════

  @Get()
  @ApiOperation({ summary: 'Mes notifications' })
  @ApiResponse({ status: 200, description: 'Liste des notifications' })
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiQuery({ name: 'isRead', required: false, type: Boolean })
  @ApiQuery({ name: 'type', required: false, enum: NotificationType })
  findAll(
    @CurrentUser('id') userId: string,
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('isRead') isRead?: string,
    @Query('type') type?: NotificationType,
  ) {
    return this.notificationsService.findAll(
      userId,
      Number(page) || 1,
      Number(limit) || 20,
      isRead !== undefined ? isRead === 'true' : undefined,
      type,
    );
  }

  @Get('unread-count')
  @ApiOperation({ summary: 'Nombre de notifications non lues' })
  @ApiResponse({ status: 200, description: 'Compteur non lus' })
  getUnreadCount(@CurrentUser('id') userId: string) {
    return this.notificationsService.getUnreadCount(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détails d une notification' })
  @ApiResponse({ status: 200, description: 'Notification retournée' })
  findOne(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.notificationsService.findOne(id, userId);
  }

  // ═══════════════════════════════════════════════════════════════
  // Marquer comme lu
  // ═══════════════════════════════════════════════════════════════

  @Patch(':id/read')
  @ApiOperation({ summary: 'Marquer comme lue' })
  @ApiResponse({ status: 200, description: 'Notification mise à jour' })
  markAsRead(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.notificationsService.markAsRead(id, userId);
  }

  @Patch('read-all')
  @ApiOperation({ summary: 'Marquer toutes comme lues' })
  @ApiResponse({ status: 200, description: 'Toutes marquées comme lues' })
  markAllAsRead(@CurrentUser('id') userId: string) {
    return this.notificationsService.markAllAsRead(userId);
  }

  @Post('read-many')
  @ApiOperation({ summary: 'Marquer plusieurs comme lues' })
  @ApiResponse({ status: 200, description: 'Notifications marquées comme lues' })
  markManyAsRead(
    @Body() dto: MarkManyAsReadDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.notificationsService.markManyAsRead(dto.ids, userId);
  }

  // ═══════════════════════════════════════════════════════════════
  // Suppression
  // ═══════════════════════════════════════════════════════════════

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une notification' })
  @ApiResponse({ status: 200, description: 'Notification supprimée' })
  remove(
    @Param('id') id: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.notificationsService.remove(id, userId);
  }

  @Delete('clear/read')
  @ApiOperation({ summary: 'Supprimer les notifications lues' })
  @ApiResponse({ status: 200, description: 'Notifications lues supprimées' })
  clearRead(@CurrentUser('id') userId: string) {
    return this.notificationsService.clearRead(userId);
  }

  @Delete('clear/all')
  @ApiOperation({ summary: 'Supprimer toutes les notifications' })
  @ApiResponse({ status: 200, description: 'Toutes les notifications supprimées' })
  clearAll(@CurrentUser('id') userId: string) {
    return this.notificationsService.clearAll(userId);
  }
}
