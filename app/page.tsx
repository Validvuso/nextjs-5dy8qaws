import Link from 'next/link';
import { Logo } from '@/components/logo';
import { Nav } from '@/components/nav';

export default function HomePage() {
  return (
    <main>
      <Nav />
      <section className="mx-auto max-w-6xl space-y-8 p-6">
        <Logo />
        <h1 className="text-4xl font-bold">Bazaev.law — Бесплатная юридическая помощь онлайн</h1>
        <p className="max-w-3xl text-white/90">
          Базаев Виктор Вольфович — адвокат МКА «Дэкстра». Профессиональная правовая оценка,
          анализ документов и подготовка процессуальных материалов.
        </p>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-gold/30 p-4">Консультация бесплатно</div>
          <div className="rounded-xl border border-gold/30 p-4">Документы от 1500₽</div>
          <div className="rounded-xl border border-gold/30 p-4">Адвокат онлайн</div>
        </div>
        <Link href="/consultation" className="inline-block rounded-xl bg-gold px-8 py-4 font-semibold text-navy">
          Получить бесплатную консультацию
        </Link>
      </section>
      <footer className="border-t border-gold/20 p-6 text-sm text-white/80">
        +7 929 601-64-44 · bazaevwolf@gmail.com · МКА «Дэкстра»
      </footer>
    </main>
  );
}
