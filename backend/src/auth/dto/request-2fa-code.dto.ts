import { IsEmail } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class Request2FACodeDto {
  @ApiProperty({ description: 'Email de l\'utilisateur' })
  @IsEmail()
  email: string;
}
