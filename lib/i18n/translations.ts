import { Locale } from './config';

type TranslationKeys = {
  common: {
    home: string;
    products: string;
    stores: string;
    history: string;
    contact: string;
    learnMore: string;
    viewDetails: string;
    company: string;
    address: string;
    phone: string;
    email: string;
    followUs: string;
    allRightsReserved: string;
    disclaimer: string;
  };
  home: {
    hero: {
      title: string;
      subtitle: string;
      cta: string;
    };
    featured: {
      title: string;
      subtitle: string;
    };
  };
  products: {
    title: string;
    subtitle: string;
    category: string;
  };
  stores: {
    title: string;
    subtitle: string;
    mainStore: string;
    branch: string;
    hours: string;
    closed: string;
  };
  history: {
    title: string;
    subtitle: string;
    founding: {
      title: string;
      content: string;
    };
    craftsmanship: {
      title: string;
      content: string;
    };
    tradition: {
      title: string;
      content: string;
    };
  };
  contact: {
    title: string;
    subtitle: string;
    form: {
      name: string;
      namePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      category: string;
      categoryProduct: string;
      categoryStore: string;
      categoryOther: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      required: string;
      optional: string;
    };
  };
};

export const translations: Record<Locale, TranslationKeys> = {
  ja: {
    common: {
      home: 'ホーム',
      products: '商品一覧',
      stores: '店舗案内',
      history: '歴史',
      contact: 'お問い合わせ',
      learnMore: '詳しく見る',
      viewDetails: '詳細を見る',
      company: '会社名',
      address: '住所',
      phone: '電話',
      email: 'メール',
      followUs: 'フォローする',
      allRightsReserved: 'All rights reserved.',
      disclaimer: '免責事項',
    },
    home: {
      hero: {
        title: '伝統の味を、次の世代へ',
        subtitle: '創業から続く、こだわりの醤油づくり',
        cta: '商品を見る',
      },
      featured: {
        title: '厳選商品',
        subtitle: '伝統製法で丁寧に仕込んだ醤油をお届けします',
      },
    },
    products: {
      title: '商品一覧',
      subtitle: '伝統の味わいを現代に',
      category: 'カテゴリー',
    },
    stores: {
      title: '店舗案内',
      subtitle: '直営店でのご購入も承っております',
      mainStore: '本店',
      branch: '支店',
      hours: '営業時間',
      closed: '定休日',
    },
    history: {
      title: '私たちの歴史',
      subtitle: '伝統と革新が交わる醤油づくりの物語',
      founding: {
        title: '創業の想い',
        content: '当店は、地域に根ざした醤油づくりを志し、長い歴史の中で培われた伝統製法を大切に守り続けてまいりました。創業以来、原材料の選定から熟成まで、一つひとつの工程に真摯に向き合い、お客様に安心してお使いいただける醤油をお届けすることを使命としております。時代が移り変わる中でも、変わらぬ味わいと品質を追求し続けています。',
      },
      craftsmanship: {
        title: '醤油づくりのこだわり',
        content: '厳選された大豆と小麦、そして清らかな水を使用し、昔ながらの木桶で長期熟成させることで、深い旨味と芳醇な香りを引き出しています。職人たちは日々、温度や湿度を細やかに管理しながら、自然の力を最大限に活かした醤油づくりを実践しております。機械化が進む現代においても、手間を惜しまず丁寧に仕込むことで、唯一無二の味わいが生まれます。',
      },
      tradition: {
        title: '受け継がれる伝統',
        content: '私たちの醤油づくりは、先人たちの知恵と技術を次の世代へと繋ぐ営みでもあります。伝統を守りながらも、時代のニーズに応えるため、新しい商品開発にも取り組んでおります。地域の食文化を支える存在として、これからも皆様に愛される醤油をお届けし続けることをお約束いたします。変わらぬ想いを胸に、未来へと歩みを進めてまいります。',
      },
    },
    contact: {
      title: 'お問い合わせ',
      subtitle: 'ご質問・ご相談はお気軽にどうぞ',
      form: {
        name: 'お名前',
        namePlaceholder: '山田 太郎',
        email: 'メールアドレス',
        emailPlaceholder: 'example@email.com',
        phone: '電話番号',
        phonePlaceholder: '090-1234-5678',
        category: 'お問い合わせ種別',
        categoryProduct: '商品について',
        categoryStore: '店舗について',
        categoryOther: 'その他',
        message: 'お問い合わせ内容',
        messagePlaceholder: 'お問い合わせ内容をご記入ください',
        submit: '送信する',
        required: '必須',
        optional: '任意',
      },
    },
  },
  en: {
    common: {
      home: 'Home',
      products: 'Products',
      stores: 'Stores',
      history: 'History',
      contact: 'Contact',
      learnMore: 'Learn More',
      viewDetails: 'View Details',
      company: 'Company',
      address: 'Address',
      phone: 'Phone',
      email: 'Email',
      followUs: 'Follow Us',
      allRightsReserved: 'All rights reserved.',
      disclaimer: 'Disclaimer',
    },
    home: {
      hero: {
        title: 'Traditional Flavor for the Next Generation',
        subtitle: 'Crafting soy sauce with dedication since our founding',
        cta: 'View Products',
      },
      featured: {
        title: 'Featured Products',
        subtitle: 'Delivering soy sauce carefully brewed with traditional methods',
      },
    },
    products: {
      title: 'Our Products',
      subtitle: 'Traditional taste in modern times',
      category: 'Category',
    },
    stores: {
      title: 'Our Stores',
      subtitle: 'Visit our stores for direct purchase',
      mainStore: 'Main Store',
      branch: 'Branch',
      hours: 'Business Hours',
      closed: 'Closed',
    },
    history: {
      title: 'Our History',
      subtitle: 'A story of soy sauce making where tradition meets innovation',
      founding: {
        title: 'Our Founding Vision',
        content: 'Our shop has been committed to community-rooted soy sauce making, carefully preserving traditional brewing methods cultivated throughout our long history. Since our founding, we have earnestly engaged with every process from selecting raw materials to aging, making it our mission to deliver soy sauce that customers can use with confidence. Even as times change, we continue to pursue unchanging taste and quality.',
      },
      craftsmanship: {
        title: 'Our Craftsmanship',
        content: 'Using carefully selected soybeans and wheat, along with pure water, we age our soy sauce in traditional wooden barrels to bring out deep umami and rich aroma. Our craftsmen practice soy sauce making that maximizes the power of nature, carefully managing temperature and humidity daily. Even in this age of mechanization, by sparing no effort in careful brewing, we create an unparalleled flavor.',
      },
      tradition: {
        title: 'Inherited Tradition',
        content: 'Our soy sauce making is also an endeavor to pass on the wisdom and techniques of our predecessors to the next generation. While preserving tradition, we are also working on developing new products to meet the needs of the times. As a supporter of local food culture, we promise to continue delivering soy sauce that everyone loves. With unchanging commitment in our hearts, we move forward into the future.',
      },
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Feel free to ask any questions or inquiries',
      form: {
        name: 'Name',
        namePlaceholder: 'John Doe',
        email: 'Email',
        emailPlaceholder: 'example@email.com',
        phone: 'Phone',
        phonePlaceholder: '+1-234-567-8900',
        category: 'Inquiry Type',
        categoryProduct: 'About Products',
        categoryStore: 'About Stores',
        categoryOther: 'Other',
        message: 'Message',
        messagePlaceholder: 'Please enter your inquiry',
        submit: 'Submit',
        required: 'Required',
        optional: 'Optional',
      },
    },
  },
  ko: {
    common: {
      home: '홈',
      products: '제품',
      stores: '매장',
      history: '역사',
      contact: '문의',
      learnMore: '자세히 보기',
      viewDetails: '상세 보기',
      company: '회사명',
      address: '주소',
      phone: '전화',
      email: '이메일',
      followUs: '팔로우',
      allRightsReserved: 'All rights reserved.',
      disclaimer: '면책 조항',
    },
    home: {
      hero: {
        title: '전통의 맛을 다음 세대로',
        subtitle: '창업부터 이어온 정성스러운 간장 만들기',
        cta: '제품 보기',
      },
      featured: {
        title: '엄선된 제품',
        subtitle: '전통 제법으로 정성껏 담근 간장을 전해드립니다',
      },
    },
    products: {
      title: '제품 목록',
      subtitle: '전통의 맛을 현대에',
      category: '카테고리',
    },
    stores: {
      title: '매장 안내',
      subtitle: '직영점에서도 구매하실 수 있습니다',
      mainStore: '본점',
      branch: '지점',
      hours: '영업시간',
      closed: '정기휴무',
    },
    history: {
      title: '우리의 역사',
      subtitle: '전통과 혁신이 만나는 간장 만들기 이야기',
      founding: {
        title: '창업의 마음',
        content: '저희는 지역에 뿌리내린 간장 만들기를 지향하며, 오랜 역사 속에서 쌓아온 전통 제법을 소중히 지켜왔습니다. 창업 이래, 원재료 선정부터 숙성까지 모든 공정에 진심으로 임하며, 고객님께 안심하고 사용하실 수 있는 간장을 제공하는 것을 사명으로 삼고 있습니다. 시대가 변해도 변하지 않는 맛과 품질을 추구하고 있습니다.',
      },
      craftsmanship: {
        title: '간장 만들기의 정성',
        content: '엄선된 대두와 밀, 그리고 맑은 물을 사용하여 옛날 방식의 나무통에서 장기 숙성시켜 깊은 감칠맛과 풍부한 향을 끌어냅니다. 장인들은 매일 온도와 습도를 세심하게 관리하며 자연의 힘을 최대한 살린 간장 만들기를 실천하고 있습니다. 기계화가 진행되는 현대에도 정성을 아끼지 않고 정성껏 담금으로써 유일무이한 맛이 탄생합니다.',
      },
      tradition: {
        title: '이어지는 전통',
        content: '우리의 간장 만들기는 선조들의 지혜와 기술을 다음 세대로 이어가는 일이기도 합니다. 전통을 지키면서도 시대의 요구에 부응하기 위해 새로운 제품 개발에도 힘쓰고 있습니다. 지역 식문화를 지탱하는 존재로서 앞으로도 여러분께 사랑받는 간장을 제공할 것을 약속드립니다. 변함없는 마음으로 미래를 향해 나아가겠습니다.',
      },
    },
    contact: {
      title: '문의하기',
      subtitle: '질문이나 상담은 편하게 연락주세요',
      form: {
        name: '이름',
        namePlaceholder: '홍길동',
        email: '이메일',
        emailPlaceholder: 'example@email.com',
        phone: '전화번호',
        phonePlaceholder: '010-1234-5678',
        category: '문의 유형',
        categoryProduct: '제품 관련',
        categoryStore: '매장 관련',
        categoryOther: '기타',
        message: '문의 내용',
        messagePlaceholder: '문의 내용을 입력해주세요',
        submit: '보내기',
        required: '필수',
        optional: '선택',
      },
    },
  },
};

export function getTranslation(locale: Locale): TranslationKeys {
  return translations[locale];
}
