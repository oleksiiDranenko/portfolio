import { Avatar, Button, Typography } from "@heroui/react"
import { DownloadIcon, MapPinIcon } from "lucide-react"

import { CopyEmailButton } from "@/components/copy-email-button"
import { SocialLinks } from "@/components/social-links"
import { LOCATION, NAME, PHOTO, ROLE } from "@/lib/constants"

export function Hero() {
  return (
    <section className="pb-10 sm:pb-12 lg:pb-0">
      <div className="flex flex-col items-start gap-6 lg:gap-8">
        <div className="flex flex-col items-start gap-6">
          {/* On its own line above the name, only once a photo is added in
              constants: no placeholder. */}
          {PHOTO && (
            <Avatar className="size-20 shrink-0 sm:size-28">
              <Avatar.Image alt={NAME} src={PHOTO} />
            </Avatar>
          )}

          <div className="flex min-w-0 flex-col gap-1.5">
            {/* The scale's h1 (36px) on phones, one step up on wider screens. */}
            <Typography type="h1" className="mb-3.5 sm:text-5xl">
              {NAME}
            </Typography>
            {/* The role is the key fact: normal text color, one step up. */}
            <Typography className="text-lg">{ROLE}</Typography>
            {/* Secondary: smaller and muted, so it reads below the role. */}
            <Typography
              type="body-sm"
              color="muted"
              className="flex items-center gap-1.5"
            >
              <MapPinIcon aria-hidden className="size-4 shrink-0" />
              {LOCATION}
            </Typography>
          </div>
        </div>

        {/* Below lg the links sit above the buttons, centered between the
            location and the buttons (the column's gap-6 on both sides);
            from lg up they move under the buttons (see below). */}
        <div className="flex gap-2 lg:hidden">
          <SocialLinks size="lg" />
        </div>

        {/* Full width and stacked on phones, side by side from sm up. */}
        <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:gap-2">
          {/* Not wired up yet: pressing it does nothing until a CV is added. */}
          <Button variant="primary" size="lg" className="w-full sm:w-auto">
            <DownloadIcon aria-hidden />
            Download CV
          </Button>
          <CopyEmailButton className="w-full sm:w-auto" />
        </div>

        {/* From lg up, when the card sits beside the hero: it fills the
            space under the buttons there. Smaller screens show them above. */}
        <div className="hidden gap-2 lg:flex">
          <SocialLinks size="lg" />
        </div>
      </div>
    </section>
  )
}
