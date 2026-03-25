import { IsIn, IsObject, IsOptional } from 'class-validator';

export class UpdateSettingsDto {
  @IsOptional()
  @IsIn(['kg', 'lbs'])
  unit?: 'kg' | 'lbs';

  @IsOptional()
  @IsObject()
  days?: Record<string, any>;

  @IsOptional()
  @IsObject()
  schedule?: Record<string, string | null>;
}
