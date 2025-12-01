import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type AuthorDocument = Author & Document;

@Schema({ timestamps: true })
export class Author {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true })
  email: string;

  // stored hashed
  @Prop({ required: true })
  password: string;

  @Prop()
  createdAt: Date;
}

export const AuthorSchema = SchemaFactory.createForClass(Author);
