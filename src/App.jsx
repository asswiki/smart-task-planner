import { Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home.jsx'
import NewGoal from './pages/NewGoal.jsx'
import GoalDetails from './pages/GoalDetails.jsx'

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800 bg-slate-900">
        <nav className="mx-auto flex max-w-3xl items-center gap-6 px-4 py-3">
          <Link to="/" className="font-semibold text-white">
            ✨ Smart Task Planner
          </Link>
          <Link to="/new" className="text-slate-400 hover:text-white">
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