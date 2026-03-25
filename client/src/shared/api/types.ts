export type Weekday = "mon" | "tue" | "wed" | "thu" | "fri" | "sat" | "sun";
export type DayKey =
  | "D1_ME_UPPER"
  | "D2_DE_LOWER"
  | "D3_REP_UPPER"
  | "D4_ME_LOWER";
export type Unit = "kg" | "lbs";

export type Exercise = {
  _id: string;
  name: string;
  category: string;
};

export type SettingsDTO = {
  unit: Unit;
  schedule: Record<Weekday, DayKey | null>;
  days: Record<string, Record<string, string[]>>;
};

export type SetEntryDto = {
  reps: number;
  weight: number;
  unit: Unit;
};

export type WorkoutEntryDto = {
  slotKey: string;
  exerciseId: string;
  sets: SetEntryDto[];
};

export type WorkoutSessionDto = {
  _id: string;
  userId: string;
  createdAt: string;
  updatedAt: string;
  dayKey: DayKey;
  startedAt: string;
  selections: Record<string, string>;
  entries: WorkoutEntryDto[];
  finishedAt?: string;
};
