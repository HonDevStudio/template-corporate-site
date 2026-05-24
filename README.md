# template-corporate-site

Next.js + Tailwind CSS + TypeScript で構築した企業コーポレートサイトのテンプレートです。  
クライアント案件ごとにこのリポジトリをコピーして、`lib/constants.ts` と `app/globals.css` を編集するだけで新しいサイトを作成できます。

## 技術スタック

- **Next.js 16** (App Router)
- **TypeScript** (strict)
- **Tailwind CSS v4**
- **Motion v12** (アニメーション)
- **microCMS** (ブログ機能 / オプション)
- **Zod** (フォームバリデーション)
- **Sonner** (Toast通知)

## セットアップ

```bash
# 依存パッケージのインストール
npm install

# 開発サーバー起動
npm run dev
```

ブラウザで `http://localhost:3000` を開いてください。

## カスタマイズ手順

### STEP 1: 会社情報の入力（必須）

[lib/constants.ts](lib/constants.ts) を開き、`TODO:` コメントの箇所をすべて書き換えます。

```ts
export const COMPANY = {
  name:       "〇〇株式会社",        // 会社名
  nameEn:     "Company Name Co.",    // 英語表記
  tagline:    "キャッチコピー",        // メインキャッチ
  // ...
};
```

### STEP 2: カラーテーマの変更（必須）

[app/globals.css](app/globals.css) の色相（hue値）を1箇所変更します。

```css
/* 色相の目安: 0=赤 60=黄 120=黄緑 155=緑 200=青 255=紺(ネイビー) 300=紫 */
--color-zinc-950: oklch(0.18 0.14 255);  /* 255 を変えると全体のカラーが変わる */
```

`255` を変えると全11段階のzincカラーが一括で切り替わります。  
`lib/constants.ts` の `DESIGN_META.colorHue` も同じ値に更新してください（設計書用メタデータ）。

### STEP 3: サービス・FAQ・シナリオの編集（必須）

[lib/constants.ts](lib/constants.ts) 内の以下を編集します。

| 定数 | 内容 |
|------|------|
| `SERVICES` | 事業内容カード（最大6件推奨） |
| `FAQ_ITEMS` | よくある質問（件数自由） |
| `ABOUT_STATS` | 会社実績の統計3項目 |
| `DIRECTOR_SKILLS` | 代表者スキルタグ |
| `SCENARIO_TREE` | チャットボットのシナリオ分岐 |

### STEP 4: 機能フラグの設定（任意）

`FEATURES` オブジェクトで機能を有効/無効にします。

```ts
export const FEATURES = {
  blog:      false, // ブログ機能（microCMS設定後 true へ）
  chatbot:   true,  // チャットボットウィジェット
  line:      false, // フッターLINEボタン（URL設定後 true へ）
  instagram: false, // フッターInstagramボタン（URL設定後 true へ）
} as const;
```

### STEP 5: Hero画像の差し替え（任意）

[components/sections/HeroSection.tsx](components/sections/HeroSection.tsx) の `SLIDES` 配列を編集します。

```ts
const SLIDES = [
  { url: "https://images.unsplash.com/photo-XXXXXXXXXX?w=1920&q=80", label: "物件ラベル" },
  // ...
];
```

Unsplashの無料ライセンス画像を使用してください。プレミアム(Unsplash+)画像は商用利用に制限があります。

### STEP 6: ブログ機能の有効化（任意）

1. [microCMS](https://microcms.io/) でサービスとAPIを作成
   - API名: `blog`
   - フィールド: `title`(テキスト)、`content`(リッチテキスト)、`thumbnail`(画像)、`excerpt`(テキスト)

2. `.env.local` を作成して環境変数を設定
   ```
   MICROCMS_SERVICE_DOMAIN=your-service-domain
   MICROCMS_API_KEY=your-api-key
   ```

3. `FEATURES.blog = true` に変更

### STEP 7: SNSリンクの設定（任意）

```ts
export const SOCIAL_LINKS = {
  line:      "https://line.me/ti/p/XXXXX",          // LINE URL
  instagram: "https://www.instagram.com/XXXXX",     // Instagram URL
} as const;
```

URL設定後、`FEATURES.line` / `FEATURES.instagram` を `true` にします。

## ディレクトリ構成

```
├── app/
│   ├── layout.tsx          # Root layout, フォント設定
│   ├── page.tsx            # トップページ（セクション配列）
│   ├── globals.css         # カラートークン ← カラー変更はここ
│   ├── blog/               # ブログ一覧・詳細ページ
│   └── api/contact/        # お問い合わせAPI
├── components/
│   ├── layout/             # Header, Footer
│   ├── sections/           # 各セクション（Hero, About, Services...）
│   ├── chatbot/            # チャットボットウィジェット
│   └── ui/                 # 共通UI部品
├── hooks/                  # カスタムフック
├── lib/
│   ├── constants.ts        # ← 会社情報・コンテンツはここを編集
│   ├── microcms.ts         # microCMS SDK
│   └── utils.ts            # ユーティリティ
└── types/                  # TypeScript型定義
```

## デプロイ

### Vercel（推奨）

1. GitHubにリポジトリを作成してプッシュ
2. [vercel.com](https://vercel.com) でGitHubリポジトリをImport
3. Framework Preset: `Next.js` を確認
4. Environment Variables に `MICROCMS_*` を設定（ブログ利用時のみ）
5. Deploy

### 環境変数一覧

| 変数名 | 必須 | 説明 |
|--------|------|------|
| `MICROCMS_SERVICE_DOMAIN` | ブログ利用時 | microCMSのサービスドメイン |
| `MICROCMS_API_KEY` | ブログ利用時 | microCMSのAPIキー |

## ライセンス

このテンプレートはHonDevStudio社内用です。クライアント案件での利用・改変は自由です。
