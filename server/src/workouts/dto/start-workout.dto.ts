import { IsIn, IsObject } from 'class-validator';
import type { DayKey } from 'src/settings/settings.schema';

export class StartWorkoutDto {
  @IsIn(['D1_ME_UPPER', 'D2_DE_LOWER', 'D3_REP_UPPER', 'D4_ME_LOWER'])
  dayKey: DayKey;

  @IsObject()
  selections: Record<string, string>;
}
