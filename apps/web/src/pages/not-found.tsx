import { buttonVariants, Typography } from "@heroui/react"
import { ArrowLeftIcon } from "lucide-react"
import type { ComponentProps } from "react"
import { Link } from "react-router"

import { Page } from "@/components/layout/page"

export function NotFoundPage() {
  return (
    <Page title="Page not found">
      {/* Fills the viewport minus the page's top and bottom padding
          (8rem, 10rem from sm up), so the message sits in the middle. */}
      <section className="flex min-h-[calc(100dvh-8rem)] flex-col items-center justify-center text-center sm:min-h-[calc(100dvh-10rem)]">
        {/* The huge number is decoration; "Page not found" is the real <h1>. */}
        <Typography
          type="h1"
          color="muted"
          className="text-8xl leading-none tracking-tight sm:text-9xl"
          render={asTag("p")}
        >
          404
        </Typography>
        <Typography type="h4" className="mt-6" render={asTag("h1")}>
          Page not found
        </Typography>
        <Typography color="muted" className="mt-2">
          This page doesn't exist or has moved.
        </Typography>
        <Link
          to="/"
          className={buttonVariants({ variant: "primary", className: "mt-8" })}
        >
          <ArrowLeftIcon className="size-4" />
          Back to home
        </Link>
      </section>
    </Page>
  )
}

/** Keeps a Typography type's look but renders a different tag. */
function asTag(Tag: "p" | "h1") {
  const render: ComponentProps<typeof Typography>["render"] = ({
    children,
    ...props
  }) => <Tag {...props}>{children}</Tag>
  return render
}
