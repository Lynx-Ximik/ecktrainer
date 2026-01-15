import { PartialType } from '@nestjs/mapped-types';
import { CreateEcgFilmDto } from './create-ecg-film.dto';

export class UpdateEcgFilmDto extends PartialType(CreateEcgFilmDto) {}
