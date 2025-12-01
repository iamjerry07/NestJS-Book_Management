import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Schema as MongooseSchema } from 'mongoose';
import { Author } from '../../authors/schemas/author.schema';

export type BookDocument = Book & Document;

@Schema({ timestamps: true })
export class Book {
  @Prop({ required: true })
  title: string;

  // store author id and name
  @Prop({ type: MongooseSchema.Types.ObjectId, ref: 'Author', required: true })
  author: string;

  @Prop({ required: true })
  description: string;

  @Prop()
  contentSummary: string;

  @Prop()
  createdAt: Date;
}

export const BookSchema = SchemaFactory.createForClass(Book);
