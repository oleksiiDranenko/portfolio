import type { ReactNode } from "react"

import { NAME, ROLE } from "@/lib/constants"

/**
 * The shared page template: every route renders inside it, so pages get the
 * same max width, side gutters, top/bottom spacing and a document title.
 * Sections inside only handle the space between themselves.
 */
export function Page({
  title,
  children,
}: {
  /** Shown before the name in the browser tab; omit for the home page. */
  title?: string
  children: ReactNode
}) {
  return (
    <div className="mx-auto max-w-6xl px-4 pt-16 pb-16 sm:px-6 sm:pt-24">
      {/* React 19 hoists this into <head>. */}
      <title>{title ? `${title} · ${NAME}` : `${NAME}, ${ROLE}`}</title>
      {children}
    </div>
  )
}
