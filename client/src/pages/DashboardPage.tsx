import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { getToday, getHistory } from "../features/workouts/api";
import { DAYS, WEEKDAY_LABELS } from "../shared/program";

export default function DashboardPage() {
  const today = useQuery({ queryKey: ["today"], queryFn: getToday });
  const history = useQuery({ queryKey: ["history"], queryFn: getHistory });

  if (today.isLoading)
    return <p className="text-gray-400 py-8 text-center">Loading...</p>;
  if (today.isError)
    return <p className="text-red-500 py-8 text-center">{String(today.error)}</p>;

  const data = today.data!;
  const weekdayLabel = WEEKDAY_LABELS[data.weekday] ?? data.weekday;

  const lastWorkout = history.data?.[0];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">{weekdayLabel}</h1>
        <p className="text-gray-500 text-sm mt-1">
          {new Date().toLocaleDateString("en-AU", {
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      {data.isTrainingDay ? (
        <div className="rounded-xl border bg-white p-6 space-y-4">
          <div>
            <p className="text-xs font-medium uppercase tracking-wide text-teal-600">
              Today's Workout
            </p>
            <h2 className="text-xl font-semibold text-gray-900 mt-1">
              {DAYS[data.dayKey].label}
            </h2>
          </div>

          <div className="space-y-1">
            {DAYS[data.dayKey].slots.map((slot) => (
              <div
                key={slot.key}
                className="flex items-baseline justify-between text-sm py-1"
              >
                <span className="text-gray-700">{slot.label}</span>
                <span className="text-gray-400 text-xs">{slot.scheme}</span>
              </div>
            ))}
          </div>

          <Link
            to={`/workout/start/${data.dayKey}`}
            className="block w-full text-center bg-teal-600 text-white font-medium py-3 rounded-lg hover:bg-teal-700 transition-colors"
          >
            Start Workout
          </Link>
        </div>
      ) : (
        <div className="rounded-xl border bg-white p-6 text-center">
          <p className="text-lg font-medium text-gray-700">Rest Day</p>
          <p className="text-sm text-gray-400 mt-1">Recover and come back stronger.</p>
          <div className="mt-4 flex justify-center gap-2">
            {(["D1_ME_UPPER", "D2_DE_LOWER", "D3_REP_UPPER", "D4_ME_LOWER"] as const).map(
              (dk) => (
                <Link
                  key={dk}
                  to={`/workout/start/${dk}`}
                  className="text-xs px-3 py-1.5 rounded-md border text-gray-600 hover:bg-gray-50 transition-colors"
                >
                  {DAYS[dk].shortLabel}
                </Link>
              ),
            )}
          </div>
        </div>
      )}

      {lastWorkout && (
        <div className="rounded-xl border bg-white p-5">
          <p className="text-xs font-medium uppercase tracking-wide text-gray-400 mb-2">
            Last Workout
          </p>
          <Link
            to={`/workout/${lastWorkout._id}`}
            className="block hover:bg-gray-50 -m-2 p-2 rounded-lg transition-colors"
          >
            <div className="flex items-baseline justify-between">
              <span className="font-medium text-gray-900">
                {DAYS[lastWorkout.dayKey]?.label ?? lastWorkout.dayKey}
              </span>
              <span className="text-xs text-gray-400">
                {new Date(lastWorkout.startedAt).toLocaleDateString("en-AU", {
                  day: "numeric",
                  month: "short",
                })}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-0.5">
              {lastWorkout.entries.length} exercise
              {lastWorkout.entries.length !== 1 ? "s" : ""} logged
              {lastWorkout.finishedAt ? "" : " · in progress"}
            </p>
          </Link>
        </div>
      )}
    </div>
  );
}
