import { IsEnum, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class Enable2FADto {
  @ApiProperty({ 
    enum: ['email', 'sms'],
    description: 'Méthode de vérification 2FA' 
  })
  @IsEnum(['email', 'sms'])
  method: 'email' | 'sms';

  @ApiProperty({ required: false, description: 'Numéro de téléphone (requis si method=sms)' })
  @IsOptional()
  @IsString()
  phoneNumber?: string;
}
