import { ApiProperty } from '@nestjs/swagger';

export class CompanyStatsOverviewDto {
  @ApiProperty({ example: 15 })
  totalUsers: number;

  @ApiProperty({ example: 8 })
  totalProjects: number;

  @ApiProperty({ example: 42 })
  totalTasks: number;

  @ApiProperty({ example: 30 })
  completedTasks: number;

  @ApiProperty({ example: 3 })
  overdueTasks: number;

  @ApiProperty({ example: 71 })
  completionRate: number;
}

export class TasksByStatusDto {
  @ApiProperty({ example: 5 })
  TODO: number;

  @ApiProperty({ example: 8 })
  IN_PROGRESS: number;

  @ApiProperty({ example: 3 })
  IN_REVIEW: number;

  @ApiProperty({ example: 26 })
  DONE: number;
}

export class TasksByPriorityDto {
  @ApiProperty({ example: 10 })
  LOW: number;

  @ApiProperty({ example: 15 })
  MEDIUM: number;

  @ApiProperty({ example: 12 })
  HIGH: number;

  @ApiProperty({ example: 5 })
  URGENT: number;
}
