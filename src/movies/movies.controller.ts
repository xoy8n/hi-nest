import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
  UseInterceptors,
} from '@nestjs/common';
import { ApiOperation, ApiTags } from '@nestjs/swagger';
import { MoviesService } from './movies.service';
import { CreateMovieDto } from './dto/create-movie.dto';
import { CacheInterceptor, CacheKey, CacheTTL } from '@nestjs/cache-manager';

@Controller('movies')
@ApiTags('movies')
export class MoviesController {
  constructor(private readonly moviesService: MoviesService) {} // DI(Dependency Injection)

  @UseInterceptors(CacheInterceptor)
  @CacheKey('movies:list')
  @CacheTTL(60_000)
  @Get()
  @ApiOperation({ summary: 'Get all movies' })
  findAll() {
    return this.moviesService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a movie by id' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    //ParseIntPipe: id를 number로 변환+검증
    return this.moviesService.findOne(id);
  }
  @Post()
  @ApiOperation({ summary: 'Create a movie' })
  create(@Body() dto: CreateMovieDto) {
    return this.moviesService.create(dto);
  }
}
