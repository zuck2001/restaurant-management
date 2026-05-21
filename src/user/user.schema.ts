import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type UserDocument = User & Document;

@Schema({ timestamps: true })
export class User {
  @Prop({ required: true })
  fullName!: string;

  @Prop({ type: [String], required: true })
  favoriteCuisines!: string[];
}

export const UserSchema = SchemaFactory.createForClass(User);
