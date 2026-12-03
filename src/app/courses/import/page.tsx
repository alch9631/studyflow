import { getCurrentUserId } from "@/lib/devUser";
import { currentDailyBudget } from "@/lib/studyAvailability";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { isSyllabusAIEnabled } from "@/lib/syllabus";
import ImportForm from "./ImportForm";
import PageToast from "../[id]/PageToast";
import { getT } from "@/components/i18n/server";
import type { MessageKey } from "@/components/i18n/messages";

// Render per-request so the AI-key gating reflects the current env (not build time).
export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Import course",
  description: "Turn a syllabus or module handbook into a ready-made course and study plan.",
};

// Server-reject banners `importSyllabus` can bounce back with (allowlist so a
// tampered ?msg can never reach t() with an arbitrary key).
const BANNER_KEYS = new Set(["import-empty", "import-unsupported", "import-paste", "rate-limited"]);

export default async function ImportPage({
  searchParams,
}: {
  searchParams: Promise<{ mode?: string; msg?: string }>;
}) {
  const { mode, msg } = await searchParams;
  const aiEnabled = isSyllabusAIEnabled();
  const manual = !aiEnabled || mode === "manual" || msg === "import-paste";

  const t = await getT();
  const dailyBudget = await currentDailyBudget(await getCurrentUserId());
  const banner =
    msg && BANNER_KEYS.has(msg) ? t(`importCourse.banners.${msg}` as MessageKey) : undefined;

  return (
    <main className="mx-auto max-w-xl p-4 sm:p-8">
      {banner && <PageToast message={banner} variant="error" />}
      <Link
        href="/courses"
        className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 px-3 py-1.5 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" /> {t("importCourse.back")}
      </Link>
      <h1 className="mb-1 mt-2 text-2xl font-bold">{t(manual ? "importCourse.manualTitle" : "importCourse.title")}</h1>
      <p className="mb-3 text-sm text-muted-foreground">
        {t(manual ? "importCourse.manualHint" : "importCourse.subtitle")}
      </p>
      {aiEnabled && (
        <Link href={manual ? "/courses/import" : "/courses/import?mode=manual"} className="mb-4 inline-flex min-h-11 items-center text-sm text-brand-ink underline">
          {t(manual ? "importCourse.title" : "importCourse.manualTitle")}
        </Link>
      )}
      <ImportForm manual={manual} dailyBudget={dailyBudget} />
    </main>
  );
}
