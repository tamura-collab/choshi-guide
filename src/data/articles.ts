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
  /** トップの「おすすめ」に最優先で出す（初日の出など時期が決まった記事。時期が過ぎたら外す） */
  pinned?: boolean;
  /** 記事の根拠にした主な公式情報 */
  sources?: ArticleSource[];
  /** サムネイル・本文冒頭の画像（public/ からのパス）。ファイルがない間はアイコン表示 */
  imageUrl?: string;
  imageAlt?: string;
  /** 画像の出典（クレジット表記が必要な素材のみ） */
  imageCredit?: ArticleSource;
  /** 記事のタグ（関連記事・タグ一覧用） */
  tags?: string[];
  /**
   * 期限付き情報の見直し予定（期間限定のイベント・申請期限・休業中の施設・「2026年は〜」など）。
   * date（YYYY-MM-DD、日本時間）になると npm run verify がエラーになり、週1回の GitHub Actions が issue で知らせる。
   * 見直しが済んだら、記事を直したうえで項目を消すか、日付を次の見直し時期に進める。
   */
  reviewBy?: ArticleReview[];
}

export interface ArticleReview {
  /** この日になったら見直す（期限の翌日などを入れる） */
  date: string;
  /** 見直す内容（何を確認して、どこを直すか） */
  what: string;
}

// 記事のメタデータ。本文は src/data/articles/<slug>.md に置き、記事ページで読み込む。
// 料金・アクセス等は data/raw/**/curated-*.json の実データと内容を合わせる。
export const articles: Article[] = [
  {
    slug: 'choshi-dentetsu-guide',
    title: '銚子電鉄の楽しみ方｜運賃・1日乗車券「弧廻手形」・途中下車したい駅・車両・ぬれ煎餅',
    excerpt: '銚子駅から外川駅までの6.4kmを約20分で結ぶ銚子電鉄。運賃と1日乗車券、仲ノ町の車庫見学や犬吠駅の売店など途中下車したい駅、車両、駅名の愛称まで、公式情報をもとにまとめました。',
    section: 'travel',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-18',
    readingMinutes: 7,
    isPr: false,
    featured: true,
    tags: ['銚子電鉄', '観光', 'ぬれ煎餅', '鉄道'],
    reviewBy: [
      { date: '2027-01-16', what: '2002形のクラウドファンディング（2027年1月15日まで）の記述を、結果に合わせて更新する' },
      { date: '2027-02-27', what: 'アマガミSSコラボ（2027年2月26日まで）の記述を更新する' },
      { date: '2027-04-01', what: '犬吠駅の手焼き体験の休止、外川駅の売店の休業など「2026年12月時点」の情報が変わっていないか確認する' },
    ],
    sources: [
      { label: '銚子電鉄 運賃', url: 'https://www.choshi-dentetsu.jp/fare/' },
      { label: '銚子電鉄 時刻表', url: 'https://www.choshi-dentetsu.jp/timetable/' },
      { label: '銚子電鉄 おトクなきっぷ', url: 'https://www.choshi-dentetsu.jp/pass/' },
      { label: '銚子電鉄 見せるとサービス', url: 'https://www.choshi-dentetsu.jp/vspot/9' },
      { label: '銚子電鉄 仲ノ町駅の車庫見学（事前応募制）', url: 'https://www.choshi-dentetsu.jp/railway/1879/' },
      { label: '銚子電鉄 ヤマサ醤油 工場見学', url: 'https://www.choshi-dentetsu.jp/vspot/19' },
      { label: '銚子電鉄 圓福寺（飯沼観音）', url: 'https://www.choshi-dentetsu.jp/vspot/21' },
      { label: '銚子電鉄 浅間神社', url: 'https://www.choshi-dentetsu.jp/vspot/22' },
      { label: '銚子電鉄 君ヶ浜', url: 'https://www.choshi-dentetsu.jp/vspot/26' },
      { label: '銚子電鉄 犬吠駅 売店', url: 'https://www.choshi-dentetsu.jp/railway/1818/' },
      { label: '銚子電鉄 外川駅 窓口の営業再開', url: 'https://www.choshi-dentetsu.jp/news/7890/' },
      { label: '銚子電鉄 デハ801', url: 'https://www.choshi-dentetsu.jp/railway/1951/' },
      { label: '銚子電鉄 一駅散歩往復切符', url: 'https://www.choshi-dentetsu.jp/vspot/27' },
      { label: '銚子電鉄 車両紹介', url: 'https://www.choshi-dentetsu.jp/railway/1895/' },
      { label: '銚子電鉄 2001編成の引退', url: 'https://www.choshi-dentetsu.jp/railway/6139/' },
      { label: '銚子電鉄 2002形 京王カラー復刻プロジェクト', url: 'https://www.choshi-dentetsu.jp/news/8203/' },
      { label: '銚子電鉄 ネーミングライツ', url: 'https://www.choshi-dentetsu.jp/railway/1254/' },
      { label: '銚子電鉄 元日の特別ダイヤ', url: 'https://www.choshi-dentetsu.jp/news/8276/' },
      { label: '銚子市観光協会 浅間神社の祭礼中止', url: 'https://www.choshikanko.com/info/0311/' },
    ],
  },
  {
    slug: 'choshi-anime-drama-locations',
    title: '銚子のアニメ・ドラマの舞台めぐり｜『アマガミSS』×銚子電鉄コラボ・映画のロケ地',
    excerpt: '『アマガミSS』の舞台のモデルとされる銚子。2026年12月12日からの銚子電鉄コラボ企画、銚子電鉄が登場するアニメや映画、屏風ケ浦などの人気ロケ地を、公式情報で確認できたものだけ紹介します。',
    section: 'travel',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-18',
    readingMinutes: 5,
    isPr: false,
    featured: false,
    tags: ['アニメ', 'ロケ地', '銚子電鉄', '観光'],
    reviewBy: [
      { date: '2027-02-27', what: '『アマガミSS』×銚子電鉄のコラボ（2027年2月26日まで）が終わったので、本文と「よくある質問」を更新する' },
      { date: '2027-02-01', what: '銚子ポートタワーの休業（2026年12月時点）が続いているか確認する' },
    ],
    sources: [
      { label: '銚子電鉄 『アマガミSSシリーズ』×銚子電気鉄道 in 銚子 2026', url: 'https://www.choshi-dentetsu.jp/news/8228/' },
      { label: '銚子市観光協会 アマガミSS', url: 'https://www.choshikanko.com/info/0178/' },
      { label: '銚子電鉄 『てつりょー！ meet with 鉄道むすめ』', url: 'https://www.choshi-dentetsu.jp/news/8158/' },
      { label: '銚子電鉄 映画『トモシビ』', url: 'https://www.choshi-dentetsu.jp/news/1584/' },
      { label: '銚子電鉄 映画『電車を止めるな！』', url: 'https://www.choshi-dentetsu.jp/news/1241/' },
      { label: '銚子電鉄 米津玄師「カムパネルラ」', url: 'https://www.choshi-dentetsu.jp/news/973/' },
      { label: '銚子市観光協会 映画『弱虫ペダル』', url: 'https://www.choshikanko.com/info/0064/' },
      { label: '銚子市観光協会 『きみと、波にのれたら』', url: 'https://www.choshikanko.com/article-125/' },
      { label: '銚子電鉄 車両紹介', url: 'https://www.choshi-dentetsu.jp/railway/1895/' },
      { label: '銚子市観光協会 銚子フィルムコミッション', url: 'https://www.choshikanko.com/category/fc/' },
      { label: '銚子市観光協会 銚子ポートタワー臨時休業', url: 'https://www.choshikanko.com/info/0327/' },
    ],
  },
  {
    slug: 'choshi-kids-family',
    title: '子連れで楽しむ銚子観光｜磯遊び・海水浴・灯台・小さな水族館・雨の日の過ごし方',
    excerpt: '磯遊びや海水浴、小学生以下は無料の犬吠埼灯台、世界一ちっちゃな水族館まで。子ども連れで楽しめる銚子の過ごし方と、雨の日の行き先、休業中の施設を公式情報をもとにまとめました。',
    section: 'travel',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-18',
    readingMinutes: 7,
    isPr: false,
    featured: true,
    tags: ['子連れ', '家族', '観光', '海水浴'],
    reviewBy: [
      { date: '2027-02-01', what: '銚子ポートタワー・テラステラスの休館（2026年12月時点）が続いているか確認する' },
      { date: '2027-06-15', what: '2027年の海水浴場の開設期間の発表を確認し、「2026年は〜」「2027年は未発表」の記述を更新する' },
    ],
    sources: [
      { label: '銚子市観光協会 磯あそびでおもしろ発見！', url: 'https://www.choshikanko.com/feature/%E7%A3%AF%E3%81%82%E3%81%9D%E3%81%B3%E3%81%A7%E3%81%8A%E3%82%82%E3%81%97%E3%82%8D%E7%99%BA%E8%A6%8B%EF%BC%81/' },
      { label: '銚子市観光協会 銚子の海で泳ごう・遊ぼう', url: 'https://www.choshikanko.com/feature/%E9%8A%9A%E5%AD%90%E3%81%AE%E6%B5%B7%E3%81%A7%E6%B3%B3%E3%81%94%E3%81%86%E3%83%BB%E9%81%8A%E3%81%BC%E3%81%86/' },
      { label: '銚子市観光協会 2026年 海水浴場の開設', url: 'https://www.choshikanko.com/info/0316/' },
      { label: '千葉県 海水浴場', url: 'https://www.pref.chiba.lg.jp/kc-kaisou/kaisou/kaisui.html' },
      { label: '銚子市観光協会 長崎海水浴場', url: 'https://www.choshikanko.com/kankoDB/%E9%95%B7%E5%B4%8E%E6%B5%B7%E6%B0%B4%E6%B5%B4%E5%A0%B4/' },
      { label: '銚子市観光協会 銚子マリーナ海水浴場', url: 'https://www.choshikanko.com/kankoDB/%E9%8A%9A%E5%AD%90%E3%83%9E%E3%83%AA%E3%83%BC%E3%83%8A%E6%B5%B7%E6%B0%B4%E6%B5%B4%E5%A0%B4/' },
      { label: '燈光会 犬吠埼灯台', url: 'https://www.tokokai.org/tourlight/tourlight03/' },
      { label: '地球の丸く見える丘展望館 ご利用案内', url: 'https://www.choshikanko.com/tenbokan/guidance.html' },
      { label: '銚子市観光協会 展望館のあじさい', url: 'https://www.choshikanko.com/feature/%e3%81%b5%e3%82%8c%e3%81%82%e3%81%84%e5%ba%83%e5%a0%b4%e3%81%a8%e5%9c%b0%e7%90%83%e3%81%ae%e4%b8%b8%e3%81%8f%e8%a6%8b%e3%81%88%e3%82%8b%e4%b8%98%e5%b1%95%e6%9c%9b%e9%a4%a8%e3%81%ae%e3%81%82%e3%81%98/' },
      { label: '銚子市観光協会 銚子海洋研究所（世界一ちっちゃな水族館）', url: 'https://www.choshikanko.com/kankoDB/%EF%BC%88%E6%9C%89%EF%BC%89%E9%8A%9A%E5%AD%90%E6%B5%B7%E6%B4%8B%E7%A0%94%E7%A9%B6%E6%89%80/' },
      { label: '銚子市観光協会 外川ミニ郷土資料館', url: 'https://www.choshikanko.com/kankoDB/%E5%A4%96%E5%B7%9D%E3%83%9F%E3%83%8B%E9%83%B7%E5%9C%9F%E8%B3%87%E6%96%99%E9%A4%A8/' },
      { label: '銚子市観光協会 飯森苺農園', url: 'https://www.choshikanko.com/kankoDB/%E9%A3%AF%E6%A3%AE%E8%8B%BA%E8%BE%B2%E5%9C%92/' },
      { label: 'ヤマサ醤油 工場見学', url: 'https://www.yamasa.com/enjoy/factory-visit/' },
      { label: '銚子電鉄 おトクなきっぷ', url: 'https://www.choshi-dentetsu.jp/pass/' },
      { label: '銚子市 天然記念物', url: 'https://www.city.choshi.chiba.jp/edu/sg-guide/page2101_00037.html' },
      { label: '銚子市観光協会 犬吠テラステラス休館', url: 'https://www.choshikanko.com/info/0323/' },
      { label: '銚子市 犬吠テラステラス', url: 'https://www.city.choshi.chiba.jp/kanko/page1101_00164.html' },
      { label: '銚子市観光協会 銚子ポートタワー臨時休業', url: 'https://www.choshikanko.com/info/0327/' },
    ],
  },
  {
    slug: 'choshi-inubosaki-onsen-stay',
    title: '犬吠埼温泉と銚子の宿の選び方｜日帰り入浴・入湯税・エリア別の泊まり方',
    excerpt: '犬吠埼灯台の周辺に集まる犬吠埼温泉郷。日帰り入浴ができるホテルと料金の目安、入湯税、温泉・駅前・漁港など目的別の宿の選び方を、公式情報をもとにまとめました。',
    section: 'travel',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-18',
    readingMinutes: 5,
    isPr: false,
    featured: false,
    tags: ['温泉', '宿泊', '犬吠埼', '観光'],
    reviewBy: [
      { date: '2027-06-01', what: '日帰り入浴ができる宿・料金・休業中の宿を、銚子市観光協会の最新の案内で確認する' },
    ],
    sources: [
      { label: '銚子市観光協会 犬吠埼温泉郷', url: 'https://www.choshikanko.com/kankoDB/0143/' },
      { label: '銚子市観光協会 宿泊施設', url: 'https://www.choshikanko.com/category/yado/' },
      { label: '銚子市 入湯税', url: 'https://www.city.choshi.chiba.jp/kurashi/page060001.html' },
      { label: '銚子電鉄 見せるとサービス', url: 'https://www.choshi-dentetsu.jp/vspot/9' },
      { label: '銚子市 犬吠埼の初日の出', url: 'https://www.city.choshi.chiba.jp/kanko/page110005.html' },
    ],
  },
  {
    slug: 'choshi-fishing-guide',
    title: '銚子の釣りガイド｜千葉県の遊漁ルール・獲ってはいけない生きもの・安全対策・外川の釣り船',
    excerpt: '銚子で釣りを楽しむ前に知っておきたい、千葉県の遊漁ルール。漁業権の対象の生きもの、使える道具と使えない道具、銚子沖のまき餌釣りの禁止、安全対策、外川の釣り船の選び方をまとめました。',
    section: 'living',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-18',
    readingMinutes: 6,
    isPr: false,
    featured: false,
    tags: ['釣り', '趣味', 'ルール', '外川', '魚'],
    reviewBy: [
      { date: '2027-06-01', what: '千葉県の遊漁のルール（漁業権の対象・禁止漁具など）に改正がないか確認する' },
    ],
    sources: [
      { label: '千葉県 遊漁のルール', url: 'https://www.pref.chiba.lg.jp/suisan/makiesa.html' },
      { label: '千葉県 遊漁に関するQ&A（PDF）', url: 'https://www.pref.chiba.lg.jp/suisan/documents/yugyoqa.pdf' },
      { label: '千葉県 釣りやサーフィンをされる方へ', url: 'https://www.pref.chiba.lg.jp/gyokou/keihatu.html' },
      { label: '千葉県 銚子漁港事務所', url: 'https://www.pref.chiba.lg.jp/gj-choushi/index.html' },
      { label: '千葉県 遊漁船業の登録', url: 'https://www.pref.chiba.lg.jp/suisan/tetsuzuki/450/index3.html' },
      { label: '銚子市 外川の釣り宿', url: 'https://www.city.choshi.chiba.jp/kanko/page110017.html' },
    ],
  },
  {
    slug: 'choshi-iju-guide',
    title: '銚子への移住ガイド｜相談窓口・移住支援金・空き家バンク・子育て支援【2026年度】',
    excerpt: '銚子への移住を考える人に向けて、市の移住相談窓口と、移住支援金・空き家バンク・空き家リフォーム補助・子育て支援・結婚新生活支援などの制度、医療の情報を、銚子市の公式情報をもとにまとめました。',
    section: 'living',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-18',
    readingMinutes: 7,
    isPr: false,
    featured: true,
    tags: ['移住', '子育て', '空き家', '支援制度'],
    reviewBy: [
      { date: '2027-02-27', what: '移住支援金の令和8年度の申請期限（2027年2月26日）が過ぎたので、記述を更新する' },
      { date: '2027-04-01', what: '令和9年度（2027年度）の支援制度（移住支援金・空き家リフォーム補助・子育て支援・結婚新生活支援）に合わせて全体を更新する' },
    ],
    sources: [
      { label: '銚子市 移住・定住', url: 'https://www.city.choshi.chiba.jp/shisei/index0480.html' },
      { label: '銚子市 移住定住促進', url: 'https://www.city.choshi.chiba.jp/shisei/page020310.html' },
      { label: '銚子市 くらす・はたらく', url: 'https://www.city.choshi.chiba.jp/shisei/page020310_00002.html' },
      { label: '銚子市 UIJターン補助金（移住支援金）', url: 'https://www.city.choshi.chiba.jp/shisei/page0201_00139.html' },
      { label: '銚子市 地方就職支援金', url: 'https://www.city.choshi.chiba.jp/shisei/page0201_00149.html' },
      { label: '銚子市 空き家バンク', url: 'https://www.city.choshi.chiba.jp/shisei/page020296.html' },
      { label: '銚子市 空き家リフォーム事業補助金', url: 'https://www.city.choshi.chiba.jp/kurashi/page140026_00001.html' },
      { label: '銚子市 子育てするなら銚子！', url: 'https://www.city.choshi.chiba.jp/kurashi/page0001_00254.html' },
      { label: '銚子市 子ども医療費助成', url: 'https://www.city.choshi.chiba.jp/kurashi/page080001.html' },
      { label: '銚子市 保育料・給食費などの無償化', url: 'https://www.city.choshi.chiba.jp/kurashi/page080020.html' },
      { label: '銚子市 学校給食費の無償化', url: 'https://www.city.choshi.chiba.jp/edu/education/page2001_00006.html' },
      { label: '銚子市 結婚新生活支援', url: 'https://www.city.choshi.chiba.jp/shisei/page020295.html' },
      { label: '銚子市 休日緊急当番医', url: 'https://www.city.choshi.chiba.jp/kurashi/page100056.html' },
    ],
  },
  {
    slug: 'choshi-events-calendar',
    title: '銚子の祭り・イベントカレンダー｜初日の出・みなとまつり花火大会・黒潮よさこい祭り',
    excerpt: '元日の初日の出、夏の銚子みなとまつり（花火大会・みこしパレード）、秋の黒潮よさこい祭りまで。銚子の年間行事を月ごとにまとめ、2026年の実績と中止・休止の情報も載せました。',
    section: 'living',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-18',
    readingMinutes: 6,
    isPr: false,
    featured: false,
    tags: ['祭り', 'イベント', '花火大会', '季節', '入梅いわし'],
    reviewBy: [
      { date: '2027-01-30', what: '銚子駅前イルミネーション（2027年1月29日まで）の記述を、次回の案内に合わせて更新する' },
      { date: '2027-05-01', what: '2027年の入梅いわし祭・入梅いわしキャンペーンの発表を確認し、「2026年は〜」の記述を更新する' },
      { date: '2027-07-01', what: '2027年の銚子みなとまつり（花火大会）の日程の発表を確認し、「2026年は〜」の記述を更新する' },
      { date: '2027-10-15', what: '2027年の銚子黒潮よさこい祭り・銚子水産まつりの日程を確認し、記述を更新する' },
    ],
    sources: [
      { label: '銚子市観光協会 銚子の歳時記', url: 'https://www.choshikanko.com/feature/%E9%8A%9A%E5%AD%90%E3%81%AE%E6%AD%B3%E6%99%82%E8%A8%98/' },
      { label: '銚子市 犬吠埼の初日の出', url: 'https://www.city.choshi.chiba.jp/kanko/page110005.html' },
      { label: '銚子市観光協会 漕出式（2025年）', url: 'https://www.choshikanko.com/info/0277/' },
      { label: '銚子市観光協会 うめぇもん入梅いわし祭の中止', url: 'https://www.choshikanko.com/info/0317/' },
      { label: '銚子市 入梅いわしキャンペーン', url: 'https://www.city.choshi.chiba.jp/kanko/page110019_00005.html' },
      { label: '銚子市観光協会 2026年 海水浴場の開設', url: 'https://www.choshikanko.com/info/0316/' },
      { label: '銚子市 銚子みなとまつり', url: 'https://www.city.choshi.chiba.jp/kanko/page1101_00134.html' },
      { label: '銚子市 銚子みなとまつり花火大会', url: 'https://www.city.choshi.chiba.jp/kanko/page1101_00140.html' },
      { label: '銚子市 みこしパレード', url: 'https://www.city.choshi.chiba.jp/kanko/page1101_00143.html' },
      { label: '銚子市観光協会 花火大会 有料観覧席', url: 'https://www.choshikanko.com/info/0256/' },
      { label: '千葉県 銚子港水産まつり（2025年）', url: 'https://www.pref.chiba.lg.jp/suisan/press/2025/r7choshimatsuri.html' },
      { label: '銚子市 黒潮よさこい祭り', url: 'https://www.city.choshi.chiba.jp/event/page1103_00079.html' },
      { label: '銚子市 黒潮よさこい祭り 前夜祭', url: 'https://www.city.choshi.chiba.jp/event/page1103_00078.html' },
      { label: '銚子市観光協会 銚子駅前イルミネーション', url: 'https://www.choshikanko.com/info/0271/' },
      { label: '銚子市観光協会 浅間神社の祭礼中止', url: 'https://www.choshikanko.com/info/0311/' },
    ],
  },
  {
    slug: 'choshi-hatsuhinode-2027',
    title: '【2027年】銚子・犬吠埼の初日の出ガイド｜日の出時刻・見られる場所・駐車場・交通規制・銚子電鉄の元日ダイヤ',
    excerpt: '山頂・離島を除き日本一早い犬吠埼の初日の出は、2027年1月1日午前6時46分ころ。午前2時〜9時の交通規制、無料駐車場の一覧、着けないときのイオンモール銚子、銚子電鉄の元日特別ダイヤと帰りの注意点まで、銚子市と銚子電鉄の公式情報でまとめました。',
    section: 'travel',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-26',
    readingMinutes: 6,
    isPr: false,
    featured: true,
    pinned: true,
    tags: ['初日の出', '犬吠埼', '銚子電鉄', 'お正月', '銚子観光'],
    reviewBy: [
      { date: '2027-01-02', what: '元日が過ぎたら、pinned: true を外してトップの固定をやめる。記事は「2028年版は年末に更新」の形に整える' },
      { date: '2027-11-15', what: '2028年の初日の出情報（銚子市の初日の出インフォメーション・銚子電鉄の元日ダイヤ）が出ていれば、記事を2028年版に更新する' },
    ],
    sources: [
      { label: '銚子市 2027年 銚子市初日の出インフォメーション', url: 'https://www.city.choshi.chiba.jp/kanko/page110005.html' },
      { label: '銚子市 2027年 銚子市日本一早い初日の出情報（PDF）', url: 'https://www.city.choshi.chiba.jp/content/000076427.pdf' },
      { label: '銚子電鉄 2027年1月1日（元日）～3日の特別ダイヤ、年末年始の売店の営業時間について', url: 'https://www.choshi-dentetsu.jp/news/8276/' },
      { label: '銚子市 北海道・三陸沖後発地震注意情報「特別な注意の呼び掛け」の終了', url: 'https://www.city.choshi.chiba.jp/shisei/page0401_00138.html' },
      { label: '銚子電鉄 北海道・三陸沖後発地震注意情報について', url: 'https://www.choshi-dentetsu.jp/news/8314/' },
      { label: '銚子電鉄 2027年1月1日 元日時刻表（PDF）', url: 'https://www.choshi-dentetsu.jp/wp-content/uploads/2026/12/2027%E5%B9%B4%E5%85%83%E6%97%A5-%E9%81%8B%E8%BB%A2%E8%A8%88%E7%94%BB-%E3%81%8A%E5%AE%A2%E6%A7%98%E7%94%A8-2.pdf' },
    ],
  },
  {
    slug: 'choshi-gourmet',
    title: '港町・銚子のグルメ｜入梅いわし・銚子つりきんめ・生まぐろと、旬の魚・おみやげ',
    excerpt: '2025年の水揚量が全国1位だった銚子漁港。脂の乗った入梅いわし、千葉ブランド水産物第1号の銚子つりきんめ、すべて「生」で揚がるマグロ、新しいご当地グルメ「銚子黒アヒージョ焼きそば」、ぬれせんべいなどのおみやげまで、公式情報をもとに紹介します。',
    section: 'travel',
    publishedAt: '2026-12-08',
    updatedAt: '2026-12-18',
    readingMinutes: 7,
    isPr: false,
    featured: false,
    tags: ['銚子グルメ', '入梅いわし', '銚子つりきんめ', 'まぐろ', 'おみやげ', '魚'],
    reviewBy: [
      { date: '2027-05-01', what: '2027年の入梅いわし祭の開催・中止の発表を確認する（2026年は中止）' },
    ],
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
    updatedAt: '2026-12-18',
    readingMinutes: 6,
    isPr: false,
    featured: true,
    tags: ['アクセス', '特急しおさい', '高速バス', '銚子電鉄', '銚子観光'],
    reviewBy: [
      { date: '2027-03-20', what: 'JR（特急しおさい）と高速バスのダイヤ改正の有無を確認し、所要時間・犬吠埼行きの時刻（2026年3月改正）を更新する' },
    ],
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
    updatedAt: '2026-12-18',
    readingMinutes: 7,
    isPr: false,
    featured: true,
    tags: ['銚子観光', '犬吠埼灯台', '屏風ケ浦', '銚子電鉄', '初日の出'],
    reviewBy: [
      { date: '2027-02-01', what: '銚子ポートタワーの休業（2026年12月時点）と、外川駅の窓口・売店の営業状況を確認する' },
    ],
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
      { label: '銚子電鉄 外川駅 窓口の営業再開', url: 'https://www.choshi-dentetsu.jp/news/7890/' },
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
    updatedAt: '2026-12-18',
    readingMinutes: 6,
    isPr: false,
    featured: false,
    tags: ['銚子の基礎知識', '気候', '銚子漁港', '醤油', '銚子暮らし'],
    reviewBy: [
      { date: '2027-02-01', what: '2026年の銚子漁港の水揚量が発表されていれば、全国順位とあわせて更新する' },
      { date: '2027-06-01', what: '人口（2026年12月1日現在）を最新の住民基本台帳の数に更新する' },
    ],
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

// タグの表記ゆれ（「観光」と「銚子観光」など）をそろえて比較する
const normalizeTag = (tag: string) => tag.replace(/^銚子の?/, '');

/**
 * 記事末尾の「あわせて読みたい」に出す関連記事。
 * 共通タグ1つにつき3点、同じセクション（暮らす／訪れる）なら1点で採点し、
 * 同点は更新日の新しい順。0点の記事は出さない。
 */
export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const tags = new Set((article.tags ?? []).map(normalizeTag));
  return sortedArticles
    .filter((a) => a.slug !== article.slug)
    .map((a) => ({
      a,
      score:
        (a.tags ?? []).map(normalizeTag).filter((t) => tags.has(t)).length * 3 +
        (a.section === article.section ? 1 : 0),
    }))
    .filter(({ score }) => score > 0)
    .sort(
      (x, y) =>
        y.score - x.score ||
        (y.a.updatedAt ?? y.a.publishedAt).localeCompare(x.a.updatedAt ?? x.a.publishedAt),
    )
    .slice(0, limit)
    .map(({ a }) => a);
}
