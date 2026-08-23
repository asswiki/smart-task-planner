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

  // Список задач этой цели — сразу из localStorage, потом обновляем после генерации
  const [tasks, setTasks] = useState(() => getTasksByGoalId(id))
  const [isLoading, setIsLoading] = useState(false)
  const [errorMessage, setErrorMessage] = useState('')
  const [toastMessage, setToastMessage] = useState('')

  // Toast сам скрывается через 3 секунды
  useEffect(() => {
    if (!toastMessage) return
    const timer = setTimeout(() => setToastMessage(''), 3000)
    return () => clearTimeout(timer)
  }, [toastMessage])

  if (!goal) {
    return (
      <section>
        <h1 className="text-2xl font-semibold">Цель не найдена</h1>
        <p className="mt-2 text-slate-600">id из адреса: {id}</p>
        <Link to="/" className="mt-4 inline-block text-blue-600 underline">
          На главную
        </Link>
      </section>
    )
  }

  const completedCount = tasks.filter((task) => task.completed).length

  async function handleGenerate() {
    setErrorMessage('')
    setIsLoading(true)

    try {
      const generated = await generateTasks(goal.title)

      // API даёт только title — остальные поля добавляем сами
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
      // Показываем текст ошибки в интерфейсе, а не падаем белым экраном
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
      <h1 className="text-2xl font-semibold">{goal.title}</h1>
      <p className="mt-2 text-sm text-slate-500">id: {id}</p>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleGenerate}
          disabled={isLoading}
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-300 transition-colors"
        >
          {isLoading ? 'Генерация…' : 'Сгенерировать задачи'}
        </button>

        {tasks.length > 0 && (
          <p className="text-slate-600">
            {completedCount} из {tasks.length} выполнено
          </p>
        )}
      </div>

      {errorMessage && (
        <p className="mt-4 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">
          {errorMessage}
        </p>
      )}

      {isLoading && (
        <p className="mt-4 text-slate-500">Ждём ответ от AI, это может занять несколько секунд…</p>
      )}

      {tasks.length > 0 && (
        <ul className="mt-6 space-y-2">
          {tasks.map((task) => (
            <li
              key={task.id}
              className="flex items-start gap-3 rounded-lg border border-slate-200 bg-white px-4 py-3 transition-colors"
            >
              <input
                id={`task-${task.id}`}
                type="checkbox"
                checked={task.completed}
                onChange={() => handleToggleTask(task)}
                className="mt-1 h-4 w-4"
              />
              <label
                htmlFor={`task-${task.id}`}
                className={task.completed ? 'text-slate-400 line-through transition-all' : 'transition-all'}
              >
                {task.title}
              </label>
            </li>
          ))}
        </ul>
      )}

      {toastMessage && (
        <div className="fixed bottom-6 right-6 rounded-lg bg-slate-900 px-4 py-3 text-white shadow-lg animate-[fadeIn_0.2s_ease-in]">
          {toastMessage}
        </div>
      )}
    </section>
  )
}