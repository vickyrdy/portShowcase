export type Project = {
  slot: string;
  title?: string;
  problem?: string;
  result?: string;
  stack?: string[];
  image?: string;
  demo?: string;
  repo?: string;
};

export const projects: Project[] = [
  { slot: "01" },
  { slot: "02" },
  { slot: "03" },
  { slot: "04" },
  { slot: "05" },
  { slot: "06" },
];