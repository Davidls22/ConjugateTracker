import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

export type DayKey =
  | 'D1_ME_UPPER'
  | 'D2_DE_LOWER'
  | 'D3_REP_UPPER'
  | 'D4_ME_LOWER';

export type DaySlots = Record<string, Types.ObjectId[]>;
export type Weekday = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

@Schema({ timestamps: true })
export class Settings {
  @Prop({ enum: ['kg', 'lbs'], default: 'kg' })
  unit: 'kg' | 'lbs';

  @Prop({ type: Object, required: true })
  days: Record<DayKey, DaySlots>;

  @Prop({ type: Object, required: true })
  schedule: Record<Weekday, DayKey | null>;

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;
}

export type SettingsDocument = Settings & Document;
export const SettingsSchema = SchemaFactory.createForClass(Settings);
