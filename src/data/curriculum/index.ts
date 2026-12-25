import { phase0 } from "./phase-0";
import { phase1 } from "./phase-1";
import { phase2 } from "./phase-2";
import { phase3 } from "./phase-3";
import { phase4 } from "./phase-4";
import { phase5 } from "./phase-5";
import { phase6 } from "./phase-6";
import { phase7 } from "./phase-7";
import { phase8 } from "./phase-8";
import { LESSON_CONTENT_PART_1 } from "./lesson-content-1";
import { LESSON_CONTENT_PART_2 } from "./lesson-content-2";
import type { Lesson, Phase } from "@/types/curriculum";

const CONTENT_MAP = {
  ...LESSON_CONTENT_PART_1,
  ...LESSON_CONTENT_PART_2,
};

function enrichPhase(phase: Phase): Phase {
  return {
    ...phase,
    lessons: phase.lessons.map((lesson) => {
      const extra = CONTENT_MAP[lesson.slug];
      return {
        ...lesson,
        readingMaterial: extra?.readingMaterial ?? lesson.readingMaterial,
        quiz: extra?.quiz ?? lesson.quiz,
      };
    }),
  };
}

export const CURRICULUM_PHASES: Phase[] = [
  enrichPhase(phase0),
  enrichPhase(phase1),
  enrichPhase(phase2),
  enrichPhase(phase3),
  enrichPhase(phase4),
  enrichPhase(phase5),
  enrichPhase(phase6),
  enrichPhase(phase7),
  enrichPhase(phase8),
];

export const ALL_LESSONS: Lesson[] = CURRICULUM_PHASES.flatMap((p) => p.lessons);

export function getLessonBySlug(slug: string): Lesson | undefined {
  return ALL_LESSONS.find((l) => l.slug === slug);
}

export function getNextLesson(currentSlug: string): Lesson | undefined {
  const idx = ALL_LESSONS.findIndex((l) => l.slug === currentSlug);
  if (idx === -1 || idx + 1 >= ALL_LESSONS.length) return undefined;
  return ALL_LESSONS[idx + 1];
}

export function getPhaseById(phaseId: string): Phase | undefined {
  return CURRICULUM_PHASES.find((p) => p.id === phaseId);
}
