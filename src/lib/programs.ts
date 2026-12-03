// Degree programs (Studiengänge) the Hamburg catalog knows about.
// `seeded` = we have the module handbook imported; others fall back to manual
// entry (paste a syllabus / add courses by hand).
export type CatalogUniversity = "TUHH" | "HAW Hamburg";

export type Program = {
  code: string;
  name: string;
  seeded: boolean;
  university: CatalogUniversity;
};

const TUHH_PROGRAMS: Omit<Program, "university">[] = [
  { code: "IIW", name: "Informatik-Ingenieurwesen", seeded: true },
  { code: "AIW", name: "Allgemeine Ingenieurwissenschaften", seeded: false },
  { code: "BUI", name: "Bau- und Umweltingenieurwesen", seeded: false },
  { code: "GTW", name: "Berufsschullehramt Gewerblich-Technische Wissenschaften", seeded: false },
  { code: "CBI", name: "Chemie- und Bioingenieurwesen", seeded: false },
  { code: "CS", name: "Computer Science", seeded: true },
  { code: "DS", name: "Data Science", seeded: false },
  { code: "ET", name: "Elektrotechnik und Informationstechnik", seeded: false },
  { code: "ES", name: "Engineering Science", seeded: false },
  { code: "GT", name: "Green Technologies: Energie, Wasser, Klima", seeded: false },
  { code: "LAT", name: "Lehramt Arbeitslehre/Technik", seeded: false },
  { code: "MB", name: "Maschinenbau", seeded: true },
  { code: "MEC", name: "Mechatronik", seeded: false },
  { code: "SB", name: "Schiffbau", seeded: false },
  { code: "TM", name: "Technomathematik", seeded: false },
  { code: "WING", name: "Wirtschaftsingenieurwesen – Logistik und Mobilität", seeded: false },
];

export const PROGRAMS: Program[] = [
  ...TUHH_PROGRAMS.map((program): Program => ({ ...program, university: "TUHH" })),
  { code: "HAW-AI", name: "Angewandte Informatik", seeded: true, university: "HAW Hamburg" },
  { code: "HAW-ITS", name: "Informatik Technischer Systeme", seeded: true, university: "HAW Hamburg" },
];

export function programByCode(code: string): Program | undefined {
  return PROGRAMS.find((p) => p.code === code);
}
