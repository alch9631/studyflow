"use client";

import { importSyllabus } from "../actions";
import FilePicker from "@/components/FilePicker";
import SubmitButton from "@/components/SubmitButton";
import ValidatedForm from "@/components/ValidatedForm";
import DailyBudgetField from "@/components/DailyBudgetField";
import { Field } from "@/components/Field";
import { Textarea } from "@/components/ui/textarea";
import { useT } from "@/components/i18n/I18nProvider";

const DAYS = [
  { v: 1, key: "Mo" },
  { v: 2, key: "Tu" },
  { v: 3, key: "We" },
  { v: 4, key: "Th" },
  { v: 5, key: "Fr" },
  { v: 6, key: "Sa" },
  { v: 0, key: "Su" },
] as const;

export default function ImportForm({ manual, dailyBudget }: { manual: boolean; dailyBudget: number }) {
  const t = useT();
  return (
    <ValidatedForm
      action={importSyllabus}
      errorMessage={t("importCourse.formError")}
      // Cross-field rule the browser can't express: at least ONE of pasted text
      // or an uploaded file. Mirrors the server's empty-submit reject so most
      // users never round-trip for it.
      validate={(fd) => {
        const raw = fd.get("syllabus");
        const text = typeof raw === "string" ? raw.trim() : "";
        const file = fd.get("file");
        const hasFile = file instanceof File && file.size > 0;
        if (text || (!manual && hasFile)) return null;
        return { syllabus: t(manual ? "importCourse.pasteRequired" : "importCourse.emptyError") };
      }}
      className="space-y-5"
    >
      {manual ? <input type="hidden" name="mode" value="manual" /> : <div>
        <p className="mb-1 block text-sm font-medium">
          {t("importCourse.uploadLabel")} <span className="text-gray-500 dark:text-gray-400">{t("importCourse.uploadFormats")}</span>
        </p>
        <FilePicker />
      </div>}

      <Field name="syllabus" label={t("importCourse.pasteLabel")}>
        {(p) => (
          <Textarea
            {...p}
            rows={8}
            placeholder={t(manual ? "importCourse.manualPlaceholder" : "importCourse.pastePlaceholder")}
            className="mt-1 w-full font-mono text-sm"
          />
        )}
      </Field>

      <DailyBudgetField minutes={dailyBudget} />
      <fieldset>
        <legend className="block text-sm font-medium">{t("importCourse.studyDays")}</legend>
        <div className="mt-2 flex flex-wrap gap-3">
          {DAYS.map((d) => (
            <label key={d.v} className="flex items-center gap-1.5 text-sm">
              <input
                type="checkbox"
                name="studyDays"
                value={d.v}
                defaultChecked={d.v >= 1 && d.v <= 5}
              />
              {t(`charts.weekdaysShort.${d.key}`)}
            </label>
          ))}
        </div>
      </fieldset>

      <SubmitButton
        variant="primary"
        size="lg"
        pendingLabel={t(manual ? "newCourse.creating" : "importCourse.extracting")}
      >
        {t(manual ? "newCourse.submit" : "importCourse.submit")}
      </SubmitButton>
    </ValidatedForm>
  );
}
