import { Avatar, Card, Chip, Typography } from "@heroui/react"
import { format } from "date-fns"
import { ArrowUpRightIcon } from "lucide-react"
import type { ComponentProps, ReactNode } from "react"

import { EDUCATION, EMPLOYMENT, WORK_START } from "@/lib/constants"
import { yearsSince } from "@/lib/experience"

/**
 * Experience and education in one card under the hero: two columns
 * on wide screens, stacked on small ones. Every job and degree has the same
 * shape: the organization's logo, then what was done there, where and when. Entries in a column are joined by a thin line between the logos.
 */
export function Details() {
  return (
    <section aria-label="Details">
      <Card className="@container p-6">
        <Card.Content className="grid divide-y divide-separator @2xl:grid-cols-2 @2xl:divide-x @2xl:divide-y-0">
          {/* Total commercial experience, worked out live. */}
          <Column title="Experience" aside={yearsSince(WORK_START)}>
            {EMPLOYMENT.map((job) => (
              <Entry
                key={job.company}
                {...logoOf(job)}
                name={job.company}
                url={job.url}
                title={job.role}
                dates={`${format(job.start, "MMM yyyy")} – Present`}
              />
            ))}
          </Column>

          <Column title="Education">
            {EDUCATION.map((degree) => (
              <Entry
                key={degree.level}
                {...logoOf(degree.university)}
                name={degree.university.name}
                url={degree.university.url}
                // The level leads the title: it's what a reader looks for.
                title={`${degree.level} in ${degree.field}`}
                dates={`${degree.start} – ${"end" in degree ? degree.end : "Present"}`}
              />
            ))}
          </Column>
        </Card.Content>
      </Card>
    </section>
  )
}

function Column({
  title,
  aside,
  children,
}: {
  title: string
  aside?: string
  children: ReactNode
}) {
  return (
    <div className="flex flex-col gap-5 py-6 first:pt-0 last:pb-0 @2xl:px-12 @2xl:py-0 @2xl:first:pl-0 @2xl:last:pr-0">
      <div className="flex items-baseline justify-between gap-4">
        <Typography type="body-sm" color="muted" render={as("h2")}>
          {title}
        </Typography>
        {aside && (
          <Typography type="body-sm" weight="semibold" render={as("span")}>
            {aside}
          </Typography>
        )}
      </div>
      <ol className="flex flex-col">{children}</ol>
    </div>
  )
}

/** The logo fields of a company or university: `logo` is optional until added. */
function logoOf(
  org: { initials: string } | { initials: string; logo: string }
) {
  return { initials: org.initials, logo: "logo" in org ? org.logo : undefined }
}

/**
 * One job or degree beside the organization's logo: the role or degree in
 * bold (it matters most), the linked organization under it as muted
 * secondary text, then the dates in a neutral pill. Until `logo` is set the avatar shows `initials`.
 */
function Entry({
  name,
  url,
  initials,
  logo,
  title,
  dates,
}: {
  name: string
  url: string
  initials: string
  logo?: string
  title: string
  dates: string
}) {
  return (
    <li className="group relative flex gap-4 pb-6 last:pb-0">
      {/* Line from this logo down to the next one; none after the last. */}
      <span
        aria-hidden
        className="absolute top-12 bottom-3 left-[17.5px] w-px bg-separator group-last:hidden"
      />
      <Avatar
        color="accent"
        variant="soft"
        // A thin border gives white logos an edge on the white card.
        className={`size-9 shrink-0 rounded-lg ${logo ? "border border-separator" : ""}`}
      >
        {logo && <Avatar.Image alt="" src={logo} />}
        <Avatar.Fallback className="rounded-lg text-[10px] font-semibold">
          {initials}
        </Avatar.Fallback>
      </Avatar>
      {/* pt-1.5 centres the title's first line on the 36px logo. */}
      <div className="flex min-w-0 flex-col items-start pt-1.5">
        <Typography type="h6" className="leading-snug" render={as("h3")}>
          {title}
        </Typography>
        <Typography type="body-sm" color="muted" className="mt-1">
          <ExternalLink href={url}>{name}</ExternalLink>
        </Typography>
        <Chip className="mt-3 px-3 py-1">{dates}</Chip>
      </div>
    </li>
  )
}

/**
 * Typography picks its tag from its `type` (h6 renders an <h6>). This keeps
 * the visual type but renders the tag the page outline needs.
 */
function as(Tag: "h2" | "h3" | "span") {
  const render: ComponentProps<typeof Typography>["render"] = ({
    children,
    ...props
  }) => <Tag {...props}>{children}</Tag>
  return render
}

/** A link to another site, marked with a small arrow so it reads as clickable. */
function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-sm underline-offset-4 hover:text-foreground hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      {children}
      <ArrowUpRightIcon
        aria-hidden
        className="ml-0.5 inline-block size-3.5 align-[-2px] text-muted"
      />
    </a>
  )
}
