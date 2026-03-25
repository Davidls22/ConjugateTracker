import {
  Body,
  Get,
  Post,
  Controller,
  Param,
  Put,
  Req,
  UseGuards,
} from '@nestjs/common';
import { WorkoutsService } from './workouts.service';
import { StartWorkoutDto } from './dto/start-workout.dto';
import { LogSetDto } from './dto/log-set.dto';
import { AuthRequest } from 'src/auth/auth-request';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';

@Controller('workouts')
@UseGuards(JwtAuthGuard)
export class WorkoutsController {
  constructor(private workoutsService: WorkoutsService) {}

  @Get('today')
  today(@Req() req: AuthRequest) {
    return this.workoutsService.getToday(req.user.userId);
  }

  @Post('start')
  start(@Req() req: AuthRequest, @Body() dto: StartWorkoutDto) {
    return this.workoutsService.start(
      req.user.userId,
      dto.dayKey,
      dto.selections,
    );
  }

  @Get('history')
  history(@Req() req: AuthRequest) {
    return this.workoutsService.history(req.user.userId);
  }

  @Get(':id')
  getOne(@Req() req: AuthRequest, @Param('id') id: string) {
    return this.workoutsService.getOne(req.user.userId, id);
  }

  @Put(':id/finish')
  finish(@Req() req: AuthRequest, @Param('id') id: string) {
    return this.workoutsService.finish(req.user.userId, id);
  }

  @Put(':id/log-set')
  logSet(
    @Req() req: AuthRequest,
    @Param('id') id: string,
    @Body() dto: LogSetDto,
  ) {
    return this.workoutsService.logSet(req.user.userId, id, dto);
  }
}
