export interface Product {
  id: string;
  name: {
    ja: string;
    en: string;
    ko: string;
  };
  description: {
    ja: string;
    en: string;
    ko: string;
  };
  category: {
    ja: string;
    en: string;
    ko: string;
  };
  price: number;
  image: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: {
      ja: '極上本醸造醤油',
      en: 'Premium Honjozo Soy Sauce',
      ko: '프리미엄 혼조조 간장',
    },
    description: {
      ja: '厳選された大豆と小麦を使用し、伝統的な木桶で2年間じっくり熟成させた最高級の醤油です。深い旨味と芳醇な香りが特徴です。',
      en: 'Our finest soy sauce made from carefully selected soybeans and wheat, aged for 2 years in traditional wooden barrels. Features deep umami and rich aroma.',
      ko: '엄선된 대두와 밀을 사용하여 전통 나무통에서 2년간 숙성시킨 최고급 간장입니다. 깊은 감칠맛과 풍부한 향이 특징입니다.',
    },
    category: {
      ja: '本醸造',
      en: 'Honjozo',
      ko: '혼조조',
    },
    price: 1200,
    image: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=800&q=80',
  },
  {
    id: '2',
    name: {
      ja: '有機醤油',
      en: 'Organic Soy Sauce',
      ko: '유기농 간장',
    },
    description: {
      ja: '有機栽培された大豆と小麦のみを使用した、体に優しい醤油です。化学調味料不使用で、自然の旨味をお楽しみいただけます。',
      en: 'Made exclusively from organically grown soybeans and wheat, this healthy soy sauce contains no chemical seasonings and offers natural umami flavor.',
      ko: '유기농 재배된 대두와 밀만을 사용한 건강한 간장입니다. 화학 조미료 무첨가로 자연의 감칠맛을 즐기실 수 있습니다.',
    },
    category: {
      ja: '有機',
      en: 'Organic',
      ko: '유기농',
    },
    price: 980,
    image: 'https://images.unsplash.com/photo-1559181567-c3190ca9959b?w=800&q=80',
  },
  {
    id: '3',
    name: {
      ja: '減塩醤油',
      en: 'Low-Sodium Soy Sauce',
      ko: '저염 간장',
    },
    description: {
      ja: '通常の醤油と比べて塩分を30%カットしながら、味わいはそのまま。健康に気を使う方におすすめです。',
      en: 'Reduced sodium by 30% compared to regular soy sauce while maintaining full flavor. Recommended for health-conscious individuals.',
      ko: '일반 간장에 비해 염분을 30% 줄이면서도 맛은 그대로입니다. 건강을 생각하시는 분들께 추천합니다.',
    },
    category: {
      ja: '減塩',
      en: 'Low-Sodium',
      ko: '저염',
    },
    price: 850,
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=800&q=80',
  },
  {
    id: '4',
    name: {
      ja: '白醤油',
      en: 'White Soy Sauce',
      ko: '흰 간장',
    },
    description: {
      ja: '小麦を主原料とした淡い色の醤油。素材の色を活かしたい料理に最適で、上品な甘みと香りが特徴です。',
      en: 'Light-colored soy sauce made primarily from wheat. Perfect for dishes where you want to preserve ingredient colors, with elegant sweetness and aroma.',
      ko: '밀을 주원료로 한 연한 색의 간장. 재료의 색을 살리고 싶은 요리에 최적이며 우아한 단맛과 향이 특징입니다.',
    },
    category: {
      ja: '白醤油',
      en: 'White',
      ko: '백간장',
    },
    price: 920,
    image: 'https://images.unsplash.com/photo-1590301157890-4810ed352733?w=800&q=80',
  },
  {
    id: '5',
    name: {
      ja: '溜醤油',
      en: 'Tamari Soy Sauce',
      ko: '다마리 간장',
    },
    description: {
      ja: '大豆をほぼ100%使用した濃厚な醤油。刺身や寿司に最適で、濃い色と深いコクが特徴です。',
      en: 'Rich soy sauce made from almost 100% soybeans. Perfect for sashimi and sushi, with deep color and rich body.',
      ko: '대두를 거의 100% 사용한 진한 간장. 회나 초밥에 최적이며 진한 색과 깊은 맛이 특징입니다.',
    },
    category: {
      ja: '溜',
      en: 'Tamari',
      ko: '다마리',
    },
    price: 1050,
    image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80',
  },
  {
    id: '6',
    name: {
      ja: '再仕込醤油',
      en: 'Double-Brewed Soy Sauce',
      ko: '재담금 간장',
    },
    description: {
      ja: '醤油で醤油を仕込む贅沢な製法。濃厚な味わいと香りで、料理の仕上げや漬け込みに最適です。',
      en: 'Luxurious method of brewing soy sauce with soy sauce. Rich flavor and aroma, perfect for finishing dishes or marinating.',
      ko: '간장으로 간장을 담그는 사치스러운 제법. 진한 맛과 향으로 요리 마무리나 절임에 최적입니다.',
    },
    category: {
      ja: '再仕込',
      en: 'Double-Brewed',
      ko: '재담금',
    },
    price: 1380,
    image: 'https://images.unsplash.com/photo-1617093727343-374698b1b08d?w=800&q=80',
  },
];
