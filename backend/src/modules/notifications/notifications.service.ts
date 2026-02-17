import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '@/database/prisma.service';
import { NotificationType } from '@prisma/client';
import { CreateNotificationDto } from './dto/create-notification.dto';

@Injectable()
export class NotificationsService {
  constructor(private prisma: PrismaService) {}

  // ═══════════════════════════════════════════════════════════════
  // Lecture des notifications
  // ═══════════════════════════════════════════════════════════════

  /**
   * Obtenir toutes les notifications de l utilisateur
   */
  async findAll(
    userId: string,
    page: number = 1,
    limit: number = 20,
    isRead?: boolean,
    type?: NotificationType,
  ) {
    const skip = (page - 1) * limit;

    const whereClause: any = { userId };

    if (isRead !== undefined) {
      whereClause.isRead = isRead;
    }

    if (type) {
      whereClause.type = type;
    }

    const [notifications, total, unreadCount] = await Promise.all([
      this.prisma.notification.findMany({
        where: whereClause,
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.notification.count({ where: whereClause }),
      this.prisma.notification.count({
        where: { userId, isRead: false },
      }),
    ]);

    return {
      data: notifications,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
        unreadCount,
      },
    };
  }

  /**
   * Obtenir une notification par ID
   */
  async findOne(notificationId: string, userId: string) {
    const notification = await this.prisma.notification.findUnique({
      where: { id: notificationId },
    });

    if (!notification || notification.userId !== userId) {
      throw new NotFoundException('Notification not found');
    }

    return notification;
  }

  /**
   * Nombre de notifications non lues
   */
  async getUnreadCount(userId: string) {
    const count = await this.prisma.notification.count({
      where: { userId, isRead: false },
    });

    return { unreadCount: count };
  }

  // ═══════════════════════════════════════════════════════════════
  // Marquer comme lu
  // ═══════════════════════════════════════════════════════════════

  /**
   * Marquer une notification comme lue
   */
  async markAsRead(notificationId: string, userId: string) {
    const notification = await this.prisma.notification.findUnique({
      where: { id: notificationId },
    });

    if (!notification || notification.userId !== userId) {
      throw new NotFoundException('Notification not found');
    }

    return this.prisma.notification.update({
      where: { id: notificationId },
      data: { isRead: true },
    });
  }

  /**
   * Marquer toutes les notifications comme lues
   */
  async markAllAsRead(userId: string) {
    const result = await this.prisma.notification.updateMany({
      where: { userId, isRead: false },
      data: { isRead: true },
    });

    return { message: 'All notifications marked as read', count: result.count };
  }

  /**
   * Marquer plusieurs notifications comme lues
   */
  async markManyAsRead(notificationIds: string[], userId: string) {
    const result = await this.prisma.notification.updateMany({
      where: {
        id: { in: notificationIds },
        userId,
        isRead: false,
      },
      data: { isRead: true },
    });

    return { message: 'Notifications marked as read', count: result.count };
  }

  // ═══════════════════════════════════════════════════════════════
  // Suppression
  // ═══════════════════════════════════════════════════════════════

  /**
   * Supprimer une notification
   */
  async remove(notificationId: string, userId: string) {
    const notification = await this.prisma.notification.findUnique({
      where: { id: notificationId },
    });

    if (!notification || notification.userId !== userId) {
      throw new NotFoundException('Notification not found');
    }

    await this.prisma.notification.delete({
      where: { id: notificationId },
    });

    return { message: 'Notification deleted' };
  }

  /**
   * Supprimer toutes les notifications lues
   */
  async clearRead(userId: string) {
    const result = await this.prisma.notification.deleteMany({
      where: { userId, isRead: true },
    });

    return { message: 'Read notifications cleared', count: result.count };
  }

  /**
   * Supprimer toutes les notifications
   */
  async clearAll(userId: string) {
    const result = await this.prisma.notification.deleteMany({
      where: { userId },
    });

    return { message: 'All notifications cleared', count: result.count };
  }

  // ═══════════════════════════════════════════════════════════════
  // Création de notifications (utilisé en interne par d autres modules)
  // ═══════════════════════════════════════════════════════════════

  /**
   * Créer une notification pour un utilisateur
   * Cette méthode sera utilisée par les autres modules pour notifier les utilisateurs
   */
  async create(dto: CreateNotificationDto) {
    return this.prisma.notification.create({
      data: {
        userId: dto.userId,
        type: dto.type,
        title: dto.title,
        message: dto.message,
      },
    });
  }

  /**
   * Créer des notifications pour plusieurs utilisateurs en même temps
   */
  async createMany(notifications: CreateNotificationDto[]) {
    return this.prisma.notification.createMany({
      data: notifications.map((n) => ({
        userId: n.userId,
        type: n.type,
        title: n.title,
        message: n.message,
      })),
    });
  }
}
