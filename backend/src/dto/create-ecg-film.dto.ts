import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsEnum,
  IsBoolean,
  IsUUID,
  MaxLength,
  IsArray,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { DifficultyLevel } from '../entities/ecg-film.entity';

export class PathologyWithCoordinatesDto {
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

  @IsString()
  @IsOptional()
  notes?: string;
}

export class CreateEcgFilmDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  title: string;

  @IsString()
  @IsOptional()
  description?: string;

  @IsUUID()
  categoryId: string;

  @IsEnum(DifficultyLevel)
  @IsOptional()
  difficulty?: DifficultyLevel;

  @IsString()
  @IsOptional()
  explanation?: string;

  @IsBoolean()
  @IsOptional()
  isTrainingMode?: boolean;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PathologyWithCoordinatesDto)
  @IsOptional()
  pathologies?: PathologyWithCoordinatesDto[];
}
