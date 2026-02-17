import { Injectable } from '@nestjs/common';
import { PrismaService } from '@/database/prisma.service';

@Injectable()
export class HealthService {
  constructor(private prisma: PrismaService) {}

  /**
   * Vérification rapide du serveur
   */
  check() {
    return {
      status: 'ok',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
    };
  }

  /**
   * Vérification détaillée avec test de la base de données
   */
  async checkDetailed() {
    const startTime = Date.now();
    let databaseStatus = 'healthy';
    let databaseLatency = 0;

    try {
      const dbStart = Date.now();
      await this.prisma.$queryRaw`SELECT 1`;
      databaseLatency = Date.now() - dbStart;
    } catch {
      databaseStatus = 'unhealthy';
    }

    const memoryUsage = process.memoryUsage();

    return {
      status: databaseStatus === 'healthy' ? 'ok' : 'degraded',
      timestamp: new Date().toISOString(),
      uptime: process.uptime(),
      environment: process.env.NODE_ENV || 'development',
      version: process.versions.node,
      database: {
        status: databaseStatus,
        latencyMs: databaseLatency,
      },
      memory: {
        heapUsedMB: Math.round(memoryUsage.heapUsed / 1024 / 1024),
        heapTotalMB: Math.round(memoryUsage.heapTotal / 1024 / 1024),
        externalMB: Math.round(memoryUsage.external / 1024 / 1024),
      },
      responseTimeMs: Date.now() - startTime,
    };
  }
}
