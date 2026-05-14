import { Nav } from '@/components/nav';

export default function Page(){return <main><Nav /><div className="mx-auto max-w-4xl p-6"><h1 className="text-3xl font-bold">Заказать документ</h1><ul className="mt-4 space-y-2"><li>📝 Заявление / Претензия / Жалоба = 1 500 ₽</li><li>⚖️ Апелляция / Обжалование / Договор = 3 000 ₽</li><li>🏛️ Исковое заявление в суд = 5 000 ₽</li></ul><p className="mt-4 text-white/80">Далее: описание ситуации → загрузка документов → оплата (заглушка ЮКасса) → генерация Word+PDF → отправка на email.</p></div></main>}
