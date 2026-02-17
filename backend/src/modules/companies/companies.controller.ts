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
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { CompaniesService } from './companies.service';
import { CreateCompanyDto } from './dto/create-company.dto';
import { UpdateCompanyDto } from './dto/update-company.dto';
import { AssignUserDto } from './dto/assign-user.dto';
import { UpdateUserRoleDto } from './dto/update-user-role.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { CurrentUser } from '@/common/decorators/current-user.decorator';

@ApiTags('Companies')
@Controller('companies')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth('JWT-auth')
export class CompaniesController {
  constructor(private readonly companiesService: CompaniesService) {}

  @Post()
  @ApiOperation({ summary: 'Créer une entreprise' })
  @ApiResponse({ status: 201, description: 'Entreprise créée' })
  create(@Body() dto: CreateCompanyDto, @CurrentUser('id') userId: string) {
    return this.companiesService.create(dto, userId);
  }

  @Get()
  @ApiOperation({ summary: 'Mes entreprises' })
  @ApiResponse({ status: 200, description: 'Liste des entreprises' })
  findAll(@CurrentUser('id') userId: string) {
    return this.companiesService.findAllForUser(userId);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Détails d\'une entreprise' })
  @ApiResponse({ status: 200, description: 'Entreprise retournée' })
  findOne(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.companiesService.findOne(id, userId);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Modifier une entreprise' })
  @ApiResponse({ status: 200, description: 'Entreprise mise à jour' })
  update(
    @Param('id') id: string,
    @Body() dto: UpdateCompanyDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.companiesService.update(id, dto, userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Supprimer une entreprise' })
  @ApiResponse({ status: 200, description: 'Entreprise supprimée' })
  remove(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.companiesService.remove(id, userId);
  }

  @Get(':id/members')
  @ApiOperation({ summary: 'Membres de l\'entreprise' })
  @ApiResponse({ status: 200, description: 'Liste des membres' })
  getMembers(@Param('id') id: string, @CurrentUser('id') userId: string) {
    return this.companiesService.getMembers(id, userId);
  }

  @Post(':id/members')
  @ApiOperation({ summary: 'Ajouter un membre' })
  @ApiResponse({ status: 201, description: 'Membre ajouté' })
  assignUser(
    @Param('id') id: string,
    @Body() dto: AssignUserDto,
    @CurrentUser('id') userId: string,
  ) {
    return this.companiesService.assignUser(id, dto, userId);
  }

  @Delete(':id/members/:userId')
  @ApiOperation({ summary: 'Retirer un membre' })
  @ApiResponse({ status: 200, description: 'Membre retiré' })
  removeUser(
    @Param('id') companyId: string,
    @Param('userId') userId: string,
    @CurrentUser('id') requestUserId: string,
  ) {
    return this.companiesService.removeUser(companyId, userId, requestUserId);
  }

  @Patch(':id/members/:userId/role')
  @ApiOperation({ summary: 'Changer le rôle d\'un membre' })
  @ApiResponse({ status: 200, description: 'Rôle mis à jour' })
  updateUserRole(
    @Param('id') companyId: string,
    @Param('userId') userId: string,
    @Body() dto: UpdateUserRoleDto,
    @CurrentUser('id') requestUserId: string,
  ) {
    return this.companiesService.updateUserRole(companyId, userId, dto.role, requestUserId);
  }
}