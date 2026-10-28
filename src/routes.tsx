import { Navigate, Route, Routes } from 'react-router'

import { Layout } from './layout/Layout'
import HomePage from './pages/Home'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en" replace />} />
      <Route path="/:lang" element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="*" element={<Navigate to=".." relative="path" replace />} />
      </Route>
      <Route path="*" element={<Navigate to="/en" replace />} />
    </Routes>
  )
}
