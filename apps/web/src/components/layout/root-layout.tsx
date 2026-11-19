import { Outlet, ScrollRestoration } from "react-router"

import { Navbar } from "@/components/layout/navbar"

export function RootLayout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
      <ScrollRestoration />
    </>
  )
}
