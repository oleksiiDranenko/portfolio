import { Button, Tooltip } from "@heroui/react"
import { CheckIcon, MailIcon } from "lucide-react"
import { useEffect, useState } from "react"

import { EMAIL } from "@/lib/constants"

const RESET_AFTER_MS = 2000

/**
 * The email address as a button styled like the profile links next to it.
 * Pressing it copies the address; only the icon changes, so the button keeps
 * its width.
 */
export function CopyEmailButton() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = setTimeout(() => setCopied(false), RESET_AFTER_MS)
    return () => clearTimeout(timer)
  }, [copied])

  async function copy() {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
    } catch {
      // Clipboard can be unavailable (old browser, denied permission, or a
      // non-secure origin). Fall back to opening the visitor's mail app.
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <>
      <Tooltip delay={300}>
        <Button
          variant="tertiary"
          size="lg"
          onPress={copy}
          aria-label={`Copy email address ${EMAIL}`}
        >
          {copied ? <CheckIcon aria-hidden /> : <MailIcon aria-hidden />}
          {EMAIL}
        </Button>
        <Tooltip.Content>Copy to clipboard</Tooltip.Content>
      </Tooltip>
      {/* Announces the result to screen readers without changing the layout. */}
      <span role="status" className="sr-only">
        {copied ? "Email copied" : ""}
      </span>
    </>
  )
}
