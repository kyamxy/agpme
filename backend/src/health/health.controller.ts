import { Controller, Get } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { HealthService } from './health.service';

@ApiTags('Health')
@Controller('health')
export class HealthController {
  constructor(private readonly healthService: HealthService) {}

  @Get()
  @ApiOperation({ summary: 'Vérification rapide du serveur' })
  @ApiResponse({ status: 200, description: 'Serveur en bonne santé' })
  check() {
    return this.healthService.check();
  }

  @Get('detailed')
  @ApiOperation({ summary: 'Vérification détaillée (DB + mémoire)' })
  @ApiResponse({ status: 200, description: 'État détaillé du serveur' })
  checkDetailed() {
    return this.healthService.checkDetailed();
  }
}
