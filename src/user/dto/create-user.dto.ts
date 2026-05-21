import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsArray, ArrayMinSize, IsNotEmpty } from 'class-validator';

export class CreateUserDto {
  @ApiProperty({ example: 'John Doe' })
  @IsNotEmpty()
  @IsString()
  fullName!: string;

  @ApiProperty({ example: ['Asian', 'Burgers'] })
  @IsArray()
  @ArrayMinSize(1)
  @IsString({ each: true })
  favoriteCuisines!: string[];
}
