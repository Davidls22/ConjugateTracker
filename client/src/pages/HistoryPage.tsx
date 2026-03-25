import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { getHistory } from "../features/workouts/api";
import { DAYS } from "../shared/program";
import type { DayKey } from "../shared/api/types";

export default function HistoryPage() {
  const history = useQuery({ queryKey: ["history"], queryFn: getHistory });

  if (history.isLoading)
    return <p className="text-gray-400 py-8 text-center">Loading...</p>;
  if (history.isError)
    return <p className="text-red-500 py-8">{String(history.error)}</p>;

  const sessions = history.data ?? [];

  if (sessions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500">No workouts yet.</p>
        <Link
          to="/"
          className="text-teal-600 text-sm mt-2 inline-block hover:underline"
        >
          Start your first workout
        </Link>
      </div>
    );
  }

  const grouped = new Map<string, typeof sessions>();
  for (const s of sessions) {
    const month = new Date(s.startedAt).toLocaleDateString("en-AU", {
      month: "long",
      year: "numeric",
    });
    if (!grouped.has(month)) grouped.set(month, []);
    grouped.get(month)!.push(s);
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">History</h1>

      {[...grouped.entries()].map(([month, items]) => (
        <div key={month}>
          <h2 className="text-xs font-medium uppercase tracking-wide text-gray-400 mb-2">
            {month}
          </h2>
          <div className="space-y-2">
            {items.map((s) => {
              const day = DAYS[s.dayKey as DayKey];
              const totalSets = s.entries.reduce(
                (n, e) => n + e.sets.length,
                0,
              );
              return (
                <Link
                  key={s._id}
                  to={`/workout/${s._id}`}
                  className="block rounded-xl border bg-white p-4 hover:bg-gray-50 transition-colors"
                >
                  <div className="flex items-baseline justify-between">
                    <span className="font-medium text-gray-900">
                      {day?.label ?? s.dayKey}
                    </span>
                    <span className="text-xs text-gray-400">
                      {new Date(s.startedAt).toLocaleDateString("en-AU", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-gray-500 mt-0.5">
                    {s.entries.length} exercise
                    {s.entries.length !== 1 ? "s" : ""}
                    {" · "}
                    {totalSets} set{totalSets !== 1 ? "s" : ""}
                    {s.finishedAt ? "" : " · in progress"}
                  </p>
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
