import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsString } from 'class-validator';

export class MarkManyAsReadDto {
  @ApiProperty({ example: ['uuid-notification-1', 'uuid-notification-2'] })
  @IsArray()
  @IsString({ each: true })
  ids: string[];
}
