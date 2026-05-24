import type { ScenarioTree } from "@/types/chat";

// ============================================================
// 機能フラグ — true/false で機能を有効/無効に切り替え
// ============================================================
export const FEATURES = {
  blog:      false, // ブログセクション・/blog ページ（microCMS設定後に true へ）
  chatbot:   true,  // チャットボットウィジェット（右下）
  line:      false, // フッターの LINE ボタン（URL設定後に true へ）
  instagram: false, // フッターの Instagram ボタン（URL設定後に true へ）
} as const;

// ============================================================
// デザイン設定 — globals.css の色相と合わせて変更
// ============================================================
export const DESIGN_META = {
  // 色相の目安: 0=赤 60=黄 120=黄緑 155=緑 200=青 255=紺(ネイビー) 300=紫
  colorHue:    255,             // globals.css の 255 と合わせること
  primaryFont: "Noto Serif JP", // 見出し・ディスプレイ書体
  bodyFont:    "Noto Sans JP",  // 本文書体
} as const;

// ============================================================
// 会社情報 — ここを書き換えるだけでサイト全体に反映
// ============================================================
export const COMPANY = {
  name:       "会社名株式会社",                  // TODO: 会社名
  nameEn:     "Company Name Co., Ltd.",          // TODO: 会社名（英語）
  tagline:    "キャッチコピーをここに。",          // TODO: メインキャッチコピー
  subTagline: "サブキャッチコピーを\nここに入力してください。", // TODO: サブキャッチ
  director: {
    name:     "代表者 氏名",     // TODO: 代表者名
    title:    "代表取締役",     // TODO: 役職名
    initials: "XX",             // TODO: イニシャル（アバターに表示）
    bio:      "代表者のプロフィール文章をここに入力してください。経歴や専門分野、理念などを記載します。", // TODO
  },
  address:     "〒000-0000 都道府県市区町村番地", // TODO: 住所
  email:       "info@example.com",               // TODO: メールアドレス
  tel:         "00-0000-0000",                   // TODO: 電話番号
  established: "20XX年",                          // TODO: 設立年
} as const;

export const NAV_ITEMS = [
  { label: "当社について", href: "#about" },
  { label: "事業内容",     href: "#services" },
  { label: "代表紹介",     href: "#team" },
  { label: "よくある質問", href: "#faq" },
  { label: "お問い合わせ", href: "#contact" },
  { label: "ブログ",       href: "/blog" }, // FEATURES.blog=false の場合は自動的に非表示
] as const;

export const SOCIAL_LINKS = {
  line:      "#", // TODO: "https://line.me/ti/p/XXXXX" を設定後 FEATURES.line=true へ
  instagram: "#", // TODO: "https://www.instagram.com/XXXXX" を設定後 FEATURES.instagram=true へ
} as const;

// ============================================================
// 当社について — 統計情報
// ============================================================
export const ABOUT_STATS = [
  { label: "実績1のラベル", value: "XX件", note: "補足テキスト" }, // TODO
  { label: "実績2のラベル", value: "XX年", note: "補足テキスト" }, // TODO
  { label: "実績3のラベル", value: "随時", note: "補足テキスト" }, // TODO
] as const;

// ============================================================
// 代表紹介 — スキルタグ
// ============================================================
export const DIRECTOR_SKILLS = [
  "スキル1", "スキル2", "スキル3", "スキル4", // TODO: スキル・専門分野タグ
] as const;

// ============================================================
// 事業内容 — サービスカード（最大6件推奨）
// icon: Building2 / KeyRound / BarChart3 / Map / Hammer / Star / Briefcase 等
// ============================================================
export const SERVICES = [
  {
    id: "service1",
    icon: "Building2",
    title: "サービス1のタイトル",                        // TODO
    description: "サービス1の説明文をここに入力してください。", // TODO
  },
  {
    id: "service2",
    icon: "BarChart3",
    title: "サービス2のタイトル",                        // TODO
    description: "サービス2の説明文をここに入力してください。", // TODO
  },
  {
    id: "service3",
    icon: "KeyRound",
    title: "サービス3のタイトル",                        // TODO
    description: "サービス3の説明文をここに入力してください。", // TODO
  },
] as const;

// ============================================================
// FAQ — よくある質問（件数は自由に増減可）
// ============================================================
export const FAQ_ITEMS = [
  {
    question: "よくある質問1をここに入力してください。", // TODO
    answer:   "質問1への回答をここに入力してください。", // TODO
  },
  {
    question: "よくある質問2をここに入力してください。", // TODO
    answer:   "質問2への回答をここに入力してください。", // TODO
  },
  {
    question: "よくある質問3をここに入力してください。", // TODO
    answer:   "質問3への回答をここに入力してください。", // TODO
  },
] as const;

// ============================================================
// チャットボット — シナリオツリー（FEATURES.chatbot=true の場合に使用）
// ============================================================
export const SCENARIO_TREE: ScenarioTree = {
  start: {
    message: "こんにちは！どのようなご相談でしょうか？", // TODO: 会社名に合わせて変更
    choices: [
      { label: "相談カテゴリ1", next: "category1_end" }, // TODO
      { label: "相談カテゴリ2", next: "category2_end" }, // TODO
      { label: "その他のご相談", next: "other_end" },
    ],
  },
  category1_end: {
    message:
      "ご相談内容を承りました。\nお問い合わせフォームより詳細をお聞かせください。担当者から1営業日以内にご連絡いたします。", // TODO
    isEnd: true,
    isCtaToContact: true,
  },
  category2_end: {
    message:
      "ご相談内容を承りました。\nお問い合わせフォームより詳細をお聞かせください。担当者から1営業日以内にご連絡いたします。", // TODO
    isEnd: true,
    isCtaToContact: true,
  },
  other_end: {
    message:
      "その他のご相談もお気軽にどうぞ。\nお問い合わせフォームよりご詳細をお聞かせください。担当者から1営業日以内にご連絡いたします。",
    isEnd: true,
    isCtaToContact: true,
  },
};
