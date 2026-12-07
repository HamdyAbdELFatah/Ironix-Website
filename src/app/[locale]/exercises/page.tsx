import * as React from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, Dumbbell } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { locales } from "@/i18n/config";
import { APP_CONFIG } from "@/lib/utils/constants";
import { EXERCISE_GUIDES, normalizeContentLocale } from "@/lib/seo/catalog-content";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = normalizeContentLocale(locale);
  const title = lang === "ar" ? "دليل التمارين | آيرونكس" : "Exercise Guide | Ironix";
  const description =
    lang === "ar"
      ? "تعليمات الأداء الصحيح والعضلات المستهدفة لأشهر تمارين القوة وكمال الأجسام في آيرونكس."
      : "Form cues, primary muscles worked, and movement patterns for strength training exercises in Ironix.";
  const languages: Record<string, string> = {
    "x-default": `${APP_CONFIG.url}/en/exercises`,
  };
  locales.forEach((l) => {
    languages[l] = `${APP_CONFIG.url}/${l}/exercises`;
  });
  return {
    title,
    description,
    alternates: {
      canonical: `${APP_CONFIG.url}/${lang}/exercises`,
      languages,
    },
  };
}

export default async function ExercisesIndexPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const lang = normalizeContentLocale(locale);
  const isAr = lang === "ar";
  const BackIcon = isAr ? ArrowRight : ArrowLeft;

  return (
    <div className="pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <BackIcon className="w-4 h-4" />
          <span>{isAr ? "العودة للرئيسية" : "Back to Home"}</span>
        </Link>

        <div className="border-b border-border/60 pb-8 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
            <Dumbbell className="w-3.5 h-3.5" />
            <span>{isAr ? "مكتبة التمارين" : "Exercise Library"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight mb-3">
            {isAr ? "دليل أداء التمارين" : "Strength Exercise Guides"}
          </h1>
          <p className="text-base text-muted-foreground max-w-2xl">
            {isAr
              ? "استعرض خطوات الأداء الآمن والعضلات المستهدفة قبل تسجيل مجموعاتك داخل آيرونكس."
              : "Review execution cues, target muscles, and movement patterns before logging your working sets in Ironix."}
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {EXERCISE_GUIDES.map((exercise) => (
            <Link
              key={exercise.slug}
              href={`/exercises/${exercise.slug}`}
              className="group p-6 rounded-2xl bg-card/60 border border-border/70 hover:border-primary/40 transition-all flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-primary font-semibold mb-2">
                  <span>{exercise.muscleGroup[lang]}</span>
                  <span className="text-muted-foreground">{exercise.equipment[lang]}</span>
                </div>
                <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                  {exercise.name[lang]}
                </h2>
                <p className="text-sm text-muted-foreground line-clamp-3">
                  {exercise.summary[lang]}
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5 pt-2 border-t border-border/40">
                {exercise.muscles[lang].map((muscle) => (
                  <span
                    key={muscle}
                    className="px-2.5 py-0.5 rounded-full bg-muted text-muted-foreground text-xs font-medium"
                  >
                    {muscle}
                  </span>
                ))}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
