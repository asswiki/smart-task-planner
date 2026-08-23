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

    const newGoal = {
      id: crypto.randomUUID(),
      title: trimmedTitle,
      createdAt: new Date().toISOString(),
    }

    addGoal(newGoal)
    navigate(`/goals/${newGoal.id}`)
  }

  return (
    <section>
      <h1 className="text-2xl font-semibold text-white">Новая цель</h1>
      <p className="mt-2 text-slate-400">
        Опишите крупную цель одним предложением — задачи добавим позже.
      </p>

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label htmlFor="goal-title" className="mb-1 block text-sm font-medium text-slate-300">
            Ваша цель
          </label>
          <input
            id="goal-title"
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Например: Запустить свой блог"
            className="w-full rounded-lg border border-slate-700 bg-slate-900 px-3 py-2.5 text-white placeholder-slate-500 outline-none transition-shadow focus:border-indigo-500 focus:ring-2 focus:ring-indigo-950"
            required
          />
        </div>

        <button
          type="submit"
          className="rounded-lg bg-indigo-600 px-5 py-2.5 font-medium text-white transition-colors hover:bg-indigo-500"
        >
          ✨ Создать
        </button>
      </form>
    </section>
  )
}