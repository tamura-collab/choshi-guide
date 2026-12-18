import type { IconName } from '@/components/ui/icons';

export type SectionKey = 'living' | 'travel';

export interface Category {
  slug: string;
  section: SectionKey;
  title: string;
  /** カード上の短い説明 */
  summary: string;
  icon: IconName;
  /** カード上のラベル（任意） */
  badge?: string;
  /** 比較軸（比較テーブル・ソート・フィルター・データ検証に使用） */
  axes: CompareAxis[];
  /** アフィリエイト導線のCTA（ボタン文言とマイクロコピー） */
  cta: CategoryCta;
  /**
   * 料金注記の上書き（例: 車買取の「実際の査定額は…」）。未指定なら site.config.ts の priceNotice。
   * 指定するとこのカテゴリの比較表・カード・詳細ページに常に表示する
   */
  notice?: string;
  /** 検索結果用の上書き（未指定なら「{市名}の{title}を比較」と summary） */
  seo?: { title?: string; description?: string };
  /** ページ冒頭のリード文（h1 の下に表示） */
  lead?: string;
  /** 比較表の前後に目立たせて表示する解説記事への案内 */
  guide?: { href: string; label: string; text: string };
}

/**
 * 比較軸の定義。値は各データの specs[key] に入る。
 *   price   … 目安料金（円）。値は「下限のみ」の数値か、価格帯 [下限, 上限]。
 *             表示は「7,700円〜」「6,800〜12,000円」「無料」の形に統一（unit は使わない）
 *   number  … 数値。sort で並び順を指定
 *   boolean … あり / なし
 *   text    … 自由記述（ソート・フィルター対象外）
 */
export interface CompareAxis {
  key: string;
  label: string;
  type: 'price' | 'number' | 'boolean' | 'text';
  /** 表示単位（number 用。例: '分', '台'） */
  unit?: string;
  /** ソート方向。指定した軸だけ並び替えの選択肢に出る */
  sort?: 'asc' | 'desc';
  /** ソート選択肢の表示名（例: '月額が安い順'） */
  sortLabel?: string;
  /** boolean: 「ありのみ」で絞り込み / max: 指定値以下で絞り込み */
  filter?: 'yes' | 'max';
  /** filter: 'max' の選択肢 */
  filterOptions?: number[];
  /** フィルターの表示名（例: '無料体験あり'） */
  filterLabel?: string;
  /** カードにも表示する主要な軸 */
  primary?: boolean;
}

export interface CategoryCta {
  /** ボタン文言（例: '無料体験を予約する'） */
  label: string;
  /** ボタン上に添える一言 */
  microcopy: string;
}

/** 複数カテゴリで共通の比較軸（カテゴリ追加時に使う）。駅徒歩・駐車場はアクセス情報から build-data で自動算出される */
export const AXIS = {
  stationWalk: {
    key: 'stationWalkMin',
    label: '駅徒歩',
    type: 'number',
    unit: '分',
    sort: 'asc',
    sortLabel: '駅から近い順',
    filter: 'max',
    filterOptions: [5, 10, 15],
    filterLabel: '駅徒歩',
  },
  parking: { key: 'parking', label: '駐車場', type: 'boolean', filter: 'yes', filterLabel: '駐車場あり' },
} as const satisfies Record<string, CompareAxis>;

export interface Section {
  key: SectionKey;
  label: string;
  labelEn: string;
  href: string;
  lead: string;
  icon: IconName;
}

export const sections: Record<SectionKey, Section> = {
  living: {
    key: 'living',
    label: '暮らす',
    labelEn: 'LIVING',
    href: '/living',
    lead: 'まちの基礎知識から移住・子育ての支援制度、釣りや祭りまで。銚子での暮らしに役立つ情報を、公式情報をもとにまとめます。',
    icon: 'home',
  },
  travel: {
    key: 'travel',
    label: '訪れる',
    labelEn: 'TRAVEL',
    href: '/travel',
    lead: '灯台・海・漁港のまち銚子へ。東京からのアクセス、観光スポット、港町のグルメまで、地元目線でまとめます。',
    icon: 'compass',
  },
};

/**
 * 比較カテゴリ（店舗・スポットの比較表）。
 * 基礎版ではまだ掲載していない。追加するときは浜松ガイドの categories.ts を参考に、
 * ここにカテゴリを足し、data/raw/{stores,spots}/curated-*.json に確認済みのデータを置いて `npm run data:build` する。
 */
export const categories: Category[] = [];

export const getCategoriesBySection = (section: SectionKey) =>
  categories.filter((c) => c.section === section);

export const getCategoryHref = (c: Pick<Category, 'section' | 'slug'>) =>
  `/${c.section}/${c.slug}`;
