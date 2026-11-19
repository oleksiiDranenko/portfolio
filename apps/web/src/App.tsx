import { createBrowserRouter, RouterProvider } from "react-router"

import { RootLayout } from "@/components/layout/root-layout"
import { HomePage } from "@/pages/home"
import { NotFoundPage } from "@/pages/not-found"

const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: "*", element: <NotFoundPage /> },
    ],
  },
])

export function App() {
  return <RouterProvider router={router} />
}

export default App
