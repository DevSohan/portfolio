export type WorkEntry = {
  name: string;
  role: string;
  date: string;
  description: string;
  tags: string[];
  detail: string;
};
export type Project = {
  name: string;
  type: string;
  description: string;
  tags: string;
  illustration: { kind: string; symbol: string; label: string };
};
export type SkillCategory = { category: string; items: string[] };
