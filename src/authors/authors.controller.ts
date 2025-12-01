import { Controller, Get, Param } from '@nestjs/common';
import { AuthorsService } from './authors.service';
import { ValidateMongoIdPipe } from 'src/common/pipes/validate-mongo-id.pipe';

@Controller('authors')
export class AuthorsController {
  constructor(private authorsService: AuthorsService) {}

  @Get()
  async getAll() {
    return this.authorsService.findAll();
  }

  @Get(':id')
  async getOne(@Param('id', new ValidateMongoIdPipe) id: string) {
    return this.authorsService.findById(id);
  }
}
