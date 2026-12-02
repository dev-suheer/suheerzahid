export interface Project {
  title: string;
  description: string;
  tech: string[];
  gradient: string;
  url: string;
  /** Card cover. Local path under /public or an allowed remote host (see next.config.ts). */
  image: string;
  status?: string;
}

export const projects: Project[] = [
  {
    title: "Olivepod",
    description:
      "A UK donation dashboard. Supporters donate to the organization, and those funds go to people who need the help.",
    tech: ["React", "MUI", "RTK Query", "Node.js", "MongoDB", "AWS"],
    gradient: "from-cyan-500/20 to-blue-600/20",
    url: "https://manage.theolivepod.com/",
    image: "/images/projects/placeholder.svg",
  },
  {
    title: "NailaArts",
    description:
      "An ecommerce site for a Pakistani women's clothing label, where shoppers can buy suits and eastern wear online.",
    tech: ["Next.js", "Tailwind", "RTK Query", "Node.js", "MongoDB", "AWS"],
    gradient: "from-rose-500/20 to-amber-600/20",
    url: "https://nailaarts.com/",
    image: "/images/projects/placeholder.svg",
  },
  {
    title: "EnvVault",
    description:
      "Encrypted storage for shared .env files. Managers create workspaces and projects, add envs, and invite developers to view or edit.",
    tech: [
      "Next.js",
      "Tailwind",
      "RTK Query",
      "FastAPI",
      "PostgreSQL",
      "Alembic",
      "Docker",
    ],
    gradient: "from-emerald-500/20 to-teal-600/20",
    url: "https://env-vault-xi.vercel.app/",
    image: "/images/projects/placeholder.svg",
    status: "Working",
  },
  {
    title: "Samwav",
    description:
      "A landing site for a rhythm app for musicians, with 380+ rhythms from Saudi, Gulf, Yemeni, Iraqi, Moroccan, Turkish, and Kurdish traditions.",
    tech: ["Next.js", "Tailwind", "Localization", "Mobile Responsive"],
    gradient: "from-purple-500/20 to-pink-600/20",
    url: "https://samwav.vercel.app/",
    image: "/images/projects/placeholder.svg",
  },
  {
    title: "Dr. Shumaila Tanveer",
    description:
      "A site for a Lahore homeopathic clinic, with services, recommended products, patient stories, and consultation booking.",
    tech: ["React", "Tailwind", "Vercel", "Mobile Responsive"],
    gradient: "from-teal-500/20 to-green-600/20",
    url: "https://www.drshumailatanveer.com/",
    image: "/images/projects/placeholder.svg",
  },
];
