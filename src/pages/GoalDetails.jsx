import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { generateTasks } from '../api/generateTasks.js'
import { getGoalById } from '../storage/goals.js'
import {
  getTasksByGoalId,
  replaceTasksForGoal,
  updateTask,
} from '../storage/tasks.js'

export default function GoalDetails() {
  const { id } = useParams()
  const goal = getGoalById(id)

  const [tasks, setTasks] = useState(() => getTasksByGoalId(id))
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    if (!toastMessage) return
    const timer = setTimeout(() => setToastMessage(''), 3000)
    return () => clearTimeout(timer)
  }, [toastMessage])

  if (!goal) {
    return (
      <section>
        <h1 className="text-2xl font-semibold text-white">Цель не найдена</h1>
        <p className="mt-2 text-slate-400">id из адреса: {id}</p>
        <Link to="/" className="mt-4 inline-block text-indigo-400 underline">
          На главную
        </Link>
      </section>
    )
  }

  const completedCount = tasks.filter((task) => task.completed).length
  const progressPercent = tasks.length > 0 ? Math.round((completedCount / tasks.length) * 100) : 0

  async function handleGenerate() {
    setErrorMessage('')
    setIsLoading(true)

    try {
      const generated = await generateTasks(goal.title)

      const savedTasks = generated.map((item) => ({
        id: crypto.randomUUID(),
        title: item.title,
        completed: false,
        parentGoal: goal.id,
      }))

      replaceTasksForGoal(goal.id, savedTasks)
      setTasks(savedTasks)
      setToastMessage(`Готово! Сгенерировано задач: ${savedTasks.length}`)
    } catch (error) {
      setErrorMessage(error.message || 'Не получилось сгенерировать задачи.')
    } finally {
      setIsLoading(false)
    }
  }

  function handleToggleTask(task) {
    const updatedTask = { ...task, completed: !task.completed }
    updateTask(updatedTask)
    setTasks((current) =>
      current.map((item) => (item.id === updatedTask.id ? updatedTask : item)),
    )
  }

  return (
    <section>
      <h1 className="text-2xl font-semibold text-white">{goal.title}</h1>
      <p className="mt-2 text-sm text-slate-500">id: {id}</p>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleGenerate}
          disabled={isLoading}
          className="rounded-lg bg-indigo-600 px-5 py-2.5 font-medium text-white transition-colors hover:bg-indigo-500 disabled:cursor-not-allowed disabled:bg-indigo-900"
        >
          {isLoading ? '⏳ Генерация…' : '✨ Сгенерировать задачи'}
        </button>
      </div>

      {tasks.length > 0 && (
        <div className="mt-5">
          <div className="flex items-center justify-between text-sm text-slate-400">
            <span>{completedCount} из {tasks.length} выполнено</span>
            <span>{progressPercent}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-800">
            <div
              className="h-full rounded-full bg-indigo-500 transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      )}

      {errorMessage && (
        <p className="mt-4 rounded-lg border border-red-900 bg-red-950 px-3 py-2 text-red-300">
          {errorMessage}
        </p>
      )}

      {isLoading && (
        <p className="mt-4 text-slate-400">Ждём ответ от AI, это может занять несколько секунд…</p>
      )}

      {tasks.length > 0 && (
        <ul className="mt-6 space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-start gap-3 rounded-xl border border-slate-800 bg-slate-900 px-4 py-3 shadow-sm transition-colors"
            >
              <input
                id={`task-${task.id}`}
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleTask(task)}
                className="mt-1 h-4 w-4 accent-indigo-500"
              />
              <label
                htmlFor={`task-${task.id}`}
                className={task.completed ? 'text-slate-500 line-through transition-all' : 'text-slate-200 transition-all'}
              >
                {task.title}
              </label>
            </li>
          ))}
        </ul>
      )}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 rounded-lg bg-indigo-600 px-4 py-3 text-white shadow-lg">
          {toastMessage}
        </div>
      )}
    </section>
  )
}