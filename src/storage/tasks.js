const TASKS_STORAGE_KEY = 'tasks'

function readTasks() {
  const raw = localStorage.getItem(TASKS_STORAGE_KEY)
  if (!raw) {
    return []
  }

  try {
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeTasks(tasks) {
  localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks))
}

/** Все задачи одной цели (по полю parentGoal). */
export function getTasksByGoalId(goalId) {
  return readTasks().filter((task) => task.parentGoal === goalId)
}

/**
 * Заменяет задачи этой цели новыми.
 * Задачи других целей не трогаем.
 */
export function replaceTasksForGoal(goalId, newTasks) {
  const otherGoalsTasks = readTasks().filter((task) => task.parentGoal !== goalId)
  writeTasks([...otherGoalsTasks, ...newTasks])
}

/** Обновляет одну задачу (например, смену completed) и сохраняет весь список. */
export function updateTask(updatedTask) {
  const tasks = readTasks().map((task) =>
    task.id === updatedTask.id ? updatedTask : task,
  )
  writeTasks(tasks)
}
