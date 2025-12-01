import {  Module, OnModuleInit, OnApplicationShutdown } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { AuthModule } from './auth/auth.module';
import { AuthorsModule } from './authors/authors.module';
import { BooksModule } from './books/books.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MongooseModule.forRoot(process.env.MONGO_URI || 'mongodb://localhost:27017/booksdb'),
    AuthModule,
    AuthorsModule,
    BooksModule,
  ],
  controllers: [AppController],
})

export class AppModule implements OnModuleInit, OnApplicationShutdown {

  onModuleInit() {
    console.log('🚀 App Module initialized');
  }

  onApplicationShutdown(signal?: string) {
    console.log(`⚠️ Application shutting down. Signal: ${signal}`);
  }
}
// export class AppModule {}
