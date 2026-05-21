import {
  IsString,
  IsArray,
  ArrayMinSize,
  ArrayMaxSize,
  IsNotEmpty,
  IsLatitude,
  IsLongitude,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRestaurantDto {
  @ApiProperty({ description: 'اسم المطعم بالعربية', example: 'كنتاكي' })
  @IsNotEmpty()
  @IsString()
  nameAr!: string;

  @ApiProperty({ description: 'اسم المطعم بالإنجليزية', example: 'KFC' })
  @IsNotEmpty()
  @IsString()
  nameEn!: string;

  @ApiProperty({
    description: 'قائمة أنواع المطابخ (1-3)',
    example: ['Fried Chicken', 'Fast Food'],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ArrayMaxSize(3)
  @IsString({ each: true })
  cuisines!: string[];

  @ApiProperty({ description: 'خط الطول (longitude)', example: 31.2357 })
  @IsNotEmpty()
  @IsLongitude()
  lng!: number;

  @ApiProperty({ description: 'خط العرض (latitude)', example: 30.0444 })
  @IsNotEmpty()
  @IsLatitude()
  lat!: number;
}
