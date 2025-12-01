import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Book, BookSchema } from './schemas/book.schema';
import { BooksService } from './books.service';
import { BooksController } from './books.controller';
import { AuthModule } from '../auth/auth.module';
import { AuthorsModule } from '../authors/authors.module';
import { Author, AuthorSchema } from '../authors/schemas/author.schema';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Book.name, schema: BookSchema }]),
    MongooseModule.forFeature([{ name: Author.name, schema: AuthorSchema }]),
    AuthModule,
    AuthorsModule,
  ],
  providers: [BooksService],
  controllers: [BooksController],
})
export class BooksModule {}
