import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, CheckCircle2, Dumbbell } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { locales } from "@/i18n/config";
import { APP_CONFIG } from "@/lib/utils/constants";
import {
  EXERCISE_GUIDES,
  findExerciseBySlug,
  normalizeContentLocale,
} from "@/lib/seo/catalog-content";

export const revalidate = 3600;

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    EXERCISE_GUIDES.map((exercise) => ({ locale, slug: exercise.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const exercise = findExerciseBySlug(slug);
  if (!exercise) return {};
  const lang = normalizeContentLocale(locale);
  const title = `${exercise.name[lang]} — ${APP_CONFIG.name}`;
  const description = exercise.summary[lang];
  const languages: Record<string, string> = {
    "x-default": `${APP_CONFIG.url}/en/exercises/${slug}`,
  };
  locales.forEach((l) => {
    languages[l] = `${APP_CONFIG.url}/${l}/exercises/${slug}`;
  });
  return {
    title,
    description,
    alternates: {
      canonical: `${APP_CONFIG.url}/${lang}/exercises/${slug}`,
      languages,
    },
  };
}

export default async function ExerciseDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const exercise = findExerciseBySlug(slug);
  if (!exercise) {
    notFound();
  }
  setRequestLocale(locale);
  const lang = normalizeContentLocale(locale);
  const isAr = lang === "ar";
  const BackIcon = isAr ? ArrowRight : ArrowLeft;

  return (
    <div className="pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/exercises"
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <BackIcon className="w-4 h-4" />
          <span>{isAr ? "جميع التمارين" : "All Exercises"}</span>
        </Link>

        <div className="border-b border-border/60 pb-8 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
            <Dumbbell className="w-3.5 h-3.5" />
            <span>
              {exercise.muscleGroup[lang]} • {exercise.equipment[lang]}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight mb-4">
            {exercise.name[lang]}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground">
            {exercise.summary[lang]}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 mb-10">
          <section className="p-6 rounded-2xl bg-card/60 border border-border/70">
            <h2 className="text-lg font-bold text-foreground mb-3">
              {isAr ? "العضلات المستهدفة" : "Target Muscles"}
            </h2>
            <div className="flex flex-wrap gap-2">
              {exercise.muscles[lang].map((muscle) => (
                <span
                  key={muscle}
                  className="px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-semibold"
                >
                  {muscle}
                </span>
              ))}
            </div>
          </section>

          <section className="p-6 rounded-2xl bg-card/60 border border-border/70">
            <h2 className="text-lg font-bold text-foreground mb-3">
              {isAr ? "نمط الحركة والمعدات" : "Movement Pattern & Equipment"}
            </h2>
            <p className="text-sm text-muted-foreground">
              {exercise.movementPattern[lang]} — {exercise.equipment[lang]}
            </p>
          </section>
        </div>

        <section className="p-6 sm:p-8 rounded-2xl bg-card/60 border border-border/70 space-y-4">
          <h2 className="text-xl font-bold text-foreground">
            {isAr ? "خطوات الأداء الصحيح" : "Execution Cues"}
          </h2>
          <ol className="space-y-3">
            {exercise.cues[lang].map((cue, index) => (
              <li key={cue} className="flex items-start gap-3 text-sm sm:text-base text-foreground/90">
                <CheckCircle2 className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <span>
                  <strong className="font-semibold me-1.5">{index + 1}.</strong>
                  {cue}
                </span>
              </li>
            ))}
          </ol>
        </section>
      </div>
    </div>
  );
}
