import { Navigate, Route, Routes } from 'react-router'

import { Layout } from './layout/Layout'
import AboutPage from './pages/about'
import EducationPage from './pages/education'
import ExperiencePage from './pages/experience'
import ProjectsPage from './pages/projects'

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/en/about" replace />} />
      <Route path="/:lang" element={<Layout />}>
        <Route index element={<Navigate to="about" replace />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="experience" element={<ExperiencePage />} />
        <Route path="projects" element={<ProjectsPage />} />
        <Route path="education" element={<EducationPage />} />
        <Route path="*" element={<Navigate to="about" replace />} />
      </Route>
      <Route path="*" element={<Navigate to="/en/about" replace />} />
    </Routes>
  )
}
