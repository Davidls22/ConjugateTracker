import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import {
  WorkoutSession,
  WorkoutSessionDocument,
  WorkoutEntry,
} from './workouts.schema';
import type { DayKey } from 'src/settings/settings.schema';
import { SettingsService } from 'src/settings/settings.service';
import { BadRequestException, NotFoundException } from '@nestjs/common';
import type { LogSetDto } from './dto/log-set.dto';

@Injectable()
export class WorkoutsService {
  constructor(
    @InjectModel(WorkoutSession.name)
    private workoutModel: Model<WorkoutSessionDocument>,
    private settingsService: SettingsService,
  ) {}

  private weekdayKey(): 'sun' | 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' {
    const d = new Date().getDay();
    return d === 0
      ? 'sun'
      : d === 1
        ? 'mon'
        : d === 2
          ? 'tue'
          : d === 3
            ? 'wed'
            : d === 4
              ? 'thu'
              : d === 5
                ? 'fri'
                : 'sat';
  }

  async getToday(userId: string) {
    const settings = await this.settingsService.getOrCreate(userId);
    const wk = this.weekdayKey();

    const dayKey = settings.schedule[wk];
    if (!dayKey) return { isTrainingDay: false, weekday: wk };

    return { isTrainingDay: true, weekday: wk, dayKey };
  }

  async start(
    userId: string,
    dayKey: DayKey,
    selections: Record<string, string>,
  ) {
    const uid = new Types.ObjectId(userId);
    const selectionsAsObjectIds: Record<string, Types.ObjectId> = {};

    for (const [slotKey, exerciseId] of Object.entries(selections)) {
      selectionsAsObjectIds[slotKey] = new Types.ObjectId(exerciseId);
    }
    const created = await this.workoutModel.create({
      userId: uid,
      dayKey,
      startedAt: new Date(),
      selections: selectionsAsObjectIds,
    });

    return { sessionId: created._id.toString() };
  }

  async history(userId: string) {
    const uid = new Types.ObjectId(userId);

    return this.workoutModel
      .find({ userId: uid })
      .sort({ startedAt: -1 })
      .limit(50)
      .lean()
      .exec();
  }

  async getOne(userId: string, id: string) {
    if (!Types.ObjectId.isValid(id))
      throw new BadRequestException('Invalid id');
    const uid = new Types.ObjectId(userId);

    const session = await this.workoutModel
      .findOne({ _id: new Types.ObjectId(id), userId: uid })
      .lean()
      .exec();

    if (!session) throw new NotFoundException('Workout not found');
    return session;
  }

  async finish(userId: string, id: string) {
    if (!Types.ObjectId.isValid(id))
      throw new BadRequestException('Invalid id');
    const uid = new Types.ObjectId(userId);

    const session = await this.workoutModel
      .findOne({ _id: new Types.ObjectId(id), userId: uid })
      .exec();
    if (!session) throw new NotFoundException('Workout not found');

    session.set('finishedAt', new Date());
    await session.save();
    return session.toObject();
  }

  async logSet(userId: string, id: string, dto: LogSetDto) {
    if (!Types.ObjectId.isValid(id))
      throw new BadRequestException('Invalid id');
    const uid = new Types.ObjectId(userId);

    const session = await this.workoutModel
      .findOne({ _id: new Types.ObjectId(id), userId: uid })
      .exec();
    if (!session) throw new NotFoundException('Workout not found');

    const exerciseId = session.selections?.[dto.slotKey];
    if (!exerciseId) {
      throw new BadRequestException(`No selection for slotKey: ${dto.slotKey}`);
    }

    const entries: WorkoutEntry[] = session.entries ?? [];

    let entry = entries.find((e) => e.slotKey === dto.slotKey);

    if (!entry) {
      entry = { slotKey: dto.slotKey, exerciseId, sets: [] };
      entries.push(entry);
    }

    entry.sets.push({
      reps: dto.reps,
      weight: dto.weight,
      unit: dto.unit,
    });

    session.set('entries', entries);
    session.markModified('entries');
    await session.save();

    return session.toObject();
  }
}
