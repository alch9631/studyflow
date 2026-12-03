import data from "./hawCatalogData.json";

export const HAW_SOURCE_PREFIX = "HAW-";

// Required curriculum modules and the social sciences requirement from HAW's
// official handbooks: Angewandte Informatik (2021) and ITS (2024).
// https://www.haw-hamburg.de/studium/studienorganisation/ordnungen/modulhandbuecher/
// Keep the university and program in the source key so any matching module
// codes, including within HAW, still represent distinct saved courses.
export const hawModules = data.map((module) => ({
  ...module,
  id: `${module.program}:${module.code}`,
  university: "HAW Hamburg",
  examDate: null,
}));

export function isHawSource(sourceCode: string | null): boolean {
  return sourceCode?.startsWith(HAW_SOURCE_PREFIX) ?? false;
}
