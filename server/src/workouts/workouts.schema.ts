import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';
import type { DayKey } from 'src/settings/settings.schema';

export type SetEntry = {
  reps: number;
  weight: number;
  unit: 'kg' | 'lbs';
};

export type WorkoutEntry = {
  slotKey: string;
  exerciseId: Types.ObjectId;
  sets: SetEntry[];
};

@Schema({ timestamps: true })
export class WorkoutSession {
  @Prop({ required: true })
  dayKey: DayKey;

  @Prop({ required: true })
  startedAt: Date;

  @Prop({ type: Date })
  finishedAt?: Date;

  @Prop({ type: Object, required: true })
  selections: Record<string, Types.ObjectId>;

  @Prop({ type: [Object], default: [] })
  entries: WorkoutEntry[];

  @Prop({ type: Types.ObjectId, ref: 'User', required: true })
  userId: Types.ObjectId;
}

export type WorkoutSessionDocument = WorkoutSession & Document;
export const WorkoutSessionSchema =
  SchemaFactory.createForClass(WorkoutSession);
