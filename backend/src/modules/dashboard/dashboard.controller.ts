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
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { CurrentUser } from '@/common/decorators/current-user.decorator';

@ApiTags('Dashboard')
@Controller('dashboard')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class DashboardController {
  constructor(private readonly dashboardService: DashboardService) {}

  @Get('me')
  @ApiOperation({ summary: 'Mon tableau de bord personnel' })
  @ApiResponse({ status: 200, description: 'Statistiques personnelles' })
  getUserDashboard(@CurrentUser('id') userId: string) {
    return this.dashboardService.getUserDashboard(userId);
  }

  @Get('company/:companyId')
  @ApiOperation({ summary: 'Tableau de bord d une entreprise' })
  @ApiResponse({ status: 200, description: 'Statistiques entreprise' })
  @ApiResponse({ status: 403, description: 'Pas membre de l entreprise' })
  getCompanyStats(
    @Param('companyId') companyId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.dashboardService.getCompanyStats(companyId, userId);
  }

  @Get('project/:projectId')
  @ApiOperation({ summary: 'Tableau de bord d un projet' })
  @ApiResponse({ status: 200, description: 'Statistiques projet' })
  @ApiResponse({ status: 403, description: 'Pas membre du projet' })
  getProjectStats(
    @Param('projectId') projectId: string,
    @CurrentUser('id') userId: string,
  ) {
    return this.dashboardService.getProjectStats(projectId, userId);
  }
}
