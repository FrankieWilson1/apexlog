/**
 * @file ExerciseTypeDEtector.ts
 * @description Utility function to determine the type of an exercise based on its name.
 *
 * @module utils/ExerciseTypeDEtector
 */

import type { ExerciseType } from "../types";

// WGER category names -> ExerciseType
const WGER_CATEGORY_MAP: Record<string, ExerciseType> = {
  cardio: "cardio",
  stretching: "flexibility",
};

const STRENGTH_EQUIPMENT_KEYWORDS = [
  "weighted",
  "barbell",
  "dumbbell",
  "kettlebell",
  "cable",
  "machine",
  "smith",
];

const BODYWEIGHT_NAME_KEYWORDS = [
  "push up",
  "pushup",
  "pull up",
  "pullup",
  "chin up",
  "chinup",
  "sit up",
  "situp",
  "plank",
  "burpee",
  "mountain climber",
  "bear crawl",
  "crunch",
  "dips",
];

export function detectExerciseType(
    name: string,
    wgerCategory?: string,
    equipment: string[] = []
): ExerciseType {
    if (wgerCategory) {
        const mapped = WGER_CATEGORY_MAP[wgerCategory.toLowerCase()];
        if (mapped) return mapped;
    }

    const lowerName = name.toLowerCase().replace(/-/g, " ");
    const lowerEquipment = equipment.map((item) => item.toLowerCase());

    const hasStrengthKeyword =
        STRENGTH_EQUIPMENT_KEYWORDS.some((kw) => lowerName.includes(kw)) ||
        lowerEquipment.some((item) =>
            STRENGTH_EQUIPMENT_KEYWORDS.some((kw) => item.includes(kw)),
        );
    if (hasStrengthKeyword) {
        return "strength";
    }

    if (lowerEquipment.some((item) => item.includes("bodyweight"))) {
        return "bodyweight";
    }

    if (BODYWEIGHT_NAME_KEYWORDS.some((kw) => lowerName.includes(kw))) {
        return "bodyweight";
    }

    return "strength";
}

/**
 * getDefualtTrackedFields
 *
 * Returns the default fields to track for a given exercise type.
 * Used to pre-select sensible defaults when a cardio exercise is added.
 *
 * @param type - The detected exercise type
 * @param name - The exercise name (used to specific defaults)
 * @returns string[] - Array of field names to track.
 */
export function getDefaultTrackedFields(type: string, name: string): string[] {
  const lower = name.toLowerCase();

  if (type === "strength") return [];

  if (type === "cardio") {
    // Distance-based cardio
    if (
      [
        "treadmill",
        "bike",
        "elliptical",
        "rowing",
        "run",
        "walk",
        "swim",
        "cycling",
        "spin",
      ].some((kw) => lower.includes(kw))
    ) {
      return ["distance", "duration"];
    }
    // Duration-only cardio
    return ["duration"];
  }

  if (type === "bodyweight") return ["reps"]; //  can switch to duration
  if (type === "flexibility") return ["duration"];

  return [];
}
