export const TUHH_EXAM_URL = "https://intranet.tuhh.de/stud/pruefung/index.php?Lang=de";

export type PublishedExam = {
  key: string;
  title: string;
  names: string[];
  date: string | null;
  time: string;
  location: string;
  note: string;
  individualAppointment: boolean;
};

export type ExamSchedule = {
  semester: string;
  checkedAt: string;
  exams: PublishedExam[];
};

export type ExamSyncCourse = {
  id: string;
  name: string;
  currentDate: string;
  suggestedKey: string;
  matchedKey: string;
  hint: "matched" | "ambiguous" | "individual" | "unpublished" | "unmatched" | "manual";
};

export type ExamSyncPreview = {
  semester: string;
  checkedAt: string;
  exams: PublishedExam[];
  courses: ExamSyncCourse[];
};

export type ExamDateChange = {
  courseId: string;
  expectedDate: string;
  examKey: string;
};

export type ExamSyncError = "source-unavailable" | "conflict" | "invalid" | "rate-limited" | "save-error";

export type ExamPreviewResult =
  | { ok: true; preview: ExamSyncPreview }
  | { ok: false; reason: ExamSyncError };

export type ExamApplyResult =
  | { ok: true; updated: number; planRebuilt: boolean; checkedAt: string }
  | { ok: false; reason: ExamSyncError };

export type RemainingExam = ExamSyncCourse & {
  published: Pick<PublishedExam, "title" | "date" | "time" | "location"> | null;
};

export type ExamsPageData = {
  semester: string | null;
  checkedAt: string | null;
  today: string;
  courses: RemainingExam[];
};

export type ExamOptionsResult =
  | { ok: true; exams: Pick<PublishedExam, "key" | "title" | "date" | "time">[] }
  | { ok: false; reason: ExamSyncError };
