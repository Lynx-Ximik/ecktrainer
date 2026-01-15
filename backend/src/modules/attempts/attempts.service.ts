import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Attempt, AttemptResult } from '../../entities/attempt.entity';
import { EcgFilm } from '../../entities/ecg-film.entity';
import { FilmPathology } from '../../entities/film-pathology.entity';
import { CreateAttemptDto } from '../../dto/create-attempt.dto';

@Injectable()
export class AttemptsService {
  constructor(
    @InjectRepository(Attempt)
    private readonly attemptRepository: Repository<Attempt>,
    @InjectRepository(EcgFilm)
    private readonly filmRepository: Repository<EcgFilm>,
    @InjectRepository(FilmPathology)
    private readonly filmPathologyRepository: Repository<FilmPathology>,
  ) {}

  async create(createAttemptDto: CreateAttemptDto): Promise<Attempt> {
    const film = await this.filmRepository.findOne({
      where: { id: createAttemptDto.filmId },
      relations: ['filmPathologies', 'filmPathologies.pathology'],
    });

    if (!film) {
      throw new NotFoundException(
        `ECG Film with ID ${createAttemptDto.filmId} not found`,
      );
    }

    const result = this.evaluateAttempt(
      createAttemptDto.selectedPathologies.map((p) => p.pathologyId),
      film.filmPathologies.map((fp) => fp.pathologyId),
    );

    const score = (result.percentage / 100) * result.maxScore;

    const attempt = this.attemptRepository.create({
      userId: createAttemptDto.userId,
      filmId: createAttemptDto.filmId,
      selectedPathologies: createAttemptDto.selectedPathologies,
      result,
      score,
      timeSpent: createAttemptDto.timeSpent,
    });

    return await this.attemptRepository.save(attempt);
  }

  async findAll(userId?: string, filmId?: string): Promise<Attempt[]> {
    const queryBuilder = this.attemptRepository
      .createQueryBuilder('attempt')
      .leftJoinAndSelect('attempt.film', 'film')
      .leftJoinAndSelect('attempt.user', 'user')
      .orderBy('attempt.createdAt', 'DESC');

    if (userId) {
      queryBuilder.where('attempt.userId = :userId', { userId });
    }

    if (filmId) {
      queryBuilder.andWhere('attempt.filmId = :filmId', { filmId });
    }

    return await queryBuilder.getMany();
  }

  async findOne(id: string): Promise<Attempt> {
    const attempt = await this.attemptRepository.findOne({
      where: { id },
      relations: ['film', 'film.filmPathologies', 'film.filmPathologies.pathology', 'user'],
    });

    if (!attempt) {
      throw new NotFoundException(`Attempt with ID ${id} not found`);
    }

    return attempt;
  }

  async getUserStatistics(userId: string) {
    const attempts = await this.attemptRepository.find({
      where: { userId },
      relations: ['film'],
    });

    if (attempts.length === 0) {
      return {
        totalAttempts: 0,
        averageScore: 0,
        averagePercentage: 0,
        totalTimeSpent: 0,
        attemptsPerDifficulty: {},
      };
    }

    const totalScore = attempts.reduce((sum, attempt) => sum + attempt.score, 0);
    const totalPercentage = attempts.reduce(
      (sum, attempt) => sum + (attempt.result?.percentage || 0),
      0,
    );
    const totalTimeSpent = attempts.reduce(
      (sum, attempt) => sum + (attempt.timeSpent || 0),
      0,
    );

    const attemptsPerDifficulty = attempts.reduce(
      (acc, attempt) => {
        const difficulty = attempt.film.difficulty;
        if (!acc[difficulty]) {
          acc[difficulty] = { count: 0, averageScore: 0 };
        }
        acc[difficulty].count += 1;
        acc[difficulty].averageScore += attempt.result?.percentage || 0;
        return acc;
      },
      {} as Record<string, { count: number; averageScore: number }>,
    );

    Object.keys(attemptsPerDifficulty).forEach((key) => {
      attemptsPerDifficulty[key].averageScore /= attemptsPerDifficulty[key].count;
    });

    return {
      totalAttempts: attempts.length,
      averageScore: totalScore / attempts.length,
      averagePercentage: totalPercentage / attempts.length,
      totalTimeSpent,
      attemptsPerDifficulty,
    };
  }

  private evaluateAttempt(
    selectedPathologyIds: string[],
    correctPathologyIds: string[],
  ): AttemptResult {
    const correct: string[] = [];
    const incorrect: string[] = [];
    const missed: string[] = [];

    selectedPathologyIds.forEach((selectedId) => {
      if (correctPathologyIds.includes(selectedId)) {
        correct.push(selectedId);
      } else {
        incorrect.push(selectedId);
      }
    });

    correctPathologyIds.forEach((correctId) => {
      if (!selectedPathologyIds.includes(correctId)) {
        missed.push(correctId);
      }
    });

    const maxScore = correctPathologyIds.length;
    const totalScore = correct.length;
    const penaltyScore = incorrect.length * 0.5;

    const finalScore = Math.max(0, totalScore - penaltyScore);
    const percentage = maxScore > 0 ? (finalScore / maxScore) * 100 : 0;

    return {
      correct,
      incorrect,
      missed,
      totalScore: finalScore,
      maxScore,
      percentage: Math.round(percentage * 100) / 100,
    };
  }
}
