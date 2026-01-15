import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MulterModule } from '@nestjs/platform-express';
import { EcgFilm } from '../../entities/ecg-film.entity';
import { FilmPathology } from '../../entities/film-pathology.entity';
import { Category } from '../../entities/category.entity';
import { Pathology } from '../../entities/pathology.entity';
import { EcgFilmsService } from './ecg-films.service';
import { EcgFilmsController } from './ecg-films.controller';

@Module({
  imports: [
    TypeOrmModule.forFeature([EcgFilm, FilmPathology, Category, Pathology]),
    MulterModule.register({
      dest: './uploads',
    }),
  ],
  controllers: [EcgFilmsController],
  providers: [EcgFilmsService],
  exports: [EcgFilmsService],
})
export class EcgFilmsModule {}
