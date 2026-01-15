import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { PathologiesService } from './pathologies.service';
import { CreatePathologyDto } from '../../dto/create-pathology.dto';
import { UpdatePathologyDto } from '../../dto/update-pathology.dto';
import { Pathology } from '../../entities/pathology.entity';

@Controller('pathologies')
export class PathologiesController {
  constructor(private readonly pathologiesService: PathologiesService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createPathologyDto: CreatePathologyDto): Promise<Pathology> {
    return await this.pathologiesService.create(createPathologyDto);
  }

  @Get()
  async findAll(): Promise<Pathology[]> {
    return await this.pathologiesService.findAll();
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Pathology> {
    return await this.pathologiesService.findOne(id);
  }

  @Patch(':id')
  async update(
    @Param('id') id: string,
    @Body() updatePathologyDto: UpdatePathologyDto,
  ): Promise<Pathology> {
    return await this.pathologiesService.update(id, updatePathologyDto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    return await this.pathologiesService.remove(id);
  }
}
