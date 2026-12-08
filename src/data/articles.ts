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
export const articles: Article[] = [
  {
    slug: 'choshi-hatsuhinode-2027',
    title: '【2027年】銚子・犬吠埼の初日の出ガイド｜日の出時刻・見られる場所・駐車場・交通規制・銚子電鉄の元日ダイヤ',
    excerpt: '山頂・離島を除き日本一早い犬吠埼の初日の出は、2027年1月1日午前6時46分ころ。午前2時〜9時の交通規制、無料駐車場の一覧、着けないときのイオンモール銚子、銚子電鉄の元日特別ダイヤと帰りの注意点まで、銚子市と銚子電鉄の公式情報でまとめました。',
    section: 'travel',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    readingMinutes: 6,
    isPr: false,
    featured: true,
    tags: ['初日の出', '犬吠埼', '銚子電鉄', 'お正月', '銚子観光'],
    sources: [
      { label: '銚子市 2027年 銚子市初日の出インフォメーション', url: 'https://www.city.choshi.chiba.jp/kanko/page110005.html' },
      { label: '銚子市 2027年 銚子市日本一早い初日の出情報（PDF）', url: 'https://www.city.choshi.chiba.jp/content/000076427.pdf' },
      { label: '銚子電鉄 2027年1月1日（元日）～3日の特別ダイヤ、年末年始の売店の営業時間について', url: 'https://www.choshi-dentetsu.jp/news/8276/' },
      { label: '銚子電鉄 2027年1月1日 元日時刻表（PDF）', url: 'https://www.choshi-dentetsu.jp/wp-content/uploads/2026/12/2027%E5%B9%B4%E5%85%83%E6%97%A5-%E9%81%8B%E8%BB%A2%E8%A8%88%E7%94%BB-%E3%81%8A%E5%AE%A2%E6%A7%98%E7%94%A8-2.pdf' },
    ],
  },
  {
    slug: 'choshi-gourmet',
    title: '港町・銚子のグルメ｜入梅いわし・銚子つりきんめ・生まぐろと、旬の魚・おみやげ',
    excerpt: '2025年の水揚量が全国1位だった銚子漁港。脂の乗った入梅いわし、千葉ブランド水産物第1号の銚子つりきんめ、すべて「生」で揚がるマグロ、新しいご当地グルメ「銚子黒アヒージョ焼きそば」、ぬれせんべいなどのおみやげまで、公式情報をもとに紹介します。',
    section: 'travel',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-08',
    readingMinutes: 7,
    isPr: false,
    featured: false,
    tags: ['銚子グルメ', '入梅いわし', '銚子つりきんめ', 'まぐろ', 'おみやげ'],
    sources: [
      { label: '銚子市 銚子の水産（令和8年4月発行）', url: 'https://www.city.choshi.chiba.jp/content/000075555.pdf' },
      { label: '銚子市観光協会 今が旬！脂が乗った入梅いわし', url: 'https://www.choshikanko.com/feature/%E4%BB%8A%E3%81%8C%E6%97%AC%EF%BC%81%E8%84%82%E3%81%8C%E4%B9%97%E3%81%A3%E3%81%9F%E5%85%A5%E6%A2%85%E3%81%84%E3%82%8F%E3%81%97/' },
      { label: '銚子市観光協会 令和8年度入梅いわしまつり中止のお知らせ', url: 'https://www.choshikanko.com/info/0317/' },
      { label: '千葉県 千葉ブランド水産物 銚子つりきんめ', url: 'https://www.pref.chiba.lg.jp/suisan/brand/ninteihin/cyoushiturikinme.html' },
      { label: '千葉県 千葉ブランド水産物の認定品', url: 'https://www.pref.chiba.lg.jp/suisan/brand/ninteishina.html' },
      { label: '銚子市観光協会 銚子の魚', url: 'https://www.choshikanko.com/feature/%E9%8A%9A%E5%AD%90%E3%81%AE%E9%AD%9A/' },
      { label: '千葉県 銚子水産事務所 管内の概要', url: 'https://www.pref.chiba.lg.jp/sj-choushi/choushi.html' },
      { label: '銚子市 銚子黒アヒージョ焼きそば', url: 'https://www.city.choshi.chiba.jp/kanko/page1101_00162.html' },
      { label: 'ヤマサ醤油 工場見学', url: 'https://www.yamasa.com/enjoy/factory-visit/' },
      { label: '銚子市観光協会 銚子のお土産', url: 'https://www.choshikanko.com/feature/%E9%8A%9A%E5%AD%90%E3%81%AE%E3%81%8A%E5%9C%9F%E7%94%A3/' },
      { label: '銚子市観光協会 ちょうしブランド推奨認定品', url: 'https://www.choshikanko.com/choshi_brand/' },
      { label: '銚子市観光協会 ウオッセ21', url: 'https://www.choshikanko.com/kankoDB/%e3%82%a6%e3%82%aa%e3%83%83%e3%82%bb21%e5%95%86%e5%ba%97%e4%bc%9a/' },
      { label: '銚子市観光協会 銚子電鉄 ぬれ煎餅駅', url: 'https://www.choshikanko.com/kankoDB/0075/' },
      { label: '銚子市 銚子の日本一・魅力', url: 'https://www.city.choshi.chiba.jp/shisei/page110081.html' },
      { label: '銚子市観光協会 銚子の農産物', url: 'https://www.choshikanko.com/feature/%E9%8A%9A%E5%AD%90%E3%81%AE%E8%BE%B2%E7%94%A3%E7%89%A9/' },
      { label: '銚子市観光協会 グルメ', url: 'https://www.choshikanko.com/category/gourmet/' },
      { label: '千葉県 銚子水産事務所 食ってみらっせ！銚子のさかな', url: 'https://www.pref.chiba.lg.jp/sj-choushi/choshinosakana.html' },
    ],
  },
  {
    slug: 'choshi-tokyo-access',
    title: '東京から銚子へのアクセス｜特急しおさい・高速バス・車の行き方と、現地での移動手段',
    excerpt: '東京から銚子へは、特急しおさいなら約1時間50分、高速バスなら予約なしの大人2,700円。犬吠埼まで直行するバスの便や車のルート、銚子電鉄の1日乗車券まで、公式情報をもとに整理しました。',
    section: 'travel',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    readingMinutes: 6,
    isPr: false,
    featured: true,
    tags: ['アクセス', '特急しおさい', '高速バス', '銚子電鉄', '銚子観光'],
    sources: [
      { label: '銚子市観光協会 アクセス', url: 'https://www.choshikanko.com/access/' },
      { label: '京成バス 高速バス 東京〜銚子（大栄・旭ルート）', url: 'https://www.keiseibus.co.jp/express-bus/90407-2/' },
      { label: '京成バス 高速バス 東京〜銚子（横芝光・旭ルート）', url: 'https://www.keiseibus.co.jp/express-bus/90408-2/' },
      { label: '京成バス 高速バス 東京〜銚子（佐原・小見川ルート）', url: 'https://www.keiseibus.co.jp/express-bus/90409-2/' },
      { label: '銚子電鉄 時刻表', url: 'https://www.choshi-dentetsu.jp/timetable/' },
      { label: '銚子電鉄 おトクなきっぷ', url: 'https://www.choshi-dentetsu.jp/pass/' },
      { label: '燈光会 犬吠埼灯台', url: 'https://www.tokokai.org/tourlight/tourlight03/' },
    ],
  },
  {
    slug: 'choshi-sightseeing-top5',
    title: '銚子の観光スポット TOP5｜犬吠埼灯台・屏風ケ浦・地球の丸く見える丘展望館・銚子電鉄・ウオッセ21',
    excerpt: 'はじめての銚子で押さえたい5つの観光スポットを、料金・時間・アクセスとあわせて紹介します。99段をのぼれる犬吠埼灯台、約10km続く屏風ケ浦、360度の展望館、ローカル線の銚子電鉄、海の幸がそろうウオッセ21。2027年の初日の出の情報も。',
    section: 'travel',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    readingMinutes: 7,
    isPr: false,
    featured: true,
    tags: ['銚子観光', '犬吠埼灯台', '屏風ケ浦', '銚子電鉄', '初日の出'],
    sources: [
      { label: '燈光会 犬吠埼灯台', url: 'https://www.tokokai.org/tourlight/tourlight03/' },
      { label: '海上保安庁 銚子海上保安部 犬吠埼灯台', url: 'https://www.kaiho.mlit.go.jp/03kanku/choshi/page_aton/aton_inubosaki.html' },
      { label: '文化遺産オンライン（国指定文化財等データベース）犬吠埼灯台', url: 'https://kunishitei.bunka.go.jp/heritage/detail/102/00005232' },
      { label: '銚子市 犬吠埼灯台', url: 'https://www.city.choshi.chiba.jp/kanko/page1101_00038.html' },
      { label: '銚子市 犬吠埼の初日の出', url: 'https://www.city.choshi.chiba.jp/kanko/page110005.html' },
      { label: '国指定文化財等データベース 屏風ケ浦', url: 'https://kunishitei.bunka.go.jp/heritage/detail/401/00003936' },
      { label: '銚子市観光協会 屏風ケ浦', url: 'https://www.choshikanko.com/kankoDB/%e5%b1%8f%e9%a2%a8%e3%82%b1%e6%b5%a6/' },
      { label: '地球の丸く見える丘展望館 ご利用案内', url: 'https://www.choshikanko.com/tenbokan/guidance.html' },
      { label: '地球の丸く見える丘展望館 アクセス', url: 'https://www.choshikanko.com/tenbokan/access.html' },
      { label: '銚子市 地球の丸く見える丘展望館の指定管理者', url: 'https://www.city.choshi.chiba.jp/kanko/page1101_00170.html' },
      { label: '銚子電鉄 時刻表', url: 'https://www.choshi-dentetsu.jp/timetable/' },
      { label: '銚子電鉄 おトクなきっぷ', url: 'https://www.choshi-dentetsu.jp/pass/' },
      { label: '銚子市観光協会 銚子電鉄 ぬれ煎餅駅', url: 'https://www.choshikanko.com/kankoDB/0075/' },
      { label: '銚子市観光協会 外川駅', url: 'https://www.choshikanko.com/kankoDB/0195/' },
      { label: '銚子市観光協会 ウオッセ21', url: 'https://www.choshikanko.com/kankoDB/%e3%82%a6%e3%82%aa%e3%83%83%e3%82%bb21%e5%95%86%e5%ba%97%e4%bc%9a/' },
      { label: '銚子市 銚子の水産（令和8年4月発行）', url: 'https://www.city.choshi.chiba.jp/content/000075555.pdf' },
    ],
  },
  {
    slug: 'choshi-basic-info',
    title: '銚子の基礎知識｜関東最東端の地形、夏涼しく冬暖かい気候、漁港と醤油のまち',
    excerpt: '人口・面積などの基本データから、三方を水に囲まれた地形、気象庁の平年値で見る気候、2025年に水揚量全国1位となった銚子漁港、江戸時代から続く醤油づくりまで、銚子の基本を公式データでまとめました。',
    section: 'living',
    publishedAt: '2026-12-07',
    updatedAt: '2026-12-07',
    readingMinutes: 6,
    isPr: false,
    featured: false,
    tags: ['銚子の基礎知識', '気候', '銚子漁港', '醤油', '銚子暮らし'],
    sources: [
      { label: '銚子市 市の概要', url: 'https://www.city.choshi.chiba.jp/shisei/page010101.html' },
      { label: '銚子市 銚子の日本一・魅力', url: 'https://www.city.choshi.chiba.jp/shisei/page110081.html' },
      { label: '銚子市 人口・世帯数（住民基本台帳）', url: 'https://www.city.choshi.chiba.jp/shisei/page020336_00003.html' },
      { label: '気象庁 平年値（銚子）', url: 'https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=45&block_no=47648&year=&month=&day=&view=' },
      { label: '気象庁 平年値（銚子・日数）', url: 'https://www.data.jma.go.jp/stats/etrn/view/nml_sfc_ym.php?prec_no=45&block_no=47648&year=&month=&day=&view=a2' },
      { label: '銚子市 銚子の水産（令和8年4月発行）', url: 'https://www.city.choshi.chiba.jp/content/000075555.pdf' },
      { label: '銚子市 銚子の水産（令和7年4月発行）', url: 'https://www.city.choshi.chiba.jp/content/000058212.pdf' },
      { label: '千葉県 銚子水産事務所 銚子の魚', url: 'https://www.pref.chiba.lg.jp/sj-choushi/choshinosakana.html' },
      { label: 'ヤマサ醤油 会社概要', url: 'https://www.yamasa.com/corporate/info/' },
      { label: 'ヤマサ醤油 工場見学', url: 'https://www.yamasa.com/enjoy/factory-visit/' },
      { label: '銚子市観光協会 ヒゲタ醤油', url: 'https://www.choshikanko.com/kankoDB/%E3%83%92%E3%82%B2%E3%82%BF%E9%86%A4%E6%B2%B9%EF%BC%88%E6%A0%AA%EF%BC%89/' },
    ],
  },
];

export const sortedArticles = [...articles].sort((a, b) =>
  b.publishedAt.localeCompare(a.publishedAt),
);

export const formatDate = (iso: string) => iso.replaceAll('-', '.');
