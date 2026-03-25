import { http } from "../../shared/api/http";
import type { DayKey, WorkoutSessionDto } from "../../shared/api/types";

export type Today =
  | { isTrainingDay: false; weekday: string }
  | { isTrainingDay: true; weekday: string; dayKey: DayKey };

export function getToday() {
  return http<Today>("/workouts/today");
}

export function startWorkout(
  dayKey: DayKey,
  selections: Record<string, string>,
) {
  return http<{ sessionId: string }>("/workouts/start", {
    method: "POST",
    json: { dayKey, selections },
  });
}

export function getWorkout(id: string) {
  return http<WorkoutSessionDto>(`/workouts/${id}`);
}

export function logSet(
  sessionId: string,
  slotKey: string,
  reps: number,
  weight: number,
  unit: "kg" | "lbs",
) {
  return http<WorkoutSessionDto>(`/workouts/${sessionId}/log-set`, {
    method: "PUT",
    json: { slotKey, reps, weight, unit },
  });
}

export function finishWorkout(sessionId: string) {
  return http<WorkoutSessionDto>(`/workouts/${sessionId}/finish`, {
    method: "PUT",
  });
}

export function getHistory() {
  return http<WorkoutSessionDto[]>("/workouts/history");
}
