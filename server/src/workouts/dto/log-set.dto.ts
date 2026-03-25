import { IsIn, IsInt, IsNumber, IsString, Min } from 'class-validator';

export class LogSetDto {
  @IsString()
  slotKey: string;

  @IsInt()
  @Min(1)
  reps: number;

  @IsNumber()
  @Min(0)
  weight: number;

  @IsIn(['kg', 'lbs'])
  unit: 'kg' | 'lbs';
}
