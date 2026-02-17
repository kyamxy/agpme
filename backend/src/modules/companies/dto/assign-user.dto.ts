import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsEnum, IsOptional } from 'class-validator';
import { Role } from '@prisma/client';

export class AssignUserDto {
  @ApiProperty({ example: 'user-uuid' })
  @IsString()
  userId: string;

  @ApiProperty({ enum: Role, example: Role.MEMBER, required: false })
  @IsOptional()
  @IsEnum(Role)
  role?: Role;
}