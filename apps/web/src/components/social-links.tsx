import { buttonVariants } from "@heroui/react"
// Import the bare component and register only the networks we use,
// instead of bundling every icon from the package's main entry.
import { SocialIcon } from "react-social-icons/component"
import "react-social-icons/github"
import "react-social-icons/linkedin"

import { SOCIALS } from "@/lib/constants"

const PROFILES = [
  {
    href: SOCIALS.github,
    label: "GitHub",
    network: "github",
    // Draw only the GitHub mark, in the button's text color, so it works in
    // both themes. The `--mark` class scales it up to fill the icon box.
    bgColor: "transparent",
    fgColor: "currentColor",
    className: "social-icon--mark",
  },
  { href: SOCIALS.linkedin, label: "LinkedIn", network: "linkedin" },
]

const ICON_SIZE = { sm: 18, lg: 24 } as const

/**
 * GitHub and LinkedIn as icon-only links: `sm` matches the theme toggle,
 * `lg` matches the hero's large buttons.
 */
export function SocialLinks({ size = "sm" }: { size?: "sm" | "lg" }) {
  return (
    <>
      {PROFILES.map(({ href, label, ...icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          title={label}
          className={buttonVariants({
            variant: "tertiary",
            size,
            isIconOnly: true,
          })}
        >
          {/* Rendered as a span: the surrounding <a> is the link. */}
          <SocialIcon
            as="span"
            {...icon}
            aria-hidden
            style={{ width: ICON_SIZE[size], height: ICON_SIZE[size] }}
          />
        </a>
      ))}
    </>
  )
}
