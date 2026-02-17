import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class UpdateMemberRoleDto {
  @ApiProperty({ example: 'manager', enum: ['manager', 'member'] })
  @IsString()
  role: string;
}