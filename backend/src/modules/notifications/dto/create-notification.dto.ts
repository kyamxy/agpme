import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum } from 'class-validator';
import { NotificationType } from '@prisma/client';

export class CreateNotificationDto {
  @ApiProperty({ example: 'uuid-utilisateur' })
  @IsString()
  userId: string;

  @ApiProperty({ enum: NotificationType, example: NotificationType.TASK_ASSIGNED })
  @IsEnum(NotificationType)
  type: NotificationType;

  @ApiProperty({ example: 'Nouvelle tâche assignée' })
  @IsString()
  title: string;

  @ApiProperty({ example: 'La tâche "Design homepage" vous a été assignée.' })
  @IsString()
  message: string;
}
