import { http } from "../../shared/api/http";
import type { Exercise } from "../../shared/api/types";

export function getExercises() {
  return http<Exercise[]>("/exercises");
}

export function seedExercises() {
  return http<{ seeded: boolean }>("/exercises/seed", { method: "POST" });
}
