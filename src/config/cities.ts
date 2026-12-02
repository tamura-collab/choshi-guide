/**
 * 都市ごとの設定。
 * 親ポータル「みんなの地域ガイド」配下に都市版をぶら下げる想定で、都市は citySlug で識別する。
 * 新しい都市を追加する場合はここにエントリを足し、環境変数 CITY=<citySlug> でビルドする。
 */
export interface CityConfig {
  /** 都市識別子（URL・ログ・データの切り替えに使用） */
  citySlug: string;
  /** 正式名称（例: 銚子市） */
  name: string;
  /** 短縮名（例: 銚子）。サイト名や見出しに使用 */
  shortName: string;
  /** ローマ字表記（ロゴのサブテキスト等） */
  nameEn: string;
  prefecture: string;
  /** ISO 3166-2 の地域コード（meta geo.region 用） */
  isoRegion: string;
  population: string;
  /** 代表駅（CTAのマイクロコピー等に使用） */
  mainStation: string;
  /** ヒーローのキャッチコピー（改行は \n） */
  catchCopy: string;
  /** ヒーロー下の説明文 */
  lead: string;
  /** SNS共有時の既定画像（public/ からのパス、1200×630） */
  ogImage: string;
  ogImageAlt: string;
}

export const cities = {
  choshi: {
    citySlug: 'choshi',
    name: '銚子市',
    shortName: '銚子',
    nameEn: 'CHOSHI',
    prefecture: '千葉県',
    isoRegion: 'JP-12',
    population: '約5万人',
    mainStation: '銚子駅',
    catchCopy: '暮らすも、訪れるも。\n銚子のことなら、ここで調べて決める。',
    lead: '関東の最東端、三方を海に囲まれたまち・銚子。観光・アクセスから暮らしの情報まで、公式情報をもとに地元目線で整理しています。',
    ogImage: '/og/choshi.jpg',
    ogImageAlt: 'みんなの銚子ガイド｜暮らすも、訪れるも。銚子のことなら、ここで調べて決める。',
  },
} as const satisfies Record<string, CityConfig>;

export type CitySlug = keyof typeof cities;
