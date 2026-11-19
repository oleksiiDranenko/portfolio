import { buttonVariants } from "@heroui/react"
import { Link } from "react-router"

export function NotFoundPage() {
  return (
    <section className="mx-auto flex max-w-3xl flex-col items-start gap-4 px-6 py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="text-muted">This page doesn't exist or has moved.</p>
      <Link to="/" className={buttonVariants({ variant: "secondary" })}>
        Go to the home page
      </Link>
    </section>
  )
}
