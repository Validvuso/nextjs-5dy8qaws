import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Bazaev.law — Бесплатная юридическая консультация онлайн',
  description:
    'Бесплатная консультация юриста онлайн. Составление заявлений, исковых заявлений, обжалований. Адвокат Базаев В.В., МКА Дэкстра, Москва',
  openGraph: {
    title: 'Bazaev.law — Бесплатная юридическая консультация онлайн',
    description:
      'Бесплатная консультация юриста онлайн. Составление заявлений, исковых заявлений, обжалований. Адвокат Базаев В.В., МКА Дэкстра, Москва',
    type: 'website'
  },
  manifest: '/manifest.webmanifest'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
