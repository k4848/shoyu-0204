import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { getTranslation } from '@/lib/i18n/translations';
import { products } from '@/lib/data/products';

export default function HomePage({ params }: { params: { lang: string } }) {
  const locale = params.lang as Locale;
  const t = getTranslation(locale);

  const featuredProducts = products.slice(0, 3);

  return (
    <div>
      {/* Hero Section with Animation */}
      <section className="relative h-[70vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center animate-slow-zoom"
            style={{
              backgroundImage:
                'url(https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=1920&q=80)',
            }}
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 text-center text-white px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 drop-shadow-lg">
            {t.home.hero.title}
          </h1>
          <p className="text-xl md:text-2xl mb-8 drop-shadow-md">
            {t.home.hero.subtitle}
          </p>
          <Link
            href={`/${locale}/products`}
            className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-8 py-3 rounded-lg text-lg font-semibold transition-colors shadow-lg hover:shadow-xl"
          >
            {t.home.hero.cta}
          </Link>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              {t.home.featured.title}
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              {t.home.featured.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Link
                key={product.id}
                href={`/${locale}/products/${product.id}`}
                className="group"
              >
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name[locale]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="text-sm text-primary-600 font-medium mb-2">
                      {product.category[locale]}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {product.name[locale]}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-2 mb-4">
                      {product.description[locale]}
                    </p>
                    <div className="text-2xl font-bold text-primary-700">
                      ¥{product.price.toLocaleString()}
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              href={`/${locale}/products`}
              className="inline-block bg-accent-700 hover:bg-accent-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
            >
              {t.common.learnMore}
            </Link>
          </div>
        </div>
      </section>

      {/* Brand Story */}
      <section className="py-16 md:py-24 bg-primary-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                {t.history.title}
              </h2>
              <p className="text-gray-700 leading-relaxed mb-6">
                {t.history.founding.content.substring(0, 200)}...
              </p>
              <Link
                href={`/${locale}/history`}
                className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                {t.common.learnMore}
              </Link>
            </div>
            <div className="order-1 md:order-2">
              <div className="aspect-[4/3] rounded-lg overflow-hidden shadow-xl">
                <img
                  src="https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800&q=80"
                  alt="History"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
