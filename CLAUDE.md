# CLAUDE.md — みんなの銚子ガイド

> 技術仕様（データ構造・ページ構成・環境変数）は [`README.md`](./README.md) を参照。
> このサイトは「みんなの浜松ガイド」（`tamura-collab/hamamatsu-guide`）の仕組みをコピーして作った銚子版。
> 比較ページ・広告リンク・記事の書き方などで迷ったら、浜松ガイドの `HANDOVER.md` と実装を参考にする。

## 概要
千葉県銚子市の「暮らす」と「訪れる（観光・アクセス）」を扱う地域メディア（親ポータル構想「みんなの地域ガイド」の銚子版）。
Astro 7 の静的サイト。**無料で作成・運営する方針**。

## 現在の段階（基礎版）
- 記事中心で運営する。比較カテゴリ（`src/data/categories.ts` の `categories`）と店舗・スポットのデータは、まだ空。
- **広告（アフィリエイト）は掲載していない。** 編集方針にも「広告は掲載していません」と書いている。
  - 広告を始めるときは、`site.config.ts` の `trustPoints`、`/affiliate` ページ（浜松版から復元）、フッターの広告表記、プライバシーポリシーの利用目的をあわせて直す。
  - Vercel の無料プラン（Hobby）は非商用利用に限られる。収益化する前に、Cloudflare Pages など商用利用できる無料ホスティングへ移すことをユーザーに確認する。
- GA4：測定ID `G-CFH4ZCR1JT` を Vercel の環境変数 `PUBLIC_GA4_ID`（Production・Config）に設定済み（2026-12-08）。
- Search Console：`https://choshi-guide.vercel.app/`（URL プレフィックス）を Google アナリティクスで所有権確認済み（2026-12-08）。確認に使っているため、`GoogleTag.astro` の標準スニペットの形（`gtag('config', 'G-…')` に ID を直接書く）を崩さないこと。

## 必ず守ること
- **コミット作成者は `tamura <tamura@omega-cp.com>` にする**（GitHub アカウントに登録されていないアドレスだと Vercel がデプロイを拒否する）。作業前に `git config user.name tamura && git config user.email tamura@omega-cp.com` を実行する。
- 作業の前に `git pull` を実行する。ブランチは `main` だけで、直接 push する。
- 完了の条件は、`npm run verify` のエラー・警告・ヒントがすべて0件であること。そのうえでコミットし、`main` に push する。
- **事実確認を厳格に行う。** 公式情報（銚子市・千葉県・施設・交通事業者の公式サイト）で確認し、記事の `sources` に確認元を載せる。人口・料金・所要時間・営業時間は推測で書かない。
- 著作権のある画像は使わない（Unsplash か、ユーザーが撮影した写真だけを使う）。
- 記事本文は `src/data/articles/<slug>.md`（frontmatter なし）、メタデータは `src/data/articles.ts`。指示書に書かれたファイルパスが違う場合は実際の構成に読み替え、報告で「ご指定と変えた点」として示す。
- 浜松ガイド（`hamamatsu-guide`）と取り違えた依頼に注意する。
