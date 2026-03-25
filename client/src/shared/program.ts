import type { DayKey } from "./api/types";

export type SlotConfig = {
  key: string;
  label: string;
  scheme: string;
  categories: string[];
};

export type DayConfig = {
  label: string;
  shortLabel: string;
  slots: SlotConfig[];
};

export const DAYS: Record<DayKey, DayConfig> = {
  D1_ME_UPPER: {
    label: "Max-Effort Upper Body",
    shortLabel: "ME Upper",
    slots: [
      {
        key: "main",
        label: "Max-Effort Exercise",
        scheme: "Work up to 3-5 RM",
        categories: ["bench_press", "vertical_pull"],
      },
      {
        key: "supplemental",
        label: "Supplemental Exercise",
        scheme: "2 × 15-20 reps",
        categories: ["supplemental_press", "vertical_pull"],
      },
      {
        key: "row",
        label: "Horizontal Pull",
        scheme: "3-4 × 8-12 (superset w/ rear delt)",
        categories: ["horizontal_pull"],
      },
      {
        key: "rearDelt",
        label: "Rear Delt",
        scheme: "3-4 × 8-12 (superset w/ row)",
        categories: ["rear_delt"],
      },
      {
        key: "traps",
        label: "Traps",
        scheme: "3-4 × 8-15",
        categories: ["traps"],
      },
      {
        key: "biceps",
        label: "Elbow Flexor",
        scheme: "3-4 × 8-15",
        categories: ["biceps"],
      },
    ],
  },

  D2_DE_LOWER: {
    label: "Dynamic-Effort Lower Body",
    shortLabel: "DE Lower",
    slots: [
      {
        key: "jumps",
        label: "Jump Training",
        scheme: "5-8 × 1-3 jumps",
        categories: ["jump"],
      },
      {
        key: "unilateral",
        label: "Unilateral Exercise (added ROM)",
        scheme: "2-3 × 8-10",
        categories: ["unilateral_lower"],
      },
      {
        key: "hipExtension",
        label: "Hip Extension",
        scheme: "3 × 8-12",
        categories: ["hip_extension"],
      },
      {
        key: "abs",
        label: "Weighted Abdominals",
        scheme: "4 × 10-15",
        categories: ["abs"],
      },
    ],
  },

  D3_REP_UPPER: {
    label: "Repetition Upper Body",
    shortLabel: "Rep Upper",
    slots: [
      {
        key: "repPress",
        label: "Repetition Exercise",
        scheme: "3 × max reps OR 4 × 12-15",
        categories: ["supplemental_press", "vertical_pull"],
      },
      {
        key: "verticalPull",
        label: "Vertical Pull",
        scheme: "3-4 × 8-12 (superset w/ rear delt)",
        categories: ["vertical_pull"],
      },
      {
        key: "rearDelt",
        label: "Rear Delt",
        scheme: "3-4 × 8-12 (superset w/ vertical pull)",
        categories: ["rear_delt"],
      },
      {
        key: "medialDelt",
        label: "Medial Delts",
        scheme: "4 × 8-12",
        categories: ["medial_delt"],
      },
      {
        key: "trapsArms",
        label: "Traps / Arms Superset",
        scheme: "3 supersets × 8-10",
        categories: ["traps", "biceps", "triceps"],
      },
      {
        key: "grip",
        label: "Grip / Forearms",
        scheme: "2-3 sets",
        categories: ["grip"],
      },
    ],
  },

  D4_ME_LOWER: {
    label: "Max-Effort Lower Body",
    shortLabel: "ME Lower",
    slots: [
      {
        key: "main",
        label: "Max-Effort Lift",
        scheme: "Work up to 3-5 RM",
        categories: ["squat", "deadlift"],
      },
      {
        key: "unilateral",
        label: "Unilateral Movement",
        scheme: "3 × 6-12",
        categories: ["unilateral_lower"],
      },
      {
        key: "posteriorChain",
        label: "Hamstring / Posterior Chain",
        scheme: "3 × 8-12",
        categories: ["hip_extension"],
      },
      {
        key: "absCircuit",
        label: "Ab Circuit",
        scheme: "2-3 circuits × 10-20 reps each",
        categories: ["abs"],
      },
    ],
  },
};

export const DAY_LABELS: Record<DayKey, string> = {
  D1_ME_UPPER: "Max-Effort Upper Body",
  D2_DE_LOWER: "Dynamic-Effort Lower Body",
  D3_REP_UPPER: "Repetition Upper Body",
  D4_ME_LOWER: "Max-Effort Lower Body",
};

export const WEEKDAY_LABELS: Record<string, string> = {
  mon: "Monday",
  tue: "Tuesday",
  wed: "Wednesday",
  thu: "Thursday",
  fri: "Friday",
  sat: "Saturday",
  sun: "Sunday",
};

export const WEEKDAYS = ["mon", "tue", "wed", "thu", "fri", "sat", "sun"] as const;

export const DAY_KEYS: DayKey[] = [
  "D1_ME_UPPER",
  "D2_DE_LOWER",
  "D3_REP_UPPER",
  "D4_ME_LOWER",
];
