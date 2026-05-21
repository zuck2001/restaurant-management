import { Controller, Get, Query, NotFoundException } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { RecommendationService } from './recommendation.service';
import { User } from '../user/user.schema';
import { Restaurant } from '../restaurant/restaurant.schema';

@ApiTags('recommendations')
@Controller('recommendations')
export class RecommendationController {
  constructor(private readonly service: RecommendationService) {}

  @Get()
  @ApiOperation({ summary: 'Get restaurant recommendations for a user' })
  @ApiResponse({
    status: 200,
    description: 'Returns similar users and recommended restaurants',
  })
  async getRecommendations(
    @Query('userId') userId: string,
  ): Promise<{ similarUsers: User[]; recommendedRestaurants: Restaurant[] }> {
    if (!userId)
      throw new NotFoundException('userId query parameter is required');
    return this.service.getRecommendations(userId);
  }
}
