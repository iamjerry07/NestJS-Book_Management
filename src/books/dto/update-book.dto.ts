import { IsOptional } from 'class-validator';

export class UpdateBookDto {
  @IsOptional()
  title?: string;

  @IsOptional()
  description?: string;

  @IsOptional()
  contentSummary?: string;
}
