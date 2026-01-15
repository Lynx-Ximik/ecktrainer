import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  Query,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { AttemptsService } from './attempts.service';
import { CreateAttemptDto } from '../../dto/create-attempt.dto';
import { Attempt } from '../../entities/attempt.entity';

@Controller('attempts')
export class AttemptsController {
  constructor(private readonly attemptsService: AttemptsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  async create(@Body() createAttemptDto: CreateAttemptDto): Promise<Attempt> {
    return await this.attemptsService.create(createAttemptDto);
  }

  @Get()
  async findAll(
    @Query('userId') userId?: string,
    @Query('filmId') filmId?: string,
  ): Promise<Attempt[]> {
    return await this.attemptsService.findAll(userId, filmId);
  }

  @Get('statistics/:userId')
  async getUserStatistics(@Param('userId') userId: string) {
    return await this.attemptsService.getUserStatistics(userId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<Attempt> {
    return await this.attemptsService.findOne(id);
  }
}
