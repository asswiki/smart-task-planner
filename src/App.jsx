import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import NewGoal from './pages/NewGoal.jsx'
import GoalDetails from './pages/GoalDetails.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <nav className="mx-auto flex max-w-3xl items-center gap-6 px-4 py-3">
          <Link to="/" className="font-semibold text-slate-900">
            Smart Task Planner
          </Link>
          <Link to="/new" className="text-slate-600 hover:text-slate-900">
            Новая цель
          </Link>
        </nav>
      </header>

      <main className="mx-auto max-w-3xl px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/new" element={<NewGoal />} />
          <Route path="/goals/:id" element={<GoalDetails />} />
        </Routes>
      </main>
    </div>
  )
}
