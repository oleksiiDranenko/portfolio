/** Basic facts about the site's owner. Edit here, not in components. */

export const NAME = "Oleksii Dranenko"

export const ROLE = "Full stack web developer"

/** One-line introduction shown under the role in the hero. */
export const INTRO =
  "I build web applications end to end, from the API and database to the interface people use."

export const EMAIL = "oleksiidranenko@gmail.com"

export const SOCIALS = {
  github: "https://github.com/oleksiiDranenko",
  linkedin: "https://www.linkedin.com/in/oleksii-dranenko",
} as const

/** First day of commercial work. Month is zero-based: 5 = June. */
export const WORK_START = new Date(2025, 5, 18)

/** First day of the profitable side project. 2 = March. */
export const PROJECT_START = new Date(2025, 2, 28)

/** Jobs, newest first. A missing `end` means the job is current. */
export const EMPLOYMENT = [
  {
    role: "Full stack web developer",
    company: "ConnectyCube",
    url: "https://connectycube.com",
    start: WORK_START,
  },
] as const

/** University for both degrees, shown once above them. */
export const UNIVERSITY = {
  name: "Kharkiv National University of Radio Electronics",
  url: "https://nure.ua/en/",
} as const

/** Degrees at `UNIVERSITY`, newest first. No `end` means in progress. */
export const EDUCATION = [
  { level: "Master's", field: "Architecture of Software Systems", start: 2026 },
  { level: "Bachelor's", field: "Computer Science", start: 2022, end: 2026 },
] as const

/** Skills, in display order. `tools` are shown lighter next to the name. */
export const SKILLS = [
  { name: "TypeScript" },
  { name: "React", tools: "Vite, Next.js" },
  { name: "Node.js", tools: "Hono, Express" },
  { name: "PostgreSQL" },
  { name: "MongoDB" },
  { name: "Redis" },
] as const
