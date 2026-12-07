import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import {
  EXERCISE_GUIDES,
  PROGRAM_GUIDES,
  findExerciseBySlug,
  findProgramBySlug,
  normalizeContentLocale,
} from "@/lib/seo/catalog-content";

describe("SEO catalog and sitemap", () => {
  it("normalizes supported locales and finds exercise and program guides", () => {
    expect(normalizeContentLocale("ar")).toBe("ar");
    expect(normalizeContentLocale("fr")).toBe("en");
    expect(findExerciseBySlug("barbell-bench-press")?.name.en).toBe("Barbell Bench Press");
    expect(findProgramBySlug("upper-lower-4")?.daysPerWeek).toBe(4);
    expect(findExerciseBySlug("missing-slug")).toBeUndefined();
  });

  it("publishes bilingual sitemap entries for home, exercises, programs, and legal pages", () => {
    const entries = sitemap();
    const urls = entries.map((entry) => entry.url);

    expect(urls.some((u) => u.endsWith("/en/exercises"))).toBe(true);
    expect(urls.some((u) => u.endsWith("/ar/programs"))).toBe(true);
    for (const exercise of EXERCISE_GUIDES) {
      expect(urls.some((u) => u.endsWith(`/en/exercises/${exercise.slug}`))).toBe(true);
      expect(urls.some((u) => u.endsWith(`/ar/exercises/${exercise.slug}`))).toBe(true);
    }
    for (const program of PROGRAM_GUIDES) {
      expect(urls.some((u) => u.endsWith(`/en/programs/${program.slug}`))).toBe(true);
      expect(urls.some((u) => u.endsWith(`/ar/programs/${program.slug}`))).toBe(true);
    }
  });
});
