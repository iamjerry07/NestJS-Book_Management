import { Body, Controller, Delete, Get, Param, Post, Put, UseGuards, Req,OnModuleInit,
  OnModuleDestroy,
  OnApplicationBootstrap,
  OnApplicationShutdown, } from '@nestjs/common';
import { BooksService } from './books.service';
import { CreateBookDto } from './dto/create-book.dto';
import { UpdateBookDto } from './dto/update-book.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { Request } from 'express';
import { Validate } from 'class-validator';
import { ValidateMongoIdPipe } from 'src/common/pipes/validate-mongo-id.pipe';

@Controller('books')
export class BooksController implements 
    OnModuleInit,
    OnModuleDestroy,
    OnApplicationBootstrap,
    OnApplicationShutdown{
  constructor(private booksService: BooksService) {}


   onModuleInit() {
    console.log('📘 BooksController initialized');
  }

  onApplicationBootstrap() {
    console.log('🚀 Application fully bootstrapped — BooksController is ready');
  }

  onModuleDestroy() {
    console.log('📕 BooksController destroyed');
  }

  onApplicationShutdown(signal?: string) {
    console.log(`⚠️ Application shutting down (BooksController). Signal: ${signal}`);
  }

  // Public: list all books
  @Get()
  async listAll() {
    return this.booksService.findAll();
  }

  // get books by author id
  @Get('author/:id')
  async getBooksByAuthor(@Param('id', new ValidateMongoIdPipe()) authorId: string) {
    return this.booksService.findBookByAuthor(authorId);
  }
  
  // Public: get single book
  @Get(':id')
  async getOne(@Param('id', new ValidateMongoIdPipe()) id: string) {
    return this.booksService.findById(id);
  }


  // Protected: create book (author only)
  @UseGuards(JwtAuthGuard)
  @Post()
  async create(@Req() req: Request & any, @Body() dto: CreateBookDto) {
    const authorId = req.user?.id;
    return this.booksService.create(dto, authorId);
  }

  // Protected: update book (only by creator)
  @UseGuards(JwtAuthGuard)
  @Put(':id')
  async update(@Req() req: Request & any, @Param('id', new ValidateMongoIdPipe()) id: string, @Body() dto: UpdateBookDto) {
    const authorId = req.user?.id;
    return this.booksService.update(id, dto, authorId);
  }

  // Protected: delete book (only by creator)
  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  async delete(@Req() req: Request & any, @Param('id', new ValidateMongoIdPipe()) id: string) {
    const authorId = req.user?.id;
    return this.booksService.remove(id, authorId);
  }
}
