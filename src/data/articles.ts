import type { SectionKey } from './categories';

export interface ArticleSource {
  label: string;
  url: string;
}

export interface Article {
  slug: string;
  title: string;
  excerpt: string;
  section: SectionKey;
  /** 関連する比較カテゴリの slug（比較ページがない記事は省略） */
  category?: string;
  /** category 以外にも記事一覧へ載せるカテゴリの slug（例: 暮らすの記事を「雨の日スポット」にも出す） */
  relatedCategories?: string[];
  publishedAt: string; // YYYY-MM-DD
  /** 内容を最後に確認・更新した日 */
  updatedAt?: string; // YYYY-MM-DD
  readingMinutes: number;
  /** PR（広告）を含む記事か。景表法対応として一覧上にも表示する */
  isPr?: boolean;
  featured?: boolean;
  /** 記事の根拠にした主な公式情報 */
  sources?: ArticleSource[];
  /** サムネイル・本文冒頭の画像（public/ からのパス）。ファイルがない間はアイコン表示 */
  imageUrl?: string;
  imageAlt?: string;
  /** 画像の出典（クレジット表記が必要な素材のみ） */
  imageCredit?: ArticleSource;
  /** 記事のタグ（関連記事・タグ一覧用） */
  tags?: string[];
}

// 記事のメタデータ。本文は src/data/articles/<slug>.md に置き、記事ページで読み込む。
// 料金・アクセス等は data/raw/**/curated-*.json の実データと内容を合わせる。
export const articles: Article[] = [];

export const sortedArticles = [...articles].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

export const formatDate = (iso: string) => iso.replaceAll('-', '.');
