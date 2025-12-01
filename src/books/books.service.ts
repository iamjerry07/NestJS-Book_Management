import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Book, BookDocument } from './schemas/book.schema';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';

@Injectable()
export class BooksService {
  constructor(@InjectModel(Book.name) private bookModel: Model<BookDocument>) {}

  async create(createDto: CreateBookDto, authorId: string) {
    const created = new this.bookModel({
      ...createDto,
      author: authorId,
    });
    return created.save();
  }

  async findAll() {
    return this.bookModel.find().populate('author', 'name email').exec();
  }

  async findById(id: string) {
    const book = await this.bookModel.findById(id).populate('author', 'name email').exec();
    if (!book) throw new NotFoundException('Book not found');
    return book;
  }

  async findBookByAuthor(authorId: string) {
    return this.bookModel.find({ author: authorId }).exec();
  }

  async update(id: string, updateDto: UpdateBookDto, authorId: string) {
    const book = await this.bookModel.findById(id).exec();
    if (!book) throw new NotFoundException('Book not found');
    if (book.author.toString() !== authorId) {
      throw new ForbiddenException('You are not the author of this book');
    }
    Object.assign(book, updateDto);
    return book.save();
  }

  async remove(id: string, authorId: string) {
    const book = await this.bookModel.findById(id).exec();
    if (!book) throw new NotFoundException('Book not found');
    if (book.author.toString() !== authorId) {
      throw new ForbiddenException('You are not the author of this book');
    }
    await book.deleteOne();
    return { message: 'Book removed successfully' };
  }
}
