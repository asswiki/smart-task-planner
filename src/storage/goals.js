// Один ключ для всего списка целей в браузере
const GOALS_STORAGE_KEY = 'goals'

/** Читает массив целей из localStorage. Если данных нет — возвращает []. */
export function getGoals() {
  const raw = localStorage.getItem(GOALS_STORAGE_KEY)
  if (!raw) {
    return []
  }

  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    // Повреждённый JSON не должен ломать приложение
    return []
  }
}

/** Добавляет цель в начало списка и сохраняет обратно в localStorage. */
export function addGoal(goal) {
  const goals = getGoals()
  const updatedGoals = [goal, ...goals]
  localStorage.setItem(GOALS_STORAGE_KEY, JSON.stringify(updatedGoals))
  return updatedGoals
}

/** Ищет одну цель по id. Если не найдена — возвращает null. */
export function getGoalById(id) {
  return getGoals().find((goal) => goal.id === id) ?? null
}
