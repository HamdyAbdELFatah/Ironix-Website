import * as React from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { locales } from "@/i18n/config";
import { APP_CONFIG } from "@/lib/utils/constants";
import { PROGRAM_GUIDES, normalizeContentLocale } from "@/lib/seo/catalog-content";

export const revalidate = 3600;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const lang = normalizeContentLocale(locale);
  const title = lang === "ar" ? "جداول التمارين | آيرونكس" : "Workout Programs | Ironix";
  const description =
    lang === "ar"
      ? "برامج تدريبية جاهزة من ٣ إلى ٥ أيام أسبوعياً للتضخيم وبناء القوة في تطبيق آيرونكس."
      : "Structured 3 to 5 day workout splits for strength and hypertrophy, ready to log in Ironix.";
  const languages: Record<string, string> = {
    "x-default": `${APP_CONFIG.url}/en/programs`,
  };
  locales.forEach((l) => {
    languages[l] = `${APP_CONFIG.url}/${l}/programs`;
  });
  return {
    title,
    description,
    alternates: {
      canonical: `${APP_CONFIG.url}/${lang}/programs`,
      languages,
    },
  };
}

export default async function ProgramsIndexPage({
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
            <Calendar className="w-3.5 h-3.5" />
            <span>{isAr ? "خطط التدريب" : "Training Splits"}</span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight mb-3">
            {isAr ? "برامج التمرين المنظمة" : "Structured Workout Programs"}
          </h1>
          <p className="text-base text-muted-foreground max-w-2xl">
            {isAr
              ? "اختر جدول التدريب المناسب لوقتك وهدفك وابدأ بتتبع الأوزان والتدرج أسبوعياً."
              : "Choose a training split built for your schedule and start tracking sets, rest timers, and PR progression."}
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {PROGRAM_GUIDES.map((program) => (
            <Link
              key={program.slug}
              href={`/programs/${program.slug}`}
              className="group p-6 rounded-2xl bg-card/60 border border-border/70 hover:border-primary/40 transition-all flex flex-col justify-between gap-4"
            >
              <div>
                <div className="flex items-center justify-between text-xs font-semibold mb-2">
                  <span className="text-primary">{program.goal[lang]}</span>
                  <span className="text-muted-foreground">
                    {isAr ? `${program.daysPerWeek} أيام / أسبوع` : `${program.daysPerWeek} days / week`}
                  </span>
                </div>
                <h2 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors mb-2">
                  {program.name[lang]}
                </h2>
                <p className="text-sm text-muted-foreground">{program.summary[lang]}</p>
              </div>
              <div className="text-xs font-semibold text-primary">
                {isAr ? "عرض تفاصيل الجدول ←" : "View split breakdown →"}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
