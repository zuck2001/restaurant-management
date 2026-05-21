import { Controller, Post, Body, Delete, Query } from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { FollowService } from './follow.service';
import { FollowRestaurantDto } from './dto/follow-restaurant.dto';
import { Follow } from './follow.schema';

@ApiTags('follow')
@Controller('follow')
export class FollowController {
  constructor(private readonly service: FollowService) {}

  @Post()
  @ApiOperation({ summary: 'Follow a restaurant' })
  async follow(@Body() dto: FollowRestaurantDto): Promise<Follow> {
    return this.service.follow(dto);
  }

  @Delete()
  @ApiOperation({ summary: 'Unfollow a restaurant' })
  async unfollow(
    @Query('userId') userId: string,
    @Query('restaurantId') restaurantId: string,
  ): Promise<{ message: string }> {
    await this.service.unfollow(userId, restaurantId);
    return { message: 'Unfollowed successfully' };
  }
}
