// Hidden for now; the component is kept. To bring the links back, restore
// this import and the <SocialLinks /> line below.
// import { SocialLinks } from "@/components/social-links"
import { ThemeSwitcher } from "@/components/theme-switcher"

/** The only fixed UI: the theme toggle in the top-right corner. */
export function Navbar() {
  return (
    <div className="fixed top-3 right-3 z-10 flex items-center gap-1 sm:top-4 sm:right-6">
      {/* <SocialLinks /> */}
      <ThemeSwitcher />
    </div>
  )
}
