/**
 * サイト全体の設定。
 * 対象都市は環境変数 CITY（未設定時は choshi）で src/config/cities.ts から選ぶ。
 * 独自ドメインへの移行は SITE_URL / BASE_PATH で行い、URL はコードにハードコードしない
 * （内部リンクは `lib/url.ts` の `url()` を経由して生成する）。
 */
import { cities, type CityConfig, type CitySlug } from './cities';
import type { IconName } from '@/components/ui/icons';

const envCity = (typeof process !== 'undefined' ? process.env.CITY : undefined) as CitySlug | undefined;
const citySlug: CitySlug = envCity && envCity in cities ? envCity : 'choshi';
const city: CityConfig = cities[citySlug];

/** 親ポータル（マルチ都市展開時のトップ）。url を設定するとパンくずの先頭に表示される */
export const portal = {
  name: 'みんなの地域ガイド',
  url: null as string | null,
};

export const siteConfig = {
  citySlug,
  city,
  portal,
  /** サイト名（ロゴ・title に使用） */
  siteName: `みんなの${city.shortName}ガイド`,
  /** ロゴ下のサブテキスト */
  siteNameEn: `${city.nameEn} LOCAL GUIDE`,
  catchCopy: city.catchCopy,
  description: `${city.prefecture}${city.name}の「暮らし」と「おでかけ」をまとめた地域特化メディア。観光スポットやアクセス、グルメから暮らしの基礎知識まで、公式情報をもとに地元目線で分かりやすく紹介します。`,
  operator: {
    name: `みんなの${city.shortName}ガイド編集部`,
  },
  /**
   * お問い合わせ先。メールアドレスはサイト上に掲載しない。
   *   formEndpoint: フォームの送信先（Formspree / Googleフォーム / 自社API 等）。null の間は送信機能を準備中として表示
   *   sns: 公式SNSアカウント（アカウント開設後に追加）
   */
  contact: {
    formEndpoint: null as string | null,
    sns: [] as { name: string; url: string; handle: string }[],
  },
  /** SNS（Twitter Card の twitter:site に使用。アカウント開設後に '@handle' を設定） */
  social: {
    twitterHandle: null as string | null,
  },
  /**
   * データの更新サイクル（表示用）。最終更新年月はビルド時に自動で入る（src/lib/build-info.ts）。
   * 実際の運用（データ更新 → 再ビルド）の頻度と一致させること。
   */
  updateFrequency: '月1回',
  /**
   * 信頼性・編集方針（トップページのカードと運営者情報の「編集方針」で共通使用）。
   * 実際の運用と一致する内容だけを書くこと。
   */
  trustPoints: [
    {
      icon: 'mapPin',
      title: '公式情報にもとづく編集',
      text: '市や施設の公式サイト、公的データで確認した内容をもとに記事を作成し、確認元を記事の末尾に載せています。',
    },
    {
      icon: 'shield',
      title: '地元目線での整理',
      text: 'アクセスの方法や季節ごとの楽しみ方など、実際に訪れる・暮らす人に役立つ視点で情報を整理しています。',
    },
    {
      icon: 'info',
      title: '広告は掲載していません',
      text: '現在、当サイトにアフィリエイト広告や有料の掲載枠はありません。掲載内容は編集部の判断だけで決めています。',
    },
  ] as const satisfies readonly { icon: IconName; title: string; text: string }[],
  /** 料金表記の近くに自動表示する注記 */
  priceNotice: '※掲載している料金は目安です。最新の料金やキャンペーン情報は各公式サイトでご確認ください。',
  /** 店舗カードの料金欄に添える短い注記 */
  priceNoticeShort: '※最新の料金やキャンペーン情報は公式サイトでご確認ください',
  /**
   * 景表法（ステマ規制）対応の関係性表記。全ページのヘッダー上部に表示する。
   * 広告を掲載していない間は null（表示しない）。広告を始めたら次の文言を設定する:
   * '※当サイトはアフィリエイトプログラムを利用しており、記事内に広告・PRを含みます。'
   */
  prDisclosure: null as string | null,
  /**
   * 掲載中の店舗・スポットデータが開発用サンプルの間は true にする。
   * カテゴリ・詳細ページに「サンプルデータ」である旨の注意書きを表示する。
   */
  sampleData: false,
  locale: 'ja_JP',
  lang: 'ja',
} as const;

export type SiteConfig = typeof siteConfig;
