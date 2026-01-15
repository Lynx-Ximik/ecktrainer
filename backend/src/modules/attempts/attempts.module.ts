import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Attempt } from '../../entities/attempt.entity';
import { EcgFilm } from '../../entities/ecg-film.entity';
import { FilmPathology } from '../../entities/film-pathology.entity';
import { AttemptsService } from './attempts.service';
import { AttemptsController } from './attempts.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Attempt, EcgFilm, FilmPathology])],
  controllers: [AttemptsController],
  providers: [AttemptsService],
  exports: [AttemptsService],
})
export class AttemptsModule {}
