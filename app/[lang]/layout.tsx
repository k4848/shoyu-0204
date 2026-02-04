import { Locale, isValidLocale } from '@/lib/i18n/config';
import { ReactNode } from 'react';
import { redirect } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export async function generateStaticParams() {
  return [{ lang: 'ja' }, { lang: 'en' }, { lang: 'ko' }];
}

export default function LocaleLayout({
  children,
  params,
}: {
  children: ReactNode;
  params: { lang: string };
}) {
  if (!isValidLocale(params.lang)) {
    redirect('/ja');
  }

  const locale = params.lang as Locale;

  return (
    <div className="min-h-screen flex flex-col">
      <Header locale={locale} />
      <main className="flex-grow pt-16 md:pt-20">{children}</main>
      <Footer locale={locale} />
    </div>
  );
}
