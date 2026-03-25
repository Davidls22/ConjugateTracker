import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useQuery, useMutation } from "@tanstack/react-query";
import { getExercises } from "../features/exercises/api";
import { startWorkout } from "../features/workouts/api";
import { DAYS } from "../shared/program";
import type { DayKey, Exercise } from "../shared/api/types";

export default function WorkoutStartPage() {
  const { dayKey } = useParams<{ dayKey: string }>();
  const nav = useNavigate();
  const day = DAYS[dayKey as DayKey];

  const exercises = useQuery({ queryKey: ["exercises"], queryFn: getExercises });
  const [selections, setSelections] = useState<Record<string, string>>({});

  const start = useMutation({
    mutationFn: () => startWorkout(dayKey as DayKey, selections),
    onSuccess: (data) => nav(`/workout/${data.sessionId}`, { replace: true }),
  });

  if (!day) return <p className="text-red-500 py-8">Unknown day: {dayKey}</p>;
  if (exercises.isLoading)
    return <p className="text-gray-400 py-8 text-center">Loading exercises...</p>;

  const allExercises = exercises.data ?? [];

  function exercisesForSlot(categories: string[]): Exercise[] {
    return allExercises.filter((e) => categories.includes(e.category));
  }

  const allSelected = day.slots.every((s) => selections[s.key]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{day.label}</h1>
        <p className="text-sm text-gray-500 mt-1">
          Select an exercise for each slot, then start your workout.
        </p>
      </div>

      <div className="space-y-3">
        {day.slots.map((slot) => {
          const options = exercisesForSlot(slot.categories);
          return (
            <div key={slot.key} className="rounded-xl border bg-white p-4">
              <div className="flex items-baseline justify-between mb-2">
                <label className="font-medium text-gray-900">{slot.label}</label>
                <span className="text-xs text-gray-400">{slot.scheme}</span>
              </div>
              <select
                value={selections[slot.key] ?? ""}
                onChange={(e) =>
                  setSelections((prev) => ({ ...prev, [slot.key]: e.target.value }))
                }
                className="w-full rounded-lg border px-3 py-2 text-sm bg-white outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
              >
                <option value="">Choose exercise...</option>
                {options.map((ex) => (
                  <option key={ex._id} value={ex._id}>
                    {ex.name}
                  </option>
                ))}
              </select>
            </div>
          );
        })}
      </div>

      {start.isError && (
        <p className="text-red-500 text-sm">{String(start.error)}</p>
      )}

      <button
        onClick={() => start.mutate()}
        disabled={!allSelected || start.isPending}
        className="w-full bg-teal-600 text-white font-medium py-3 rounded-lg hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        {start.isPending ? "Starting..." : "Begin Workout"}
      </button>
    </div>
  );
}
