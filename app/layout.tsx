import './globals.css';
import type { Metadata } from 'next';
import { Noto_Serif_JP } from 'next/font/google';

const notoSerifJP = Noto_Serif_JP({ 
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-noto-serif-jp',
});

export const metadata: Metadata = {
  title: '醤油屋 - 伝統の味を次の世代へ',
  description: '創業から続く、こだわりの醤油づくり。伝統製法で丁寧に仕込んだ醤油をお届けします。',
  openGraph: {
    title: '醤油屋 - 伝統の味を次の世代へ',
    description: '創業から続く、こだわりの醤油づくり',
    images: [
      {
        url: 'https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=1200&q=80',
        width: 1200,
        height: 630,
        alt: '醤油屋',
      },
    ],
    locale: 'ja_JP',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: '醤油屋 - 伝統の味を次の世代へ',
    description: '創業から続く、こだわりの醤油づくり',
    images: ['https://images.unsplash.com/photo-1626200419199-391ae4be7a41?w=1200&q=80'],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja" className={notoSerifJP.variable}>
      <body className="font-serif">{children}</body>
    </html>
  );
}
