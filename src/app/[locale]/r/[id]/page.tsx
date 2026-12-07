import * as React from "react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { ArrowLeft, ArrowRight, ExternalLink, Smartphone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { APP_CONFIG } from "@/lib/utils/constants";
import { normalizeContentLocale } from "@/lib/seo/catalog-content";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; id: string }>;
}): Promise<Metadata> {
  const { locale, id } = await params;
  const lang = normalizeContentLocale(locale);
  return {
    title: lang === "ar" ? `روتين مشترك (${id}) | آيرونكس` : `Shared Routine (${id}) | Ironix`,
    description:
      lang === "ar"
        ? "افتح جدول التمارين المشترك مباشرة في تطبيق آيرونكس."
        : "Open this shared workout routine directly inside the Ironix mobile app.",
    robots: { index: false, follow: true },
  };
}

export default async function SharedRoutinePage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string; id: string }>;
  searchParams: Promise<{ name?: string }>;
}) {
  const { locale, id } = await params;
  const resolvedQuery = await searchParams;
  setRequestLocale(locale);
  const lang = normalizeContentLocale(locale);
  const isAr = lang === "ar";
  const BackIcon = isAr ? ArrowRight : ArrowLeft;
  const safeId = encodeURIComponent(id.slice(0, 64));
  const deepLink = `ironix://routine/${safeId}`;
  const routineName = resolvedQuery.name?.trim() || null;
  const androidUrl = APP_CONFIG.storeUrl("android", "share_routine");
  const iosUrl = APP_CONFIG.storeUrl("ios", "share_routine");

  return (
    <div className="pt-28 pb-20 lg:pt-36 lg:pb-28">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors mb-8"
        >
          <BackIcon className="w-4 h-4" />
          <span>{isAr ? "العودة للرئيسية" : "Back to Home"}</span>
        </Link>

        <div className="p-8 rounded-3xl bg-card/70 border border-border/80 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
            <Smartphone className="w-3.5 h-3.5" />
            <span>{isAr ? "روتين مشترك" : "Shared Workout Routine"}</span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-black text-foreground tracking-tight">
              {routineName ?? (isAr ? "افتح الجدول في آيرونكس" : "Open Routine in Ironix")}
            </h1>
            <p className="text-sm sm:text-base text-muted-foreground">
              {isAr
                ? "تمت مشاركة هذا الروتين معك لتسجيل المجموعات والأوزان ومؤقت الراحة بدون إنترنت."
                : "Someone shared an Ironix workout template with you. Open it in the app to start logging offline."}
            </p>
            <p className="text-xs font-mono text-muted-foreground">ID: {id.slice(0, 64)}</p>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <a
              href={deepLink}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-primary text-primary-foreground text-sm font-bold hover:opacity-90 transition-opacity"
            >
              <span>{isAr ? "فتح في تطبيق آيرونكس" : "Open in Ironix App"}</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            {androidUrl && (
              <a
                href={androidUrl}
                className="inline-flex items-center px-5 py-3 rounded-xl bg-secondary text-secondary-foreground text-sm font-semibold hover:opacity-90"
              >
                Google Play
              </a>
            )}
            {iosUrl && (
              <a
                href={iosUrl}
                className="inline-flex items-center px-5 py-3 rounded-xl bg-secondary text-secondary-foreground text-sm font-semibold hover:opacity-90"
              >
                App Store
              </a>
            )}
            {!androidUrl && !iosUrl && (
              <Link
                href="/#download"
                className="inline-flex items-center px-5 py-3 rounded-xl border border-border text-foreground text-sm font-semibold hover:border-primary/50"
              >
                {isAr ? "احصل على التطبيق" : "Get Ironix"}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
