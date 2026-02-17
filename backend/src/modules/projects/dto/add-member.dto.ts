import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsOptional, IsUUID } from 'class-validator';

export class AddMemberDto {
  @ApiProperty({ example: 'uuid-de-utilisateur' })
  @IsString()
  @IsUUID()
  userId: string;

  @ApiProperty({ required: false, example: 'member', enum: ['manager', 'member'] })
  @IsOptional()
  @IsString()
  role?: string;
}