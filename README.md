# Shoyu Website

和モダンの醤油屋サイト（Next.js 14 App Router）

## 特徴

- **Next.js 14 (App Router)** - 最新のApp Routerを使用した静的サイト生成
- **多言語対応** - 日本語、英語、韓国語の3言語をサポート
- **レスポンシブデザイン** - モバイルからデスクトップまで最適化
- **和モダンデザイン** - 落ち着いた配色とタイポグラフィ
- **アニメーション** - Heroセクションの背景に滑らかなズームアニメーション

## ページ構成

- `/[lang]/` - トップページ
- `/[lang]/products` - 商品一覧
- `/[lang]/products/[id]` - 商品詳細
- `/[lang]/stores` - 店舗一覧
- `/[lang]/history` - 歴史ページ
- `/[lang]/contact` - お問い合わせページ
- `/[lang]/disclaimer` - 免責事項

## 技術スタック

- Next.js 14
- React 18
- TypeScript
- Tailwind CSS
- Static Export (output: 'export')

## セットアップ

```bash
# 依存関係のインストール
npm install

# 開発サーバーの起動
npm run dev

# 本番ビルド
npm run build
```

## プロジェクト構造

```
shoyu-website/
├── app/
│   ├── [lang]/
│   │   ├── products/
│   │   │   ├── [id]/
│   │   │   │   └── page.tsx
│   │   │   └── page.tsx
│   │   ├── stores/
│   │   │   └── page.tsx
│   │   ├── history/
│   │   │   └── page.tsx
│   │   ├── contact/
│   │   │   └── page.tsx
│   │   ├── disclaimer/
│   │   │   └── page.tsx
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   ├── Header.tsx
│   └── Footer.tsx
├── lib/
│   ├── data/
│   │   ├── products.ts
│   │   └── stores.ts
│   └── i18n/
│       ├── config.ts
│       └── translations.ts
├── next.config.js
├── tailwind.config.ts
├── tsconfig.json
└── package.json
```

## カスタマイズ

### 言語の追加

1. `lib/i18n/config.ts` にロケールを追加
2. `lib/i18n/translations.ts` に翻訳を追加

### 商品の追加

`lib/data/products.ts` で商品データを編集

### 店舗の追加

`lib/data/stores.ts` で店舗データを編集

### 配色の変更

`tailwind.config.ts` のカラーパレットを編集

## デプロイ

```bash
npm run build
```

`out` ディレクトリに静的ファイルが生成されます。

## ライセンス

MIT
