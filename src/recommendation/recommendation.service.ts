import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { User, UserDocument } from '../user/user.schema';
import { Follow, FollowDocument } from '../follow/follow.schema';
import {
  Restaurant,
  RestaurantDocument,
} from '../restaurant/restaurant.schema';

interface AggregationResult {
  restaurant: Restaurant;
  similarUsers: {
    _id: Types.ObjectId;
    fullName: string;
    favoriteCuisines: string[];
  }[];
}

@Injectable()
export class RecommendationService {
  constructor(
    @InjectModel(User.name) private userModel: Model<UserDocument>,
    @InjectModel(Follow.name) private followModel: Model<FollowDocument>,
    @InjectModel(Restaurant.name)
    private restaurantModel: Model<RestaurantDocument>,
  ) {}

  async getRecommendations(
    userId: string,
  ): Promise<{ similarUsers: User[]; recommendedRestaurants: Restaurant[] }> {
    const userObjectId = new Types.ObjectId(userId);
    const user = await this.userModel.findById(userObjectId).exec();
    if (!user) throw new NotFoundException('User not found');

    // Aggregation pipeline
    const pipeline = [
      // Step 1: Find users with matching favorite cuisines (excluding input user)
      {
        $match: {
          _id: { $ne: userObjectId },
          favoriteCuisines: { $in: user.favoriteCuisines },
        },
      },
      // Step 2: Lookup restaurants followed by these users
      {
        $lookup: {
          from: 'follows',
          localField: '_id',
          foreignField: 'user',
          as: 'followedRestaurants',
        },
      },
      { $unwind: '$followedRestaurants' },
      // Step 3: Lookup restaurant details
      {
        $lookup: {
          from: 'restaurants',
          localField: 'followedRestaurants.restaurant',
          foreignField: '_id',
          as: 'restaurantDetails',
        },
      },
      { $unwind: '$restaurantDetails' },
      // Step 4: Group by restaurant
      {
        $group: {
          _id: '$restaurantDetails._id',
          restaurant: { $first: '$restaurantDetails' },
          similarUsers: {
            $addToSet: {
              _id: '$_id',
              fullName: '$fullName',
              favoriteCuisines: '$favoriteCuisines',
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          restaurant: 1,
          similarUsers: 1,
        },
      },
    ];

    const results = await this.userModel
      .aggregate<AggregationResult>(pipeline)
      .exec();

    const recommendedRestaurants = results.map((r) => r.restaurant);
    const similarUsersMap = new Map<string, User>();
    for (const res of results) {
      for (const u of res.similarUsers) {
        if (!similarUsersMap.has(u._id.toString())) {
          const userObj = {
            _id: u._id,
            fullName: u.fullName,
            favoriteCuisines: u.favoriteCuisines,
          } as User;
          similarUsersMap.set(u._id.toString(), userObj);
        }
      }
    }
    const similarUsers = Array.from(similarUsersMap.values());

    return { similarUsers, recommendedRestaurants };
  }
}
