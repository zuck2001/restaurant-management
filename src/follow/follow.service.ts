import {
  Injectable,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { Follow, FollowDocument } from './follow.schema';
import { FollowRestaurantDto } from './dto/follow-restaurant.dto';

@Injectable()
export class FollowService {
  constructor(
    @InjectModel(Follow.name) private followModel: Model<FollowDocument>,
  ) {}

  async follow(dto: FollowRestaurantDto): Promise<Follow> {
    const existing = await this.followModel
      .findOne({
        user: new Types.ObjectId(dto.userId),
        restaurant: new Types.ObjectId(dto.restaurantId),
      })
      .exec();
    if (existing) throw new ConflictException('Already following');
    const follow = new this.followModel({
      user: dto.userId,
      restaurant: dto.restaurantId,
    });
    return follow.save();
  }

  async unfollow(userId: string, restaurantId: string): Promise<void> {
    const result = await this.followModel
      .deleteOne({
        user: new Types.ObjectId(userId),
        restaurant: new Types.ObjectId(restaurantId),
      })
      .exec();
    if (result.deletedCount === 0)
      throw new BadRequestException('Not following');
  }

  async getFollowedRestaurants(userId: string): Promise<Follow[]> {
    return this.followModel
      .find({ user: new Types.ObjectId(userId) })
      .populate('restaurant')
      .exec();
  }
}
