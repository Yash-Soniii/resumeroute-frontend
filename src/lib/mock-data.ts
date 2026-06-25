export type Job = {
  id: string;
  title: string;
  company: string;
  location: string;
  salary?: string;
  matchScore: number;
  postedAt: string;
  tags: string[];
  description: string;
};

export const mockSkills = [
  "React",
  "TypeScript",
  "Node.js",
  "PostgreSQL",
  "Python",
  "FastAPI",
  "Tailwind CSS",
  "AWS",
  "Docker",
  "GraphQL",
  "REST APIs",
  "CI/CD",
];

export const matchedJobs: Job[] = [
  {
    id: "m1",
    title: "Senior Full Stack Engineer",
    company: "Northwind Labs",
    location: "Remote · United States",
    salary: "$140k – $180k",
    matchScore: 94,
    postedAt: "2d ago",
    tags: ["React", "TypeScript", "Node.js", "PostgreSQL"],
    description:
      "Build customer-facing dashboards for an analytics platform serving Fortune 500 clients.",
  },
  {
    id: "m2",
    title: "Frontend Engineer, Platform",
    company: "Lumen Health",
    location: "New York, NY · Hybrid",
    salary: "$130k – $160k",
    matchScore: 88,
    postedAt: "1d ago",
    tags: ["React", "TypeScript", "Tailwind CSS"],
    description:
      "Own the design system and core platform UI components used across all Lumen products.",
  },
  {
    id: "m3",
    title: "Backend Engineer (Python)",
    company: "Vesta AI",
    location: "Remote · Europe",
    salary: "€90k – €120k",
    matchScore: 82,
    postedAt: "3d ago",
    tags: ["Python", "FastAPI", "PostgreSQL", "Docker"],
    description:
      "Design and scale APIs powering our document understanding pipeline.",
  },
  {
    id: "m4",
    title: "Software Engineer, Growth",
    company: "Cobalt",
    location: "San Francisco, CA",
    salary: "$150k – $190k",
    matchScore: 76,
    postedAt: "5d ago",
    tags: ["React", "Node.js", "GraphQL"],
    description:
      "Run experiments across acquisition funnels and optimize core conversion flows.",
  },
];

export const allJobs: Job[] = [
  ...matchedJobs,
  {
    id: "a1",
    title: "DevOps Engineer",
    company: "Helios Cloud",
    location: "Austin, TX · Hybrid",
    salary: "$120k – $150k",
    matchScore: 64,
    postedAt: "1d ago",
    tags: ["AWS", "Docker", "CI/CD"],
    description: "Maintain and evolve our multi-region Kubernetes infrastructure.",
  },
  {
    id: "a2",
    title: "Product Designer",
    company: "Field Notes",
    location: "Remote",
    matchScore: 41,
    postedAt: "4d ago",
    tags: ["Figma", "Design Systems"],
    description: "Lead end-to-end design for our flagship publishing product.",
  },
  {
    id: "a3",
    title: "Data Engineer",
    company: "Quanta Analytics",
    location: "Boston, MA",
    salary: "$135k – $170k",
    matchScore: 58,
    postedAt: "6d ago",
    tags: ["Python", "PostgreSQL", "Airflow"],
    description: "Build the data foundation behind our customer reporting suite.",
  },
  {
    id: "a4",
    title: "Engineering Manager",
    company: "Beacon Systems",
    location: "Seattle, WA · Hybrid",
    salary: "$180k – $220k",
    matchScore: 52,
    postedAt: "1w ago",
    tags: ["Leadership", "React", "Node.js"],
    description: "Lead a team of 6 building our enterprise admin platform.",
  },
];

export const mockUser = {
  name: "Alex Morgan",
  email: "alex.morgan@example.com",
  title: "Full Stack Engineer",
  location: "Brooklyn, NY",
  resumeFileName: "alex-morgan-resume.pdf",
  uploadedAt: "Jun 24, 2026",
};
