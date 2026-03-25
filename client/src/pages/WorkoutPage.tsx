import { useState } from "react";
import { useParams, useNavigate } from "react-router";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getWorkout, logSet, finishWorkout } from "../features/workouts/api";
import { getExercises } from "../features/exercises/api";
import { getSettings } from "../features/settings/api";
import { DAYS } from "../shared/program";
import type { DayKey, Exercise, WorkoutSessionDto } from "../shared/api/types";

function SlotLogger({
  slotKey,
  slotLabel,
  scheme,
  exercise,
  session,
  defaultUnit,
}: {
  slotKey: string;
  slotLabel: string;
  scheme: string;
  exercise: Exercise | undefined;
  session: WorkoutSessionDto;
  defaultUnit: "kg" | "lbs";
}) {
  const qc = useQueryClient();
  const entry = session.entries.find((e) => e.slotKey === slotKey);
  const sets = entry?.sets ?? [];

  const [weight, setWeight] = useState(() =>
    sets.length ? String(sets[sets.length - 1].weight) : "",
  );
  const [reps, setReps] = useState(() =>
    sets.length ? String(sets[sets.length - 1].reps) : "",
  );

  const add = useMutation({
    mutationFn: () =>
      logSet(session._id, slotKey, Number(reps), Number(weight), defaultUnit),
    onSuccess: (updated) => {
      qc.setQueryData(["workout", session._id], updated);
      setReps("");
    },
  });

  const isFinished = !!session.finishedAt;

  return (
    <div className="rounded-xl border bg-white p-4 space-y-3">
      <div>
        <div className="flex items-baseline justify-between">
          <h3 className="font-medium text-gray-900">{slotLabel}</h3>
          <span className="text-xs text-gray-400">{scheme}</span>
        </div>
        <p className="text-sm text-teal-600 mt-0.5">
          {exercise?.name ?? "Unknown exercise"}
        </p>
      </div>

      {sets.length > 0 && (
        <div className="space-y-1">
          {sets.map((s, i) => (
            <div
              key={i}
              className="flex items-center gap-3 text-sm py-1 px-2 rounded bg-gray-50"
            >
              <span className="text-gray-400 w-6 text-right font-mono text-xs">
                {i + 1}
              </span>
              <span className="font-medium text-gray-800">
                {s.weight} {s.unit}
              </span>
              <span className="text-gray-500">× {s.reps}</span>
            </div>
          ))}
        </div>
      )}

      {!isFinished && (
        <div className="flex items-end gap-2">
          <div className="flex-1">
            <label className="text-xs text-gray-500">
              Weight ({defaultUnit})
            </label>
            <input
              type="number"
              inputMode="decimal"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
            />
          </div>
          <div className="w-20">
            <label className="text-xs text-gray-500">Reps</label>
            <input
              type="number"
              inputMode="numeric"
              value={reps}
              onChange={(e) => setReps(e.target.value)}
              className="w-full rounded-lg border px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
            />
          </div>
          <button
            onClick={() => add.mutate()}
            disabled={!weight || !reps || add.isPending}
            className="px-4 py-2 bg-teal-600 text-white text-sm font-medium rounded-lg hover:bg-teal-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            +
          </button>
        </div>
      )}
    </div>
  );
}

export default function WorkoutPage() {
  const { id } = useParams<{ id: string }>();
  const nav = useNavigate();
  const qc = useQueryClient();

  const workout = useQuery({
    queryKey: ["workout", id],
    queryFn: () => getWorkout(id!),
  });
  const exercises = useQuery({ queryKey: ["exercises"], queryFn: getExercises });
  const settings = useQuery({ queryKey: ["settings"], queryFn: getSettings });

  const finish = useMutation({
    mutationFn: () => finishWorkout(id!),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ["workout", id] });
      qc.invalidateQueries({ queryKey: ["history"] });
      nav("/", { replace: true });
    },
  });

  if (workout.isLoading || exercises.isLoading || settings.isLoading)
    return <p className="text-gray-400 py-8 text-center">Loading...</p>;
  if (workout.isError)
    return <p className="text-red-500 py-8">{String(workout.error)}</p>;

  const session = workout.data!;
  const day = DAYS[session.dayKey as DayKey];
  const exMap = new Map((exercises.data ?? []).map((e) => [e._id, e]));
  const unit = settings.data?.unit ?? "kg";
  const isFinished = !!session.finishedAt;

  const totalSets = session.entries.reduce((n, e) => n + e.sets.length, 0);
  const elapsed = session.finishedAt
    ? new Date(session.finishedAt).getTime() - new Date(session.startedAt).getTime()
    : Date.now() - new Date(session.startedAt).getTime();
  const mins = Math.round(elapsed / 60000);

  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">
            {day?.label ?? session.dayKey}
          </h1>
          <p className="text-sm text-gray-500 mt-0.5">
            {new Date(session.startedAt).toLocaleDateString("en-AU", {
              weekday: "short",
              day: "numeric",
              month: "short",
            })}
            {" · "}
            {mins} min{isFinished ? " total" : " elapsed"}
            {" · "}
            {totalSets} set{totalSets !== 1 ? "s" : ""}
          </p>
        </div>
        {isFinished && (
          <span className="text-xs font-medium bg-green-100 text-green-700 px-2 py-1 rounded-full">
            Completed
          </span>
        )}
      </div>

      <div className="space-y-3">
        {(day?.slots ?? []).map((slot) => (
          <SlotLogger
            key={slot.key}
            slotKey={slot.key}
            slotLabel={slot.label}
            scheme={slot.scheme}
            exercise={exMap.get(session.selections[slot.key])}
            session={session}
            defaultUnit={unit}
          />
        ))}
      </div>

      {!isFinished && (
        <button
          onClick={() => finish.mutate()}
          disabled={finish.isPending}
          className="w-full bg-gray-900 text-white font-medium py-3 rounded-lg hover:bg-gray-800 disabled:opacity-40 transition-colors"
        >
          {finish.isPending ? "Finishing..." : "Finish Workout"}
        </button>
      )}

      {finish.isError && (
        <p className="text-red-500 text-sm">{String(finish.error)}</p>
      )}
    </div>
  );
}
