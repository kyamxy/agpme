import { IsString, Length } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class Verify2FADto {
  @ApiProperty({ description: 'Code à 6 chiffres reçu par email/SMS' })
  @IsString()
  @Length(6, 6)
  code: string;
}
