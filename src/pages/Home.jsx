import { Link } from 'react-router-dom'
import { getGoals } from '../storage/goals.js'

export default function Home() {
  // Читаем цели при каждом рендере страницы (после возврата с /new список обновится)
  const goals = getGoals()

  return (
    <section>
      <h1 className="text-2xl font-semibold">Мои цели</h1>

      {goals.length === 0 ? (
        <p className="mt-4 text-slate-600">
          Пока нет целей.{' '}
          <Link to="/new" className="text-blue-600 underline">
            Создать первую
          </Link>
        </p>
      ) : (
        <ul className="mt-4 space-y-2">
          {goals.map((goal) => (
            <li key={goal.id}>
              <Link
                to={`/goals/${goal.id}`}
                className="block rounded-lg border border-slate-200 bg-white px-4 py-3 hover:border-blue-300 hover:bg-blue-50"
              >
                {goal.title}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
