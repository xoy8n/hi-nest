import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsInt, IsOptional, Min, Max } from 'class-validator';

export class CreateMovieDto {
  @ApiProperty({ example: 'Interstellar' })
  @IsString()
  title: string;

  @ApiPropertyOptional({ example: 2014 })
  @IsInt()
  @IsOptional()
  @Min(1900)
  @Max(new Date().getFullYear())
  year?: number;
}
