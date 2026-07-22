import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { LandingPage } from '@/pages/LandingPage'
import { DashboardLayout } from '@/layouts/DashboardLayout'
import { Overview } from '@/pages/dashboard/Overview'
import { Documents } from '@/pages/dashboard/Documents'
import { KnowledgeGraph } from '@/pages/dashboard/KnowledgeGraph'
import { Copilot } from '@/pages/dashboard/Copilot'
import { Maintenance } from '@/pages/dashboard/Maintenance'
import { Compliance } from '@/pages/dashboard/Compliance'
import { LessonsLearned } from '@/pages/dashboard/LessonsLearned'
import { Analytics } from '@/pages/dashboard/Analytics'
import { Settings } from '@/pages/dashboard/Settings'
import { Toaster } from '@/components/ui/Toaster'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="documents" element={<Documents />} />
          <Route path="knowledge-graph" element={<KnowledgeGraph />} />
          <Route path="copilot" element={<Copilot />} />
          <Route path="maintenance" element={<Maintenance />} />
          <Route path="compliance" element={<Compliance />} />
          <Route path="lessons" element={<LessonsLearned />} />
          <Route path="analytics" element={<Analytics />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
      <Toaster />
    </Router>
  )
}

export default App
