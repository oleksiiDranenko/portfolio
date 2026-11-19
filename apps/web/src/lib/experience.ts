import { addYears, differenceInYears } from "date-fns"

/**
 * Years elapsed since `start`, rounded down to one decimal so the page
 * never overstates the time: "1.4 years", "2 years", "1 year".
 */
export function yearsSince(start: Date, now: Date = new Date()) {
  // Whole years, plus how far we are between the last and next anniversary.
  const whole = differenceInYears(now, start)
  const last = addYears(start, whole).getTime()
  const next = addYears(start, whole + 1).getTime()
  const years = whole + (now.getTime() - last) / (next - last)
  const value = Math.max(0, Math.floor(years * 10) / 10)
  const formatted = new Intl.NumberFormat("en", {
    maximumFractionDigits: 1,
  }).format(value)

  return `${formatted} ${value === 1 ? "year" : "years"}`
}
