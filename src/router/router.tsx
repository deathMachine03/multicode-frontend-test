import { createBrowserRouter, Navigate } from "react-router-dom"
import { TablePage } from "@/features/table/pages/table-page"

export const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/table" replace /> },

  { path: "/table", element: <TablePage /> },
  { path: "/table/new", element: <TablePage /> },
  { path: "/table/:id", element: <TablePage /> },
])
