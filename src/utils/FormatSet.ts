import type { ExerciseSet } from "../types";

const TRACKED_FIELDS: Array<{ field: keyof ExerciseSet; unit: string }> = [
  { field: "duration", unit: "sec" },
  { field: "distance", unit: "km" },
  { field: "pace", unit: "min/km" },
  { field: "calories", unit: "kcal" },
  { field: "floors", unit: "floors" },
  { field: "laps", unit: "laps" },
  { field: "skips", unit: "skips" },
  { field: "reps", unit: "reps" },
  { field: "holdDuration", unit: "sec hold" },
];

export function formatTrackedFields(
  set: ExerciseSet,
  trackedFields: string[] = [],
): string {
  const parts: string[] = [];

  for (const { field, unit } of TRACKED_FIELDS) {
    if (!trackedFields.includes(field)) continue;
    const value = set[field];
    if (typeof value === "number" && value > 0) {
      parts.push(`${value} ${unit}`);
    }
  }

  return parts.length > 0 ? parts.join(" · ") : "—";
}
