import { Injectable, UnauthorizedException, ConflictException, OnModuleInit,
  OnModuleDestroy,
  OnApplicationBootstrap,
  OnApplicationShutdown, } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import * as bcrypt from 'bcryptjs';
import { Author, AuthorDocument } from '../authors/schemas/author.schema';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';
import { JwtPayload } from '../common/interfaces/jwt-payload.interface';

@Injectable()
export class AuthService implements 
    OnModuleInit,
    OnModuleDestroy,
    OnApplicationBootstrap,
    OnApplicationShutdown{
  constructor(
    @InjectModel(Author.name) private authorModel: Model<AuthorDocument>,
    private jwtService: JwtService,
  ) {}

  onModuleInit() {
    console.log('🔐 AuthService initialized (JWT + Mongo ready)');
  }

  onApplicationBootstrap() {
    console.log('🚀 Application bootstrap complete — Auth module active');
  }

  onModuleDestroy() {
    console.log('🧹 AuthService destroyed (cleanup if needed)');
  }

  onApplicationShutdown(signal?: string) {
    console.log(`⚠️ AuthService shutting down. Signal: ${signal}`);
  }

  async register(dto: RegisterDto) {
    const existing = await this.authorModel.findOne({ email: dto.email }).exec();
    if (existing) {
      throw new ConflictException('Email already in use');
    }
    const hashed = await bcrypt.hash(dto.password, 10);
    const created = new this.authorModel({
      name: dto.name,
      email: dto.email,
      password: hashed,
    });
    return created.save();
  }

  async validateAuthorByEmail(email: string, password: string) {
    const author = await this.authorModel.findOne({ email }).exec();
    if (!author) return null;
    const matched = await bcrypt.compare(password, author.password);
    if (!matched) return null;
    return author;
  }

  async login(dto: LoginDto) {
    const author = await this.validateAuthorByEmail(dto.email, dto.password);
    if (!author) {
      throw new UnauthorizedException('Invalid credentials');
    }
    const payload: JwtPayload = { sub: author._id.toString(), email: author.email };
    return {
      access_token: this.jwtService.sign(payload),
      author: { id: author._id, name: author.name, email: author.email },
    };
  }

  // helper to fetch author by id
  async findAuthorById(id: string) {
    return this.authorModel.findById(id).select('-password').exec();
  }
}
