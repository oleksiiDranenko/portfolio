/** Basic facts about the site's owner. Edit here, not in components. */

import connectycubeLogo from "@/assets/connectycube.webp"
import nureLogo from "@/assets/nure.webp"

export const NAME = "Oleksii Dranenko"

/**
 * Hero photo, shown beside the name once set: an image path such as
 * "/photo.jpg" in `public/` (square, at least 256px). No placeholder until then.
 */
export const PHOTO: string | undefined = undefined

export const ROLE = "Full stack web developer"

/** Where he is based, shown under the role in the hero. */
export const LOCATION = "England, United Kingdom"

export const EMAIL = "oleksiidranenko@gmail.com"

export const SOCIALS = {
  github: "https://github.com/oleksiiDranenko",
  linkedin: "https://www.linkedin.com/in/oleksii-dranenko",
} as const

/** First day of commercial work. Month is zero-based: 5 = June. */
export const WORK_START = new Date(2025, 5, 18)

/** First day of the profitable side project. 2 = March. */
export const PROJECT_START = new Date(2025, 2, 28)

/**
 * Jobs, newest first. A missing `end` means the job is current.
 * `logo` is an image imported from `src/assets` (square); `initials` show
 * instead if it is missing or fails to load.
 */
export const EMPLOYMENT = [
  {
    role: "Full stack web developer",
    company: "ConnectyCube",
    initials: "CC",
    logo: connectycubeLogo,
    url: "https://connectycube.com",
    start: WORK_START,
  },
] as const

/** University of both degrees. `initials` and `logo` as for jobs. */
export const UNIVERSITY = {
  name: "Kharkiv National University of Radio Electronics",
  initials: "NURE",
  logo: nureLogo,
  url: "https://nure.ua/en/",
} as const

/** Degrees, newest first. No `end` means in progress. */
export const EDUCATION = [
  {
    level: "Master's",
    field: "Architecture of Software Systems",
    university: UNIVERSITY,
    start: 2026,
  },
  {
    level: "Bachelor's",
    field: "Computer Science",
    university: UNIVERSITY,
    start: 2022,
    end: 2026,
  },
] as const
