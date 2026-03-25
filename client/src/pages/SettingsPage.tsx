import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getSettings, patchSettings } from "../features/settings/api";
import { WEEKDAYS, WEEKDAY_LABELS, DAY_KEYS, DAY_LABELS } from "../shared/program";
import type { DayKey, Weekday } from "../shared/api/types";

export default function SettingsPage() {
  const qc = useQueryClient();
  const settings = useQuery({ queryKey: ["settings"], queryFn: getSettings });

  const update = useMutation({
    mutationFn: patchSettings,
    onSuccess: () => qc.invalidateQueries({ queryKey: ["settings"] }),
  });

  if (settings.isLoading)
    return <p className="text-gray-400 py-8 text-center">Loading...</p>;
  if (settings.isError)
    return <p className="text-red-500 py-8">{String(settings.error)}</p>;

  const data = settings.data!;

  function setUnit(unit: "kg" | "lbs") {
    update.mutate({ unit });
  }

  function setScheduleDay(weekday: Weekday, value: DayKey | null) {
    update.mutate({
      schedule: { ...data.schedule, [weekday]: value },
    });
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <div className="rounded-xl border bg-white p-5 space-y-3">
        <h2 className="font-medium text-gray-900">Unit</h2>
        <div className="flex gap-2">
          {(["kg", "lbs"] as const).map((u) => (
            <button
              key={u}
              onClick={() => setUnit(u)}
              className={`px-4 py-2 rounded-lg text-sm font-medium border transition-colors ${
                data.unit === u
                  ? "bg-teal-600 text-white border-teal-600"
                  : "bg-white text-gray-700 hover:bg-gray-50"
              }`}
            >
              {u}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-xl border bg-white p-5 space-y-3">
        <h2 className="font-medium text-gray-900">Weekly Schedule</h2>
        <p className="text-sm text-gray-500">
          Assign a workout day or rest day to each day of the week.
        </p>

        <div className="space-y-2">
          {WEEKDAYS.map((wd) => (
            <div
              key={wd}
              className="flex items-center justify-between gap-3 py-1"
            >
              <span className="text-sm font-medium text-gray-700 w-24">
                {WEEKDAY_LABELS[wd]}
              </span>
              <select
                value={data.schedule[wd as Weekday] ?? ""}
                onChange={(e) =>
                  setScheduleDay(
                    wd as Weekday,
                    e.target.value ? (e.target.value as DayKey) : null,
                  )
                }
                className="flex-1 rounded-lg border px-3 py-2 text-sm bg-white outline-none focus:ring-2 focus:ring-teal-500/30 focus:border-teal-500"
              >
                <option value="">Rest Day</option>
                {DAY_KEYS.map((dk) => (
                  <option key={dk} value={dk}>
                    {DAY_LABELS[dk]}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      </div>

      {update.isError && (
        <p className="text-red-500 text-sm">{String(update.error)}</p>
      )}
    </div>
  );
}
