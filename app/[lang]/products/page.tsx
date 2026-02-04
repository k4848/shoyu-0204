import Link from 'next/link';
import { Locale } from '@/lib/i18n/config';
import { getTranslation } from '@/lib/i18n/translations';
import { products } from '@/lib/data/products';

export default function ProductsPage({ params }: { params: { lang: string } }) {
  const locale = params.lang as Locale;
  const t = getTranslation(locale);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-primary-700 to-primary-900 text-white py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{t.products.title}</h1>
          <p className="text-xl text-primary-100">{t.products.subtitle}</p>
        </div>
      </section>

      {/* Products Grid */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/${locale}/products/${product.id}`}
                className="group"
              >
                <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow h-full flex flex-col">
                  <div className="aspect-square overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name[locale]}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex-grow flex flex-col">
                    <div className="text-sm text-primary-600 font-medium mb-2">
                      {product.category[locale]}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-3">
                      {product.name[locale]}
                    </h3>
                    <p className="text-gray-600 text-sm line-clamp-3 mb-4 flex-grow">
                      {product.description[locale]}
                    </p>
                    <div className="flex items-center justify-between mt-auto">
                      <div className="text-2xl font-bold text-primary-700">
                        ¥{product.price.toLocaleString()}
                      </div>
                      <span className="text-primary-600 font-medium group-hover:translate-x-1 transition-transform">
                        {t.common.viewDetails} →
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
