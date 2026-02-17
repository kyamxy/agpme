import { ApiProperty } from '@nestjs/swagger';
import { IsString, MinLength, MaxLength } from 'class-validator';

export class CreateCommentDto {
  @ApiProperty({ example: 'Looks great! Just need to adjust the colors.' })
  @IsString()
  @MinLength(1)
  @MaxLength(5000)
  content: string;
}