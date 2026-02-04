import { Locale } from '@/lib/i18n/config';

export default function DisclaimerPage({ params }: { params: { lang: string } }) {
  const locale = params.lang as Locale;

  const content = {
    ja: {
      title: '免責事項',
      sections: [
        {
          heading: '当サイトについて',
          text: '当サイトは、お客様への情報提供を目的として運営されています。掲載されている情報は、可能な限り正確を期しておりますが、その完全性、正確性、有用性等について保証するものではありません。',
        },
        {
          heading: '商品情報',
          text: '商品の価格、仕様、在庫状況等は予告なく変更される場合がございます。最新の情報は直接店舗までお問い合わせください。',
        },
        {
          heading: '外部リンク',
          text: '当サイトから他のウェブサイトへのリンクが含まれている場合がありますが、リンク先のウェブサイトの内容について一切の責任を負いません。',
        },
        {
          heading: '著作権',
          text: '当サイトに掲載されているコンテンツ（文章、画像、デザイン等）の著作権は、当社または正当な権利を有する第三者に帰属します。無断での転載、複製、改変等はご遠慮ください。',
        },
      ],
    },
    en: {
      title: 'Disclaimer',
      sections: [
        {
          heading: 'About This Site',
          text: 'This site is operated for the purpose of providing information to customers. While we strive for accuracy in the information provided, we do not guarantee its completeness, accuracy, or usefulness.',
        },
        {
          heading: 'Product Information',
          text: 'Product prices, specifications, and availability are subject to change without notice. Please contact the store directly for the latest information.',
        },
        {
          heading: 'External Links',
          text: 'This site may contain links to other websites. We assume no responsibility for the content of linked websites.',
        },
        {
          heading: 'Copyright',
          text: 'The copyright of content (text, images, design, etc.) on this site belongs to our company or third parties with legitimate rights. Unauthorized reproduction, copying, or modification is prohibited.',
        },
      ],
    },
    ko: {
      title: '면책 조항',
      sections: [
        {
          heading: '본 사이트에 대하여',
          text: '본 사이트는 고객님께 정보를 제공할 목적으로 운영되고 있습니다. 게재된 정보는 가능한 한 정확성을 기하고 있으나, 완전성, 정확성, 유용성 등에 대해 보증하지 않습니다.',
        },
        {
          heading: '제품 정보',
          text: '제품의 가격, 사양, 재고 상황 등은 예고 없이 변경될 수 있습니다. 최신 정보는 직접 매장으로 문의해 주시기 바랍니다.',
        },
        {
          heading: '외부 링크',
          text: '본 사이트에서 다른 웹사이트로의 링크가 포함되어 있을 수 있으나, 링크된 웹사이트의 내용에 대해서는 일체 책임을 지지 않습니다.',
        },
        {
          heading: '저작권',
          text: '본 사이트에 게재된 콘텐츠(문장, 이미지, 디자인 등)의 저작권은 당사 또는 정당한 권리를 가진 제3자에게 귀속됩니다. 무단 전재, 복제, 변경 등은 삼가 주시기 바랍니다.',
        },
      ],
    },
  };

  const { title, sections } = content[locale];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-12">{title}</h1>

        <div className="bg-white rounded-lg shadow-md p-8 md:p-12 space-y-8">
          {sections.map((section, index) => (
            <div key={index}>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">{section.heading}</h2>
              <p className="text-gray-700 leading-relaxed">{section.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
