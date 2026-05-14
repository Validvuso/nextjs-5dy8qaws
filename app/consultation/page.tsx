'use client';

import { useState } from 'react';
import { Nav } from '@/components/nav';

const triggerWords = ['постановление','протокол','решение','определение','претензия','договор','акт','исполнительный лист','повестка','уведомление','письмо','документ','справка','бумага'];

export default function ConsultationPage() {
  const [q, setQ] = useState('');
  const [messages, setMessages] = useState([{ role: 'assistant', content: 'Здравствуйте! Опишите вашу ситуацию — я внимательно изучу и дам правовую оценку.' }]);
  const [typing, setTyping] = useState(false);

  const showAttach = triggerWords.some((w) => q.toLowerCase().includes(w));

  async function send() {
    if (!q.trim()) return;
    const user = q;
    setMessages((m) => [...m, { role: 'user', content: user }]);
    setQ('');
    setTyping(true);
    await new Promise((r) => setTimeout(r, 1700));

    const resp = await fetch('/api/chat', { method: 'POST', body: JSON.stringify({ message: user }) });
    const reader = resp.body?.getReader();
    const decoder = new TextDecoder();
    let acc = '';
    setMessages((m) => [...m, { role: 'assistant', content: '' }]);
    if (reader) {
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        acc += decoder.decode(value);
        setMessages((m) => {
          const copy = [...m];
          copy[copy.length - 1] = { role: 'assistant', content: acc };
          return copy;
        });
      }
    }
    setTyping(false);
  }

  return (
    <main>
      <Nav />
      <div className="mx-auto max-w-4xl p-4">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-navy border border-gold text-gold font-bold">ВБ</div>
          <div><p>Bazaev.law — Юрист-консультант</p><p className="text-xs text-white/70">на связи</p></div>
        </div>
        <div className="space-y-3 rounded-xl border border-gold/30 p-4 min-h-[350px]">
          {messages.map((m, i) => <div key={i} className={m.role === 'user' ? 'text-right' : ''}>{m.content}</div>)}
          {typing && <div className="text-gold">Виктор изучает ваш вопрос...</div>}
        </div>
        {showAttach && <div className="mt-3 rounded-lg border border-gold/50 p-3">Прикрепите документ для точного анализа: 📷 Фото · 📄 PDF</div>}
        <div className="mt-4 flex gap-2">
          <button className="rounded border border-gold px-3">📎</button>
          <button className="rounded border border-gold px-3">📄</button>
          <input value={q} onChange={(e) => setQ(e.target.value)} className="flex-1 rounded bg-white/10 p-2" />
          <button onClick={send} className="rounded bg-gold px-4 text-navy">Отправить</button>
        </div>
      </div>
    </main>
  );
}
