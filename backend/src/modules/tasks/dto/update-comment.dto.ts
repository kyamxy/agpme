import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength, MaxLength } from 'class-validator';

export class UpdateCommentDto {
  @ApiProperty({ example: 'Contenu mis à jour du commentaire.' })
  @IsString()
  @MinLength(1)
  @MaxLength(5000)
  content: string;
}