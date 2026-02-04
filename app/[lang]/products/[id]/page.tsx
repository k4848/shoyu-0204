import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Locale } from '@/lib/i18n/config';
import { getTranslation } from '@/lib/i18n/translations';
import { products } from '@/lib/data/products';

export async function generateStaticParams() {
  const params = [];
  const langs = ['ja', 'en', 'ko'];
  
  for (const lang of langs) {
    for (const product of products) {
      params.push({
        lang,
        id: product.id,
      });
    }
  }
  
  return params;
}

export default function ProductDetailPage({
  params,
}: {
  params: { lang: string; id: string };
}) {
  const locale = params.lang as Locale;
  const t = getTranslation(locale);

  const product = products.find((p) => p.id === params.id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category[locale] === product.category[locale])
    .slice(0, 3);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <nav className="flex items-center space-x-2 text-sm text-gray-600">
            <Link href={`/${locale}`} className="hover:text-primary-600">
              {t.common.home}
            </Link>
            <span>/</span>
            <Link href={`/${locale}/products`} className="hover:text-primary-600">
              {t.common.products}
            </Link>
            <span>/</span>
            <span className="text-gray-900">{product.name[locale]}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <section className="py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="aspect-square rounded-lg overflow-hidden shadow-xl">
              <img
                src={product.image}
                alt={product.name[locale]}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-center">
              <div className="text-sm text-primary-600 font-medium mb-3">
                {product.category[locale]}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {product.name[locale]}
              </h1>
              <p className="text-gray-700 leading-relaxed mb-6 text-lg">
                {product.description[locale]}
              </p>
              <div className="text-4xl font-bold text-primary-700 mb-8">
                ¥{product.price.toLocaleString()}
              </div>
              <Link
                href={`/${locale}/contact`}
                className="inline-block bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-colors text-center"
              >
                {t.common.contact}
              </Link>
            </div>
          </div>

          {/* Related Products */}
          {relatedProducts.length > 0 && (
            <div className="mt-20">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-8">
                {locale === 'ja' && '関連商品'}
                {locale === 'en' && 'Related Products'}
                {locale === 'ko' && '관련 제품'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {relatedProducts.map((relatedProduct) => (
                  <Link
                    key={relatedProduct.id}
                    href={`/${locale}/products/${relatedProduct.id}`}
                    className="group"
                  >
                    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                      <div className="aspect-square overflow-hidden">
                        <img
                          src={relatedProduct.image}
                          alt={relatedProduct.name[locale]}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                      </div>
                      <div className="p-6">
                        <h3 className="text-lg font-semibold text-gray-900 mb-2">
                          {relatedProduct.name[locale]}
                        </h3>
                        <div className="text-xl font-bold text-primary-700">
                          ¥{relatedProduct.price.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
