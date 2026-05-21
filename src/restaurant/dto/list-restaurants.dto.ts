import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class ListRestaurantsDto {
  @ApiPropertyOptional({ example: 'Burgers' })
  @IsOptional()
  @IsString()
  cuisine?: string;
}
