import { Controller, Get, Put, Body, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from 'src/auth/jwt-auth.guard';
import { SettingsService } from './settings.service';
import { UpdateSettingsDto } from './dto/update-settings.dto';
import { AuthRequest } from 'src/auth/auth-request';

@Controller('settings')
@UseGuards(JwtAuthGuard)
export class SettingsController {
  constructor(private settingsService: SettingsService) {}

  @Get()
  get(@Req() req: AuthRequest) {
    return this.settingsService.getOrCreate(req.user.userId);
  }

  @Put()
  update(@Req() req: AuthRequest, @Body() dto: UpdateSettingsDto) {
    return this.settingsService.update(req.user.userId, dto);
  }
}
