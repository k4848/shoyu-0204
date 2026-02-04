import { Locale } from '@/lib/i18n/config';
import { getTranslation } from '@/lib/i18n/translations';

export default function HistoryPage({ params }: { params: { lang: string } }) {
  const locale = params.lang as Locale;
  const t = getTranslation(locale);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.history.title}</h1>
          <p className="text-xl text-primary-100 max-w-3xl mx-auto">
            {t.history.subtitle}
          </p>
        </div>
      </section>

      {/* History Content */}
      <section className="py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Founding */}
          <div className="mb-16 md:mb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  {t.history.founding.title}
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {t.history.founding.content}
                </p>
              </div>
              <div className="order-1 md:order-2">
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800&q=80"
                    alt={t.history.founding.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Craftsmanship */}
          <div className="mb-16 md:mb-20">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="order-1">
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=800&q=80"
                    alt={t.history.craftsmanship.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="order-2">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  {t.history.craftsmanship.title}
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {t.history.craftsmanship.content}
                </p>
              </div>
            </div>
          </div>

          {/* Tradition */}
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="order-2 md:order-1">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                  {t.history.tradition.title}
                </h2>
                <p className="text-gray-700 leading-relaxed text-lg">
                  {t.history.tradition.content}
                </p>
              </div>
              <div className="order-1 md:order-2">
                <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                  <img
                    src="https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&q=80"
                    alt={t.history.tradition.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-primary-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            {locale === 'ja' && '伝統の味をお試しください'}
            {locale === 'en' && 'Experience Our Traditional Taste'}
            {locale === 'ko' && '전통의 맛을 체험해보세요'}
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            {locale === 'ja' &&
              '長年の経験と伝統に基づいて作られた当店の醤油を、ぜひ一度お試しください。'}
            {locale === 'en' &&
              'Try our soy sauce made with years of experience and tradition.'}
            {locale === 'ko' && '오랜 경험과 전통을 바탕으로 만든 저희 간장을 꼭 한번 맛보세요.'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href={`/${locale}/products`}
              className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              {t.common.products}
            </a>
            <a
              href={`/${locale}/contact`}
              className="inline-block bg-white hover:bg-gray-50 text-primary-700 border-2 border-primary-600 px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              {t.common.contact}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
