# 有限会社ヒロシマ コーポレートサイト

サーティワン アイスクリーム／ビアードパパ／ゴンチャのフランチャイズ運営会社「有限会社ヒロシマ」のサイトです。
Next.js（App Router）＋ TypeScript。GitHub → Vercel で公開する想定です。

制作：株式会社X-EDGE

## 動かし方

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # 本番ビルド
```

Node.js 20 以上。

## 構成

```
content/            掲載内容のデータ（ここを直せばページに反映される）
  site.json         社名・電話・店舗数・スタッフ数
  news.json         お知らせ
  staff.json        スタッフの声（8名）
  jobs.json         募集要項（正社員3区分、アルバイト・パートの時給表）
  stores.json       店舗一覧（51店舗）
  company.json      会社概要・沿革
  pages.json        私たちについて／事業紹介／採用情報の本文（原稿シート由来）
docs/               要件整理・原稿（確認事項は 01_requirements.md の8章）
public/
  logo.png          ヒロシマのロゴ
  images/           撮影データから書き出した写真（長辺2000px）
  brands/           各ブランドのロゴ（支給データを透過・余白トリミング済み）
  illust/           街並み・スタッフのイラスト（仮）
src/app/            ページ
src/components/     共通部品（ヘッダー、フッター、見出し、採用の帯）
```

## ページ

| URL | 内容 | 状態 |
|---|---|---|
| `/` | TOP | デザイン反映済み |
| `/about` | 私たちについて | 原稿を流し込んだ下書き |
| `/business` | 事業紹介 | 同上 |
| `/recruit` | 採用情報 | 同上 |
| `/recruit/jobs` | 募集要項 | 同上（時給は `content/jobs.json`） |
| `/voice`、`/voice/[slug]` | スタッフの声 | 同上 |
| `/company` | 会社概要・沿革・店舗一覧 | 同上 |
| `/news` | お知らせ | 同上 |
| `/contact` | お問い合わせ・ご応募 | 電話とメールのみ。フォームは未実装 |
| `/privacy` | プライバシーポリシー | 本文未作成（検索対象外に設定） |

## 公開前にやること

1. **ブランドロゴの使用規定確認**：`public/brands/` の3点は支給データ（2026-11-29受領）を背景透過・余白トリミングしたもの。各本部のロゴ使用規定（余白・最小サイズ・背景色）に合っているか確認します。
2. **スタッフのイラスト・写真**：`public/illust/staff-*.png` は仮のイラストで、ご本人に似せたものではありません。イラストがあるのは3名分だけです。
3. **原稿の確認事項**：`docs/01_requirements.md` の8章（展開エリア、店舗数の基準日、ゴンチャ船橋、スタッフの所属、年齢の記載など）。
4. **応募フォーム**：Route Handler ＋ Resend で実装します。`.env.example` の値を Vercel の環境変数に設定します。
5. **プライバシーポリシー**：フォーム公開前に本文を用意します。
6. **ドメイン**：決まったら Vercel の環境変数 `SITE_URL` に設定します（sitemap と OGP に使われます）。
7. **写真の掲載可否**：写っているスタッフ・お客様役の方の同意を確認します。

## 更新のしかた

- 時給が変わったとき：`content/jobs.json` の `parttime` と `updated` を直す
- お知らせを足すとき：`content/news.json` の先頭に1件追加（TOPには先頭の1件が出る）
- 店舗が増えたとき：`content/stores.json` に追加し、`content/site.json` の `stores` を直す
- スタッフの声を足すとき：`content/staff.json` に追加（`top: true` の4名がTOPに出る）
