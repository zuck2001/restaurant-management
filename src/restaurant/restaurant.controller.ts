import {
  Controller,
  Post,
  Body,
  Get,
  Query,
  Param,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { RestaurantService } from './restaurant.service';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import { ListRestaurantsDto } from './dto/list-restaurants.dto';
import { Restaurant } from './restaurant.schema';

@ApiTags('restaurants')
@Controller('restaurants')
export class RestaurantController {
  constructor(private readonly service: RestaurantService) {}

  @Post()
  @ApiOperation({ summary: 'Create restaurant' })
  async create(@Body() dto: CreateRestaurantDto): Promise<Restaurant> {
    return this.service.create(dto);
  }

  @Get()
  @ApiOperation({ summary: 'List restaurants with optional cuisine filter' })
  async findAll(@Query() query: ListRestaurantsDto): Promise<Restaurant[]> {
    return this.service.findAll(query.cuisine);
  }

  @Get('nearby')
  @ApiOperation({ summary: 'Find nearby restaurants within 1km' })
  async findNearby(
    @Query('lng') lng: string,
    @Query('lat') lat: string,
  ): Promise<Restaurant[]> {
    const longitude = parseFloat(lng);
    const latitude = parseFloat(lat);
    if (isNaN(longitude) || isNaN(latitude))
      throw new BadRequestException('Invalid lng/lat');
    return this.service.findNearby(longitude, latitude);
  }

  @Get(':idOrSlug')
  @ApiOperation({ summary: 'Get restaurant by ID or slug' })
  async findOne(@Param('idOrSlug') idOrSlug: string): Promise<Restaurant> {
    const restaurant = await this.service.findOne(idOrSlug);
    if (!restaurant) throw new NotFoundException('Restaurant not found');
    return restaurant;
  }
}
