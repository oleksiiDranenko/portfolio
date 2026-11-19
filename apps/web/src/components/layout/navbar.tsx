import { ThemeSwitcher } from "@/components/theme-switcher"

/** The only fixed UI: the theme toggle in the top-right corner. */
export function Navbar() {
  return (
    <div className="fixed top-3 right-3 z-10 sm:top-4 sm:right-6">
      <ThemeSwitcher />
    </div>
  )
}
