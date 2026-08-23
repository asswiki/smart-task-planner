import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addGoal } from '../storage/goals.js'

export default function NewGoal() {
  const [title, setTitle] = useState('')
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault()

    const trimmedTitle = title.trim()
    if (!trimmedTitle) {
      return
    }

    // id нужен и для URL, и чтобы потом найти цель в localStorage
    const newGoal = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      createdAt: new Date().toISOString(),
    }

    addGoal(newGoal)
    // После сохранения сразу открываем экран этой цели
    navigate(`/goals/${newGoal.id}`)
  }

  return (
    <section>
      <h1 className="text-2xl font-semibold">Новая цель</h1>
      <p className="mt-2 text-slate-600">
        Опишите крупную цель одним предложением — задачи добавим позже.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="goal-title" className="mb-1 block text-sm font-medium">
            Ваша цель
          </label>
          <input
            id="goal-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Например: Запустить свой блог"
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
            required
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-700"
        >
          Создать
        </button>
      </form>
    </section>
  )
}
