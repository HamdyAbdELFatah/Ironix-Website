import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { EXERCISE_GUIDES, PROGRAM_GUIDES } from "@/lib/seo/catalog-content";
import { APP_CONFIG } from "@/lib/utils/constants";

const host = APP_CONFIG.url;

function buildAlternates(pathSuffix: string): Record<string, string> {
  const languages: Record<string, string> = {
    "x-default": `${host}/en${pathSuffix}`,
  };
  locales.forEach((locale) => {
    languages[locale] = `${host}/${locale}${pathSuffix}`;
  });
  return languages;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const lastModified = new Date();

  const homeLanguages = buildAlternates("");
  const privacyLanguages = buildAlternates("/privacy-policy");
  const termsLanguages = buildAlternates("/terms-of-service");
  const exercisesLanguages = buildAlternates("/exercises");
  const programsLanguages = buildAlternates("/programs");

  locales.forEach((locale) => {
    entries.push({
      url: `${host}/${locale}`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
      alternates: { languages: homeLanguages },
    });

    entries.push({
      url: `${host}/${locale}/exercises`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: { languages: exercisesLanguages },
    });

    EXERCISE_GUIDES.forEach((exercise) => {
      const suffix = `/exercises/${exercise.slug}`;
      entries.push({
        url: `${host}/${locale}${suffix}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: buildAlternates(suffix) },
      });
    });

    entries.push({
      url: `${host}/${locale}/programs`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
      alternates: { languages: programsLanguages },
    });

    PROGRAM_GUIDES.forEach((program) => {
      const suffix = `/programs/${program.slug}`;
      entries.push({
        url: `${host}/${locale}${suffix}`,
        lastModified,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: { languages: buildAlternates(suffix) },
      });
    });

    entries.push({
      url: `${host}/${locale}/privacy-policy`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
      alternates: { languages: privacyLanguages },
    });

    entries.push({
      url: `${host}/${locale}/terms-of-service`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.3,
      alternates: { languages: termsLanguages },
    });
  });

  return entries;
}
