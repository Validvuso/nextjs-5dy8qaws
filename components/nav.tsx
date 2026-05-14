import Link from 'next/link';

const links = [
  ['Главная', '/'],
  ['Консультация', '/consultation'],
  ['Анализ документа', '/document-analysis'],
  ['Заказать документ', '/order-document'],
  ['Адвокаты', '/lawyers'],
  ['Мои документы', '/my-documents'],
  ['Профиль', '/profile'],
  ['Поддержка', '/support']
];

export function Nav() {
  return (
    <nav className="sticky top-0 z-20 border-b border-gold/20 bg-navy/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap gap-3 p-4 text-sm">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="text-white/90 hover:text-gold">
            {label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
