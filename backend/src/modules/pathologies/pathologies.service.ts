import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Pathology } from '../../entities/pathology.entity';
import { CreatePathologyDto } from '../../dto/create-pathology.dto';
import { UpdatePathologyDto } from '../../dto/update-pathology.dto';

@Injectable()
export class PathologiesService {
  constructor(
    @InjectRepository(Pathology)
    private readonly pathologyRepository: Repository<Pathology>,
  ) {}

  async create(createPathologyDto: CreatePathologyDto): Promise<Pathology> {
    const pathology = this.pathologyRepository.create(createPathologyDto);
    return await this.pathologyRepository.save(pathology);
  }

  async findAll(): Promise<Pathology[]> {
    return await this.pathologyRepository.find({
      order: { name: 'ASC' },
    });
  }

  async findOne(id: string): Promise<Pathology> {
    const pathology = await this.pathologyRepository.findOne({
      where: { id },
    });

    if (!pathology) {
      throw new NotFoundException(`Pathology with ID ${id} not found`);
    }

    return pathology;
  }

  async update(
    id: string,
    updatePathologyDto: UpdatePathologyDto,
  ): Promise<Pathology> {
    const pathology = await this.findOne(id);
    Object.assign(pathology, updatePathologyDto);
    return await this.pathologyRepository.save(pathology);
  }

  async remove(id: string): Promise<void> {
    const pathology = await this.findOne(id);
    await this.pathologyRepository.remove(pathology);
  }
}
