import {
  IsString,
  IsNotEmpty,
  IsArray,
  ValidateNested,
  IsOptional,
  IsNumber,
  IsUUID,
} from 'class-validator';
import { Type } from 'class-transformer';

export class SelectedPathologyDto {
  @IsUUID()
  pathologyId: string;

  @IsOptional()
  coordinates?: {
    x: number;
    y: number;
    width?: number;
    height?: number;
    radius?: number;
  };
}

export class CreateAttemptDto {
  @IsUUID()
  @IsOptional()
  userId?: string;

  @IsUUID()
  @IsNotEmpty()
  filmId: string;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => SelectedPathologyDto)
  selectedPathologies: SelectedPathologyDto[];

  @IsNumber()
  @IsOptional()
  timeSpent?: number;
}
