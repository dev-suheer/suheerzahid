export interface Skill {
  name: string;
  /** What kind of tool it is, shown as a small mono label on the tile. */
  kind: string;
}

export interface SkillCategory {
  category: string;
  /** lucide icon name, resolved through the iconMap in skills.tsx */
  icon: string;
  blurb: string;
  /** The first skill is shown as the featured (wide) tile. */
  skills: Skill[];
}

export const skillCategories: SkillCategory[] = [
  {
    category: "Web Development",
    icon: "Globe",
    blurb: "Typed, server-rendered frontends and the Node APIs behind them.",
    skills: [
      { name: "React / Next.js", kind: "Framework" },
      { name: "TypeScript", kind: "Language" },
      { name: "Node.js", kind: "Runtime" },
      { name: "Angular", kind: "Framework" },
      { name: "GraphQL", kind: "API" },
    ],
  },
  {
    category: "React Native",
    icon: "Smartphone",
    blurb: "Cross-platform mobile apps, from the first build to the store release.",
    skills: [
      { name: "Expo + CLI", kind: "Toolchain" },
      { name: "Firebase", kind: "Backend" },
      { name: "Redux", kind: "State" },
      { name: "Supabase", kind: "Backend" },
      { name: "App Store Deployment", kind: "Release" },
    ],
  },
  {
    category: "Infrastructure",
    icon: "Server",
    blurb: "Containers, cloud and pipelines that keep things running after launch.",
    skills: [
      { name: "Docker", kind: "Containers" },
      { name: "Kubernetes", kind: "Orchestration" },
      { name: "AWS", kind: "Cloud" },
      { name: "CI/CD", kind: "Automation" },
      { name: "PostgreSQL", kind: "Database" },
    ],
  },
];
