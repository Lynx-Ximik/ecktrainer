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
  UseInterceptors,
  UploadedFile,
  BadRequestException,
  Query,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { EcgFilmsService } from './ecg-films.service';
import { CreateEcgFilmDto } from '../../dto/create-ecg-film.dto';
import { UpdateEcgFilmDto } from '../../dto/update-ecg-film.dto';
import { EcgFilm } from '../../entities/ecg-film.entity';

const multerOptions = {
  storage: diskStorage({
    destination: './uploads',
    filename: (req, file, callback) => {
      const uniqueName = `${uuidv4()}${extname(file.originalname)}`;
      callback(null, uniqueName);
    },
  }),
  fileFilter: (req, file, callback) => {
    if (!file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
      return callback(
        new BadRequestException('Only image files are allowed!'),
        false,
      );
    }
    callback(null, true);
  },
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB
  },
};

@Controller('ecg-films')
export class EcgFilmsController {
  constructor(private readonly ecgFilmsService: EcgFilmsService) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @UseInterceptors(FileInterceptor('image', multerOptions))
  async create(
    @Body() createEcgFilmDto: CreateEcgFilmDto,
    @UploadedFile() file: Express.Multer.File,
  ): Promise<EcgFilm> {
    if (!file) {
      throw new BadRequestException('Image file is required');
    }

    const imagePath = `/uploads/${file.filename}`;
    return await this.ecgFilmsService.create(createEcgFilmDto, imagePath);
  }

  @Get()
  async findAll(@Query('categoryId') categoryId?: string): Promise<EcgFilm[]> {
    return await this.ecgFilmsService.findAll(categoryId);
  }

  @Get('random')
  async findRandom(@Query('categoryId') categoryId?: string): Promise<EcgFilm> {
    return await this.ecgFilmsService.findRandom(categoryId);
  }

  @Get(':id')
  async findOne(@Param('id') id: string): Promise<EcgFilm> {
    return await this.ecgFilmsService.findOne(id);
  }

  @Patch(':id')
  @UseInterceptors(FileInterceptor('image', multerOptions))
  async update(
    @Param('id') id: string,
    @Body() updateEcgFilmDto: UpdateEcgFilmDto,
    @UploadedFile() file?: Express.Multer.File,
  ): Promise<EcgFilm> {
    const imagePath = file ? `/uploads/${file.filename}` : undefined;
    return await this.ecgFilmsService.update(id, updateEcgFilmDto, imagePath);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  async remove(@Param('id') id: string): Promise<void> {
    return await this.ecgFilmsService.remove(id);
  }
}
