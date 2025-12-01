import { Injectable, NotFoundException, OnModuleInit,
  OnModuleDestroy,
  OnApplicationBootstrap,
  OnApplicationShutdown } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Author, AuthorDocument } from './schemas/author.schema';

@Injectable()
export class AuthorsService implements 
    OnModuleInit,
    OnModuleDestroy,
    OnApplicationBootstrap,
    OnApplicationShutdown{
  constructor(@InjectModel(Author.name) private authorModel: Model<AuthorDocument>) {}

   onModuleInit() {
    console.log('👤 AuthorsService initialized (Mongo Model Ready)');
  }

  onApplicationBootstrap() {
    console.log('🚀 Application bootstrap complete (AuthorsService active)');
  }

  onModuleDestroy() {
    console.log('👋 AuthorsService is being destroyed');
  }

  onApplicationShutdown(signal?: string) {
    console.log(`⚠️ AuthorsService shutting down. Signal: ${signal}`);
  }

  async findById(id: string) {
    const author = await this.authorModel.findById(id).select('-password').exec();
    if (!author) throw new NotFoundException('Author not found');
    return author;
  }

  async findAll() {
    return this.authorModel.find().select('-password').exec();
  }
}
