import { Button, useTheme } from "@heroui/react"
import { MoonIcon, SunIcon } from "lucide-react"

// The app's only theme controller. Until the visitor presses the button, the
// theme follows their OS ("system"); after that their choice is saved.
export function ThemeSwitcher() {
  const { resolvedTheme, setTheme } = useTheme("system")
  const isDark = resolvedTheme === "dark"

  return (
    <Button
      isIconOnly
      size="sm"
      variant="tertiary"
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      onPress={() => setTheme(isDark ? "light" : "dark")}
    >
      {isDark ? <SunIcon aria-hidden /> : <MoonIcon aria-hidden />}
    </Button>
  )
}
