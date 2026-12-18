import type { APIRoute } from 'astro';
import { sortedArticles } from '@/data/articles';
import { categories, getCategoryHref, sections } from '@/data/categories';
import { siteConfig } from '@/config/site.config';
import { url } from '@/lib/url';

/**
 * AI 検索・LLM 向けのサイト概要（https://llmstxt.org/ の形式）。
 * 記事・比較ページの一覧は articles.ts / categories.ts から毎回生成するので、手で更新する必要はない。
 */
export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() ?? '').replace(/\/$/, '');
  const abs = (path: string) => `${origin}${url(path)}`;
  const { city } = siteConfig;

  // 代表的な記事：おすすめ（featured）を先に、残りは更新日の新しい順
  const updated = (a: (typeof sortedArticles)[number]) => a.updatedAt ?? a.publishedAt;
  const representative = [...sortedArticles]
    .filter((a) => !a.isPr)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || updated(b).localeCompare(updated(a)))
    .slice(0, 8);

  const lines: string[] = [
    `# ${siteConfig.siteName}`,
    '',
    `> ${siteConfig.description}`,
    '',
    `${city.prefecture}${city.name}（人口${city.population}、中心駅は${city.mainStation}）に特化した地域メディアです。`,
    `${city.name}で暮らす人と、観光で訪れる人に向けて、観光・アクセス・グルメ・暮らしの情報を扱っています。`,
    '',
    '- 料金・営業時間などは公式情報（銚子市・千葉県・施設・交通事業者）で確認した内容で、各記事に確認日と確認元を記載しています。',
    '- 広告（アフィリエイト）は掲載していません。',
    '',
    '## 主なページ',
    '',
    ...Object.values(sections).map((s) => `- [${s.label}（${s.labelEn}）](${abs(s.href)}): ${s.lead}`),
    `- [記事一覧](${abs('/articles')}): ${city.name}の観光・アクセス・暮らしに関するコラムの一覧`,
    '',
    '## 代表的な記事',
    '',
    ...representative.map((a) => `- [${a.title}](${abs(`/articles/${a.slug}`)}): ${a.excerpt}`),
    '',
  ];

  // 比較ページ（カテゴリを追加したときだけ出力）
  for (const section of Object.values(sections)) {
    const items = categories.filter((c) => c.section === section.key);
    if (items.length === 0) continue;
    lines.push(`## 比較ページ：${section.label}（${section.labelEn}）`, '');
    for (const c of items) lines.push(`- [${city.name}の${c.title}](${abs(getCategoryHref(c))}): ${c.summary}`);
    lines.push('');
  }

  lines.push('## すべての記事', '');
  for (const a of sortedArticles) {
    lines.push(`- [${a.title}](${abs(`/articles/${a.slug}`)}): ${a.excerpt}${a.isPr ? '（PRを含む）' : ''}`);
  }
  lines.push('', '## サイトについて', '');
  lines.push(`- [運営者情報](${abs('/about')})`, `- [お問い合わせ](${abs('/contact')})`, `- [免責事項](${abs('/disclaimer')})`, '');

  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
