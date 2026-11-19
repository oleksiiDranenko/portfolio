import { Button } from "@heroui/react"
import { DownloadIcon } from "lucide-react"

import { CopyEmailButton } from "@/components/copy-email-button"
import { SocialLinks } from "@/components/social-links"
import { INTRO, NAME, ROLE } from "@/lib/constants"

export function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-6 pt-16 pb-10 sm:pt-24 sm:pb-12">
      <div className="flex flex-col items-start gap-6">
        <div className="flex flex-col gap-2">
          <h1 className="text-5xl font-semibold tracking-tight">
            {NAME}
          </h1>
          <p className="text-lg text-muted">{ROLE}</p>
        </div>

        <p className="max-w-prose">{INTRO}</p>

        <div className="flex flex-wrap gap-2">
          {/* Not wired up yet: pressing it does nothing until a CV is added. */}
          <Button variant="primary" size="lg">
            <DownloadIcon aria-hidden />
            Download CV
          </Button>
          <CopyEmailButton />
          <SocialLinks />
        </div>
      </div>
    </section>
  )
}
