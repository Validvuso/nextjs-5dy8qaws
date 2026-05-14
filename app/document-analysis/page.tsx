import { Nav } from '@/components/nav';

export default function Page() {
  return <main><Nav /><div className="mx-auto max-w-4xl p-6 space-y-4"><h1 className="text-3xl font-bold">Анализ документа</h1><div className="rounded-xl border border-dashed border-gold/40 p-10">Загрузите фото или PDF до 20МБ</div><div className="rounded-xl border border-gold/30 p-4">Тип · Суть · Нарушения · Сроки · Риски · Рекомендации</div><div className="flex gap-3"><button className="rounded bg-gold px-4 py-2 text-navy">Составить ответный документ</button><button className="rounded border border-gold px-4 py-2">Обжаловать</button><button className="rounded border border-gold px-4 py-2">Проконсультироваться</button></div></div></main>;
}
