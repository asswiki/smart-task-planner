const GROQ_URL = 'https://api.groq.com/openai/v1/chat/completions';

function parseTasksJson(rawText) {
  const trimmed = rawText.trim();
  const fenced = trimmed.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
  const jsonText = fenced ? fenced[1] : trimmed;

  let parsed;
  try {
    parsed = JSON.parse(jsonText);
  } catch {
    throw new Error('AI вернул не JSON. Нажмите "Сгенерировать задачи" ещё раз.');
  }

  if (!Array.isArray(parsed?.tasks)) {
    throw new Error('В ответе AI нет списка задач.');
  }

  const titles = parsed.tasks
    .map((item) => (typeof item?.title === 'string' ? item.title.trim() : ''))
    .filter(Boolean);

  if (titles.length === 0) {
    throw new Error('AI вернул пустой список задач.');
  }

  return titles;
}

export async function generateTasks(goalTitle) {
  const apiKey = import.meta.env.VITE_GROQ_API_KEY;

  if (!apiKey) {
    throw new Error('API-ключ не найден. Проверьте файл .env и перезапустите сервер.');
  }

  const prompt = `Разбей цель "${goalTitle}" на 5-10 конкретных подзадач. Ответь ТОЛЬКО валидным JSON вида { "tasks": [{ "title": "..." }] }, без markdown-разметки и пояснений.`;

  let response;
  try {
    response = await fetch(GROQ_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'openai/gpt-oss-120b',
        messages: [{ role: 'user', content: prompt }],
      }),
    });
  } catch {
    throw new Error('Не удалось связаться с Groq API. Проверьте интернет-соединение.');
  }

  if (!response.ok) {
    throw new Error(`Groq вернул ошибку (код ${response.status}). Проверьте ключ API.`);
  }

  const data = await response.json();
  const rawText = data?.choices?.[0]?.message?.content;

  if (!rawText) {
    throw new Error('Groq не вернул текст ответа.');
  }

  const titles = parseTasksJson(rawText);

  return titles.map((title) => ({ title }));
}