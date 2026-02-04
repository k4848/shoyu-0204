export interface Store {
  id: string;
  name: {
    ja: string;
    en: string;
    ko: string;
  };
  type: {
    ja: string;
    en: string;
    ko: string;
  };
  address: {
    ja: string;
    en: string;
    ko: string;
  };
  hours: {
    ja: string;
    en: string;
    ko: string;
  };
  closed: {
    ja: string;
    en: string;
    ko: string;
  };
  phone: string;
  image: string;
}

export const stores: Store[] = [
  {
    id: '1',
    name: {
      ja: '醤油屋 本店',
      en: 'Shoyu-ya Main Store',
      ko: '간장집 본점',
    },
    type: {
      ja: '本店',
      en: 'Main Store',
      ko: '본점',
    },
    address: {
      ja: '〒100-0001 東京都千代田区千代田1-1-1',
      en: '1-1-1 Chiyoda, Chiyoda-ku, Tokyo 100-0001',
      ko: '〒100-0001 도쿄도 치요다구 치요다 1-1-1',
    },
    hours: {
      ja: '9:00 - 18:00',
      en: '9:00 AM - 6:00 PM',
      ko: '9:00 - 18:00',
    },
    closed: {
      ja: '水曜日',
      en: 'Wednesday',
      ko: '수요일',
    },
    phone: '03-1234-5678',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
  },
  {
    id: '2',
    name: {
      ja: '醤油屋 銀座店',
      en: 'Shoyu-ya Ginza Store',
      ko: '간장집 긴자점',
    },
    type: {
      ja: '支店',
      en: 'Branch',
      ko: '지점',
    },
    address: {
      ja: '〒104-0061 東京都中央区銀座4-2-15',
      en: '4-2-15 Ginza, Chuo-ku, Tokyo 104-0061',
      ko: '〒104-0061 도쿄도 주오구 긴자 4-2-15',
    },
    hours: {
      ja: '10:00 - 19:00',
      en: '10:00 AM - 7:00 PM',
      ko: '10:00 - 19:00',
    },
    closed: {
      ja: '年中無休',
      en: 'Open daily',
      ko: '연중무휴',
    },
    phone: '03-2345-6789',
    image: 'https://images.unsplash.com/photo-1567958451986-2de427a4a0be?w=800&q=80',
  },
];
