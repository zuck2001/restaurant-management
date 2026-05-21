import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Restaurant, RestaurantDocument } from './restaurant.schema';
import { CreateRestaurantDto } from './dto/create-restaurant.dto';
import slugify from 'slugify';

@Injectable()
export class RestaurantService {
  constructor(
    @InjectModel(Restaurant.name)
    private restaurantModel: Model<RestaurantDocument>,
  ) {}

  async create(dto: CreateRestaurantDto): Promise<Restaurant> {
    const baseSlug = slugify(dto.nameEn, { lower: true, strict: true });
    let slug = baseSlug;
    let counter = 1;
    while (await this.restaurantModel.findOne({ slug }).exec()) {
      slug = `${baseSlug}-${counter++}`;
    }
    const location = {
      type: 'Point' as const,
      coordinates: [dto.lng, dto.lat],
    };
    const restaurant = new this.restaurantModel({ ...dto, slug, location });
    return restaurant.save();
  }

  async findAll(cuisine?: string): Promise<Restaurant[]> {
    const filter = cuisine ? { cuisines: cuisine } : {};
    return this.restaurantModel.find(filter).exec();
  }

  async findOne(idOrSlug: string): Promise<Restaurant | null> {
    const isObjectId = /^[0-9a-fA-F]{24}$/.test(idOrSlug);
    const query = isObjectId ? { _id: idOrSlug } : { slug: idOrSlug };
    return this.restaurantModel.findOne(query).exec();
  }

  async findNearby(
    lng: number,
    lat: number,
    maxDistanceKm = 1,
  ): Promise<Restaurant[]> {
    return this.restaurantModel
      .find({
        location: {
          $near: {
            $geometry: { type: 'Point', coordinates: [lng, lat] },
            $maxDistance: maxDistanceKm * 1000,
          },
        },
      })
      .exec();
  }
}
