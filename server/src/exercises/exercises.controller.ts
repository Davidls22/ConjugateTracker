import { Controller, Get, Post } from '@nestjs/common';
import { ExercisesService } from './exercises.service';

@Controller('exercises')
export class ExercisesController {
  constructor(private exerciseService: ExercisesService) {}

  @Get()
  findAll() {
    return this.exerciseService.findAll();
  }

  @Post('seed')
  seed() {
    return this.exerciseService.seed();
  }
}
