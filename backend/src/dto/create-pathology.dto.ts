import { IsString, IsNotEmpty, IsOptional, MaxLength } from 'class-validator';

export class CreatePathologyDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  name: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsString()
  @IsOptional()
  @MaxLength(50)
  code?: string;
}
