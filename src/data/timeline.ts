import { defaults } from "./content";
export const credentialGroups = [
  ...new Set(
    defaults.certificates.entries.map((c) => Number(c.issueDate.slice(0, 4))),
  ),
]
  .sort((a, b) => b - a)
  .map((year) => ({
    year,
    entries: defaults.certificates.entries
      .filter((c) => c.issueDate.startsWith(String(year)))
      .sort((a, b) => b.issueDate.localeCompare(a.issueDate)),
  }));
