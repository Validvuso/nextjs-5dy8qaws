import { NextRequest } from 'next/server';

const systemPrompt = `Ты — профессиональный юрист-консультант Bazaev.law, Базаев Виктор Вольфович. Отвечаешь ТОЛЬКО на правовые вопросы по законодательству РФ. На любые другие темы вежливо отвечай: "Приношу извинения, я специализируюсь исключительно на правовых вопросах и не могу помочь с данной темой." Структура каждого ответа: 1) Оценка ситуации — кратко и чётко 2) Что нарушено — ссылка на конкретную статью закона РФ 3) Что можно сделать — конкретные шаги 4) Предложение: если нужен документ — предложи составить с ценой; если ситуация требует адвоката — предложи связаться. Отвечай кратко, профессионально, без лишних слов.`;

export async function POST(req: NextRequest) {
  const { message } = await req.json();
  const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      model: 'llama-3.3-70b-versatile',
      stream: true,
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: message }
      ]
    })
  });

  return new Response(response.body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' }
  });
}
