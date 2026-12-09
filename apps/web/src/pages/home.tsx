import { Page } from "@/components/layout/page"
import { Details } from "@/components/sections/details"
import { Hero } from "@/components/sections/hero"

export function HomePage() {
  return (
    // Stacked below lg; from lg up the card sits right of the hero, tops
    // aligned. The card is capped at 32rem and pushed to
    // the right edge, so wide screens leave the extra space between the two.
    <Page>
      <div className="lg:grid lg:grid-cols-[auto_minmax(0,32rem)] lg:items-start lg:justify-between lg:gap-12">
        <Hero />
        <Details />
      </div>
    </Page>
  )
}
