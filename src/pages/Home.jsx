import { Link } from 'react-router-dom'
import { getGoals } from '../storage/goals.js'

export default function Home() {
  const goals = getGoals()

  return (
    <section>
      <h1 className="text-2xl font-semibold text-white">Мои цели</h1>

      {goals.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-dashed border-slate-700 bg-slate-900 px-6 py-12 text-center">
          <div className="text-4xl">🎯</div>
          <p className="mt-3 text-slate-400">Пока нет целей</p>
          <Link
            to="/new"
            className="mt-4 inline-block rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white transition-colors hover:bg-indigo-500"
          >
            Создать первую цель
          </Link>
        </div>
      ) : (
        <ul className="mt-6 space-y-3">
          {goals.map((goal) => (
            <li key={goal.id}>
              <Link
                to={`/goals/${goal.id}`}
                className="block rounded-xl border border-slate-800 bg-slate-900 px-5 py-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-950"
              >
                <span className="font-medium text-slate-100">{goal.title}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}