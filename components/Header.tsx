'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Locale, locales } from '@/lib/i18n/config';
import { getTranslation } from '@/lib/i18n/translations';

interface HeaderProps {
  locale: Locale;
}

export default function Header({ locale }: HeaderProps) {
  const pathname = usePathname();
  const t = getTranslation(locale);

  const navigation = [
    { name: t.common.home, href: `/${locale}` },
    { name: t.common.products, href: `/${locale}/products` },
    { name: t.common.stores, href: `/${locale}/stores` },
    { name: t.common.history, href: `/${locale}/history` },
    { name: t.common.contact, href: `/${locale}/contact` },
  ];

  const changeLocale = (newLocale: Locale) => {
    const pathWithoutLocale = pathname.replace(/^\/[a-z]{2}/, '');
    return `/${newLocale}${pathWithoutLocale}`;
  };

  return (
    <header className="bg-white/95 backdrop-blur-sm shadow-sm fixed top-0 left-0 right-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16 md:h-20">
          <Link href={`/${locale}`} className="flex items-center space-x-2">
            <span className="text-2xl md:text-3xl font-bold text-primary-700">醤</span>
            <span className="text-lg md:text-xl font-semibold text-gray-800">SHOYU</span>
          </Link>

          <div className="hidden md:flex items-center space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-gray-700 hover:text-primary-600 transition-colors font-medium"
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-2">
            {locales.map((loc) => (
              <Link
                key={loc}
                href={changeLocale(loc)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
                  locale === loc
                    ? 'bg-primary-600 text-white shadow-md'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {loc.toUpperCase()}
              </Link>
            ))}
          </div>
        </div>

        <div className="md:hidden pb-3">
          <div className="flex justify-around space-x-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-xs text-gray-700 hover:text-primary-600 transition-colors"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
