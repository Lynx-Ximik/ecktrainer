import {
  Injectable,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EcgFilm } from '../../entities/ecg-film.entity';
import { FilmPathology } from '../../entities/film-pathology.entity';
import { Category } from '../../entities/category.entity';
import { Pathology } from '../../entities/pathology.entity';
import { CreateEcgFilmDto } from '../../dto/create-ecg-film.dto';
import { UpdateEcgFilmDto } from '../../dto/update-ecg-film.dto';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class EcgFilmsService {
  constructor(
    @InjectRepository(EcgFilm)
    private readonly filmRepository: Repository<EcgFilm>,
    @InjectRepository(FilmPathology)
    private readonly filmPathologyRepository: Repository<FilmPathology>,
    @InjectRepository(Category)
    private readonly categoryRepository: Repository<Category>,
    @InjectRepository(Pathology)
    private readonly pathologyRepository: Repository<Pathology>,
  ) {}

  async create(
    createEcgFilmDto: CreateEcgFilmDto,
    imagePath: string,
  ): Promise<EcgFilm> {
    const category = await this.categoryRepository.findOne({
      where: { id: createEcgFilmDto.categoryId },
    });

    if (!category) {
      throw new NotFoundException(
        `Category with ID ${createEcgFilmDto.categoryId} not found`,
      );
    }

    const film = this.filmRepository.create({
      ...createEcgFilmDto,
      imagePath,
    });

    const savedFilm = await this.filmRepository.save(film);

    if (createEcgFilmDto.pathologies && createEcgFilmDto.pathologies.length > 0) {
      for (const pathologyData of createEcgFilmDto.pathologies) {
        const pathology = await this.pathologyRepository.findOne({
          where: { id: pathologyData.pathologyId },
        });

        if (pathology) {
          const filmPathology = this.filmPathologyRepository.create({
            filmId: savedFilm.id,
            pathologyId: pathology.id,
            coordinates: pathologyData.coordinates,
            notes: pathologyData.notes,
          });

          await this.filmPathologyRepository.save(filmPathology);
        }
      }
    }

    return this.findOne(savedFilm.id);
  }

  async findAll(categoryId?: string): Promise<EcgFilm[]> {
    const queryBuilder = this.filmRepository
      .createQueryBuilder('film')
      .leftJoinAndSelect('film.category', 'category')
      .leftJoinAndSelect('film.filmPathologies', 'filmPathologies')
      .leftJoinAndSelect('filmPathologies.pathology', 'pathology');

    if (categoryId) {
      queryBuilder.where('film.categoryId = :categoryId', { categoryId });
    }

    return await queryBuilder.orderBy('film.createdAt', 'DESC').getMany();
  }

  async findRandom(categoryId?: string): Promise<EcgFilm> {
    const queryBuilder = this.filmRepository.createQueryBuilder('film');

    if (categoryId) {
      queryBuilder.where('film.categoryId = :categoryId', { categoryId });
    }

    queryBuilder.orderBy('RANDOM()').limit(1);

    const film = await queryBuilder.getOne();

    if (!film) {
      throw new NotFoundException('No films available');
    }

    return this.findOne(film.id);
  }

  async findOne(id: string): Promise<EcgFilm> {
    const film = await this.filmRepository.findOne({
      where: { id },
      relations: ['category', 'filmPathologies', 'filmPathologies.pathology'],
    });

    if (!film) {
      throw new NotFoundException(`ECG Film with ID ${id} not found`);
    }

    return film;
  }

  async update(
    id: string,
    updateEcgFilmDto: UpdateEcgFilmDto,
    imagePath?: string,
  ): Promise<EcgFilm> {
    const film = await this.findOne(id);

    if (updateEcgFilmDto.categoryId) {
      const category = await this.categoryRepository.findOne({
        where: { id: updateEcgFilmDto.categoryId },
      });

      if (!category) {
        throw new NotFoundException(
          `Category with ID ${updateEcgFilmDto.categoryId} not found`,
        );
      }
    }

    if (imagePath) {
      this.deleteFile(film.imagePath);
      film.imagePath = imagePath;
    }

    Object.assign(film, updateEcgFilmDto);

    if (updateEcgFilmDto.pathologies !== undefined) {
      await this.filmPathologyRepository.delete({ filmId: id });

      if (updateEcgFilmDto.pathologies.length > 0) {
        for (const pathologyData of updateEcgFilmDto.pathologies) {
          const pathology = await this.pathologyRepository.findOne({
            where: { id: pathologyData.pathologyId },
          });

          if (pathology) {
            const filmPathology = this.filmPathologyRepository.create({
              filmId: id,
              pathologyId: pathology.id,
              coordinates: pathologyData.coordinates,
              notes: pathologyData.notes,
            });

            await this.filmPathologyRepository.save(filmPathology);
          }
        }
      }
    }

    await this.filmRepository.save(film);
    return this.findOne(id);
  }

  async remove(id: string): Promise<void> {
    const film = await this.findOne(id);
    this.deleteFile(film.imagePath);
    await this.filmRepository.remove(film);
  }

  private deleteFile(filePath: string): void {
    try {
      const fullPath = path.join(process.cwd(), 'uploads', path.basename(filePath));
      if (fs.existsSync(fullPath)) {
        fs.unlinkSync(fullPath);
      }
    } catch (error) {
      console.error(`Error deleting file: ${error.message}`);
    }
  }
}
