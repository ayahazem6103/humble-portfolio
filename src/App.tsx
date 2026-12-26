import { BrowserRouter } from 'react-router'

import { AppRoutes } from './routes'

export default function App() {
  return (
    <BrowserRouter basename="/humble-portfolio">
      <AppRoutes />
    </BrowserRouter>
  )
}
