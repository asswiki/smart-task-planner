import { useState } from 'react'
import { Link } from 'react-router-dom'
import { getGoals, deleteGoal } from '../storage/goals.js'

export default function Home() {
  const [goals, setGoals] = useState(() => getGoals())

  function handleDelete(event, goalId, goalTitle) {
    event.preventDefault() // чтобы клик по кнопке не переходил по ссылке карточки
    event.stopPropagation()

    const confirmed = window.confirm(`Удалить цель "${goalTitle}"? Это действие нельзя отменить.`)
    if (!confirmed) return

    const updatedGoals = deleteGoal(goalId)
    setGoals(updatedGoals)
  }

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
                className="group flex items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-5 py-4 shadow-sm transition-all hover:-translate-y-0.5 hover:border-indigo-500 hover:shadow-lg hover:shadow-indigo-950"
              >
                <span className="font-medium text-slate-100">{goal.title}</span>
                <button
                  type="button"
                  onClick={(event) => handleDelete(event, goal.id, goal.title)}
                  className="ml-4 rounded-lg px-3 py-1.5 text-sm text-slate-500 opacity-0 transition-opacity hover:bg-red-950 hover:text-red-300 group-hover:opacity-100"
                  aria-label={`Удалить цель ${goal.title}`}
                >
                  🗑 Удалить
                </button>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}