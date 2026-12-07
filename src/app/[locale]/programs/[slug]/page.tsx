import * as React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, Calendar } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { locales } from "@/i18n/config";
import { APP_CONFIG } from "@/lib/utils/constants";
import {
  PROGRAM_GUIDES,
  findProgramBySlug,
  normalizeContentLocale,
} from "@/lib/seo/catalog-content";

export const revalidate = 3600;

export async function generateStaticParams() {
  return locales.flatMap((locale) =>
    PROGRAM_GUIDES.map((program) => ({ locale, slug: program.slug }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const program = findProgramBySlug(slug);
  if (!program) return {};
  const lang = normalizeContentLocale(locale);
  const title = `${program.name[lang]} — ${APP_CONFIG.name}`;
  const description = program.summary[lang];
  const languages: Record<string, string> = {
    "x-default": `${APP_CONFIG.url}/en/programs/${slug}`,
  };
  locales.forEach((l) => {
    languages[l] = `${APP_CONFIG.url}/${l}/programs/${slug}`;
  });
  return {
    title,
    description,
    alternates: {
      canonical: `${APP_CONFIG.url}/${lang}/programs/${slug}`,
      languages,
    },
  };
}

export default async function ProgramDetailPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  const program = findProgramBySlug(slug);
  if (!program) {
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
          href="/programs"
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <BackIcon className="w-4 h-4" />
          <span>{isAr ? "جميع الجداول" : "All Programs"}</span>
        </Link>

        <div className="border-b border-border/60 pb-8 mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
            <Calendar className="w-3.5 h-3.5" />
            <span>
              {isAr ? `${program.daysPerWeek} أيام أسبوعياً` : `${program.daysPerWeek} Days / Week`} •{" "}
              {program.goal[lang]}
            </span>
          </div>
          <h1 className="text-3xl sm:text-5xl font-black text-foreground tracking-tight mb-4">
            {program.name[lang]}
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground">{program.summary[lang]}</p>
        </div>

        <section className="p-6 sm:p-8 rounded-2xl bg-card/60 border border-border/70 space-y-4">
          <h2 className="text-xl font-bold text-foreground">
            {isAr ? "تفاصيل أيام الأسبوع" : "Weekly Split Overview"}
          </h2>
          <div className="space-y-3">
            {program.splitDays[lang].map((day) => (
              <div
                key={day}
                className="p-4 rounded-xl bg-background/60 border border-border/60 text-sm sm:text-base text-foreground/90"
              >
                {day}
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
