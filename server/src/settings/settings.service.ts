import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';

import {
  Settings,
  SettingsDocument,
  DayKey,
  DaySlots,
  Weekday,
} from './settings.schema';

function defaultDays() {
  const empty = () => [] as Types.ObjectId[];

  return {
    D1_ME_UPPER: {
      main: empty(),
      supplemental: empty(),
      row: empty(),
      rearDelt: empty(),
      traps: empty(),
      biceps: empty(),
    },
    D2_DE_LOWER: {
      jumps: empty(),
      unilateral: empty(),
      hipExtension: empty(),
      abs: empty(),
    },
    D3_REP_UPPER: {
      repPress: empty(),
      verticalPull: empty(),
      rearDelt: empty(),
      medialDelt: empty(),
      trapsArms: empty(),
      grip: empty(),
    },
    D4_ME_LOWER: {
      main: empty(),
      unilateral: empty(),
      posteriorChain: empty(),
      absCircuit: empty(),
    },
  } as const;
}

function defaultSchedule() {
  return {
    mon: 'D1_ME_UPPER',
    tue: 'D2_DE_LOWER',
    wed: null,
    thu: 'D3_REP_UPPER',
    fri: 'D4_ME_LOWER',
    sat: null,
    sun: null,
  } as const;
}

@Injectable()
export class SettingsService {
  constructor(
    @InjectModel(Settings.name)
    private settingsModel: Model<SettingsDocument>,
  ) {}

  async getOrCreate(userId: string) {
    const uid = new Types.ObjectId(userId);
    const existing = await this.settingsModel.findOne({ userId: uid }).exec();

    if (!existing) {
      const created = await this.settingsModel.create({
        userId: uid,
        unit: 'kg',
        schedule: defaultSchedule(),
        days: defaultDays(),
      });
      return created.toObject();
    }

    let changed = false;

    if (!existing.schedule) {
      existing.set('schedule', defaultSchedule());
      changed = true;
    }

    if (!existing.days) {
      existing.set('days', defaultDays());
      changed = true;
    }

    if (!existing.unit) {
      existing.set('unit', 'kg');
      changed = true;
    }

    if (changed) {
      await existing.save();
    }

    return existing.toObject();
  }

  async update(
    userId: string,
    patch: Partial<{
      unit: 'kg' | 'lbs';
      days: Record<DayKey, DaySlots>;
      schedule: Partial<Record<Weekday, DayKey | null>>;
    }>,
  ) {
    const uid = new Types.ObjectId(userId);
    const current = await this.getOrCreate(userId);

    const next = {
      unit: patch.unit ?? current.unit,
      days: patch.days ?? current.days,
      schedule: {
        ...current.schedule,
        ...(patch.schedule ?? {}),
      },
    };

    return this.settingsModel
      .findOneAndUpdate({ userId: uid }, next, { new: true, upsert: true })
      .lean()
      .exec();
  }
}
