import { Card } from "@heroui/react"
import { format } from "date-fns"
import { ArrowUpRightIcon } from "lucide-react"
import type { ReactNode } from "react"

import {
  EDUCATION,
  EMPLOYMENT,
  SKILLS,
  UNIVERSITY,
  WORK_START,
} from "@/lib/constants"
import { yearsSince } from "@/lib/experience"

/**
 * Experience, education and skills in one card under the hero: three columns
 * on wide screens, stacked on small ones. Plain text, clear hierarchy, room
 * to breathe: no icons or decoration.
 */
export function Details() {
  return (
    <section aria-label="Details" className="mx-auto max-w-6xl px-6 pb-16">
      <Card className="p-6 sm:p-8">
        <Card.Content className="grid divide-y divide-separator md:grid-cols-3 md:divide-x md:divide-y-0">
          {/* Total commercial experience, worked out live. */}
          <Column title="Experience" aside={yearsSince(WORK_START)}>
            <Timeline>
              {EMPLOYMENT.map((job) => (
                <Entry
                  key={job.company}
                  isCurrent
                  title={job.role}
                  lines={[
                    <ExternalLink href={job.url}>{job.company}</ExternalLink>,
                    `${format(job.start, "MMM yyyy")} – Present`,
                  ]}
                />
              ))}
            </Timeline>
          </Column>

          <Column title="Education">
            <Timeline>
              {EDUCATION.map((entry) => (
                <Entry
                  key={entry.level}
                  isCurrent={!("end" in entry)}
                  title={entry.field}
                  lines={[
                    `${entry.level} · ${entry.start} – ${"end" in entry ? entry.end : "Present"}`,
                  ]}
                />
              ))}
            </Timeline>
            <p className="pl-5 text-sm text-muted">
              <ExternalLink href={UNIVERSITY.url}>
                {UNIVERSITY.name}
              </ExternalLink>
            </p>
          </Column>

          <Column title="Skills">
            <ul className="flex flex-col gap-2.5">
              {SKILLS.map((skill) => (
                <li key={skill.name}>
                  <span className="font-medium">{skill.name}</span>
                  {"tools" in skill && (
                    <span className="text-muted"> · {skill.tools}</span>
                  )}
                </li>
              ))}
            </ul>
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
    <div className="flex flex-col gap-5 py-8 first:pt-0 last:pb-0 md:px-8 md:py-0 md:first:pl-0 md:last:pr-0">
      <div className="flex items-baseline justify-between gap-4 text-sm text-muted">
        <h2>{title}</h2>
        {aside && <span>{aside}</span>}
      </div>
      {children}
    </div>
  )
}

/** A vertical list of entries joined by a thin line. */
function Timeline({ children }: { children: ReactNode }) {
  return <ol className="flex flex-col">{children}</ol>
}

/**
 * A timeline entry: a title with muted lines under it. The dot is filled for
 * current entries and hollow for finished ones.
 */
function Entry({
  title,
  lines,
  isCurrent = false,
}: {
  title: string
  lines: ReactNode[]
  isCurrent?: boolean
}) {
  return (
    <li className="group relative flex flex-col gap-1 pb-6 pl-5 last:pb-0">
      {/* Line down to the next entry; hidden on the last one. */}
      <span
        aria-hidden
        className="absolute top-3.5 bottom-0 left-[3.5px] w-px bg-separator group-last:hidden"
      />
      <span
        aria-hidden
        className={`absolute top-2 left-0 size-2 rounded-full ${
          isCurrent ? "bg-foreground" : "border border-muted bg-background"
        }`}
      />
      <h3 className="font-medium">{title}</h3>
      {lines.map((line, index) => (
        <p key={index} className="text-muted">
          {line}
        </p>
      ))}
    </li>
  )
}

/** A link to another site, marked with a small arrow so it reads as clickable. */
function ExternalLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="rounded-sm hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
    >
      {children}
      <ArrowUpRightIcon
        aria-hidden
        className="ml-0.5 inline-block size-3.5 align-[-2px]"
      />
    </a>
  )
}
