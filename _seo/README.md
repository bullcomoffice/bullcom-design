# SEO / GEO 運用（bullcom.website）

BULLCOM design のSEO/GEO対策を「実装 → スケジュールで答え合わせ → 改善」で回す。
週報・月報の**タイミングと中身の定義は
[`D:\Data\Projects\Next\bullcom\_seo\report-operation.md`](../../bullcom/_seo/report-operation.md) が正**。
このファイルはサイト固有の情報（対象KW・実装状況・実務メモ）を持つ。

## 実施スケジュール

**自動起動はしない。** Googleカレンダー（`bullcom.office@gmail.com`）に予定だけを入れてあるので、
それを見て実施したいときにこのディレクトリのセッションで指示する。

| | 日時 | 所要 | RRULE | 始め方 |
|---|---|---|---|---|
| 週報 | 毎週日曜 **13:00**（最終日曜はスキップ） | 15分 | `FREQ=WEEKLY;BYDAY=SU` | 「BULLCOM designの週次レポートやって」 |
| 月報 | 毎月**最終日曜** 13:00（週報を兼ねる） | 1時間 | `FREQ=MONTHLY;BYDAY=-1SU` | 「BULLCOM designの月次レビューやって」 |

最終日曜は両方の予定がカレンダーに並ぶが、**週報は実施しない**（月報が兼ねる）。

13:00 にしたのは他サイトと重ねないため（bullcom.net 9:00 ／ bullcom.jp 11:00 ／
boatkaitori.com 12:00。boatkaitori の月報は1時間なので 13:00 まで走る）。

## サイトの前提

- 正規形は**末尾スラッシュ無し**（`next.config.ts` に `trailingSlash` 未指定。canonical も `/faq` 形式）。
  姉妹サイト bullcom.net は逆なので混同しないこと。
- GSCプロパティ: **`sc-domain:bullcom.website`**（ドメインプロパティ）。
  **2026-08-30 の初回週次で「未確認」のまま放置されていたことが判明し、所有権確認を完了させた**
  （apex の TXT `google-site-verification=…` で自動確認）。
  URLプレフィックス形式を resource_id に渡すと「アクセス権がありません」になる。
- GA4: **設置済み（2026-08-30）**。測定ID `G-ET4GPWNTYJ` / プロパティID `552101754`
  （アカウント BULLCOM）。フォームCVはキーイベント **`contact_form_sent`**
  （`ContactForm.tsx` の完了表示effectから送信。page_viewの`?sent=1`はreplaceStateとレースするため不使用）。
  キーイベントのマークは 2026-08-31 完了。
- 静的エクスポート（`output: "export"`）を Cloudflare Workers 静的アセットへデプロイ。
  **main への push でデプロイが走る**（`.github/workflows/deploy.yml`）。
- ドメインは 2026-08-26 に Cloudflare へ移管したばかり。GSCの履歴データはそれ以前と地続きだが、
  実質的な運用開始はこの時点と考えてよい。

## いま入っている対策（2026-08-30 時点）

- 全ページ self-canonical（末尾スラッシュ無し）
- トップに **ProfessionalService** 構造化データ（住所・電話・営業時間・提供サービス・親組織BULLCOM）
- `/faq` に **FAQPage**
- ブログ記事に **BreadcrumbList**
- 下層ページ・サービス個別4ページに固有の meta description
- OG画像（`public/og-image.png` 1200x630）+ twitter card `summary_large_image`
- ブログ27本（公開9本 / 予約18本、毎週水9:45）と、公開をトリガーにした SNS自動投稿（IG/FB/GBP）

### 2026-08-30 に追加した対策（A-1〜A-6。外形チェック 18/18 PASS）

- URL正規化（https / 非www / 末尾スラッシュ無し へ301。`worker.js` + `run_worker_first = true`）
- `app/sitemap.ts`（22URL）/ `app/robots.ts`（AIクローラ明示Allow + Sitemap行）/ `public/llms.txt`
- 記事に **Article** 構造化データ / 記事 description を本文抜粋に（`lib/excerpt.ts`）
- Cloudflare側の「AI ボットアクセスを管理」2設定を許可へ変更

### まだ無いもの

なし（A-1〜A-7 すべて対応済み）

## 対象キーワード（暫定・初回週次で確定する）

`app/layout.tsx` の keywords と料金レンジから置いた暫定値。
実際にGSCで表示が出ているクエリを見て、初回の週次レビューで確定・入れ替える。

- 主軸: `ホームページ制作 神戸` / `ホームページ制作 おまかせ`
- 補助: `LP制作 格安` / `ホームページ リニューアル 神戸` / `ホームページ 保守 月額` / **`ホームページ制作 3万円`**
  （2026-09 月次で追加。初めて表示が出た非指名クエリで、LP 3万円〜の料金と一致する）
- 記録用（2026-11 月次で追加）: `ファーストビュー` / `ブランディング コンセプト`
  （11月に表示が伸びた非指名クエリ。依頼の語ではないので主軸にはせず、記事から料金・LP への導線の効果を見る指標にする）

> 個別KWの順位精査は**月次**が担当する（週次では追わない）。
> 月次では毎回、選定時に無かった**新規クエリの台頭**も確認して主軸KWを見直す。

**注意**: bullcom.jp（パソコン修理）・bullcom.net（セキュリティ）と同一事業者の別サイト。
GEO評価の質問は、**design の担当領域（ホームページ制作・デザイン・LP・ブランディング）を
名指しした質問**を必ず入れること。姉妹サイトと競合する一般語だけ見ていると .website の実力が測れない。

## 週次で必ずやること: 新記事の登録確認（A-12）

> **2026-10-12 から、登録リクエストの申請は「Google登録リクエスト管理」セッション（全サイト横断で日次枠を管理）が行う。**
> このリポジトリの週次では**申請しない**。URL検査で未登録のものを洗い出し、URL・優先度・期限・新規/更新を管理セッションへ送るだけ。
> 管理セッションは申請直前に URL 検査で確かめ、未登録のものだけ申請する。不要になった URL は枠の開始（16:00）前に知らせる。

週次レポートのとき、**その週に公開した記事（水曜 9:45）を URL検査で確認し、未登録のときだけ「インデックス登録をリクエスト」**する。
記事IDは `https://bullcom.website/sitemap.xml` の末尾（lastmod が新しいもの）か microCMS で確認。

- 2026-10-04 から「毎週必ずリクエスト」をやめ、**未登録のときだけ**に変更した（ユーザー承認済み）。
  9/30 の記事が、公開15分後（X の水曜10:00予約投稿の直後）に SNS 経由でリクエストなしに登録されたため
- sitemap は Google が取りに来ていない（A-9 / A-15）ので、発見経路は SNS 自動投稿・X・サイト内リンク
- 浮いた日次枠（約8件/日。URL検査も数えられることがある）は、未登録の固定ページなどに回す

## 問い合わせの集計から除くテスト送信

GA4 のキーイベント `contact_form_sent` には、こちらのテスト送信も1件として入る。週報・月報で数えるときは次を引く。

| 日時（JST） | 内容 |
|---|---|
| 2026-08-30 | フォーム復旧後の E2E テスト（キーイベント設定前のため集計には入っていない） |
| 2026-10-24 11:30頃 | 流入ページ記録の本番確認（名前「テスト（流入ページ記録の確認）」・宛先 bullcom.contact@gmail.com） |

問い合わせメールの末尾には「最初に見たページ・流入元・直前に見たページ」が載る（2026-10-24〜）。
月報では、届いた問い合わせの「最初に見たページ」から、どの記事・どの流入元から来たかを書く。

## コマンド

```bash
npm run seo:check   # 外形チェックの結果を表示するだけ
npm run seo:log     # 表示 + _seo/health-log.md に追記
```

全項目PASSなら終了コード0、1つでも失敗なら1。

### 週報・月報のPDF出力

提出用PDFは `D:\Data\Dropbox\BULLCOM\週報月報` に出す（全サイト共通の置き場）。
レポート本文を `_seo/reports/YYYY-MM-DD.md`（月報は `YYYY-MM-monthly.md`）に書いてから:

```bash
python scripts/md2pdf.py _seo/reports/2026-08-30.md
```

→ `bullcom.website_2026-08-30.pdf` が命名規則どおりに生成される（reportlab・design ブランド色）。
`weekly-log.md` は運用の内部記録、`_seo/reports/*.md` は提出用レポートの原稿、と役割を分ける。

### 引き継ぎメモ（2026-10-18〜・毎回作る）

週報・月報のたびに、PDF と同じフォルダへ **claude.ai のプロジェクトのナレッジ用 Markdown** を作る。
ユーザーはこれを使って claude.ai で対策を相談する（PDF だけでは「何が済んでいて何を決めてほしいか」が伝わりにくいため）。

- 週報: `D:\Data\Dropbox\BULLCOM\週報月報\bullcom.website_YYYY-MM-DD_引き継ぎメモ.md`
- 月報: `bullcom.website_YYYY-MM-monthly_引き継ぎメモ.md`
- 5章: ①サイトと運用の前提（2回目以降は変わった点だけ直す）②今週の数値（表1枚・確定日数どうしの前週比・未確定日を明記）
  ③対策の状況（済み／検証中／未着手）④問題点（優先順に3つまで）⑤このプロジェクトで決めてほしいこと
- 末尾に「決まったことは Claude Code のセッション『BULLCOM design』に伝えてもらえれば反映します」
- 2回目以降は前回のメモを土台に書き直す。前回「決めてほしい」とした項目が決まっていれば③へ移す
- 作ったら PDF と一緒にユーザーへ送り、カレンダー管理セッションへの報告の「出力ファイル」にも含める
- 入れる先は claude.ai のプロジェクト **「BULLCOM Design」**（2026-10-18 ユーザー指定）

## 実務メモ

### GSCは URL パラメータで直接開ける

```
https://search.google.com/search-console/performance/search-analytics
  ?resource_id=sc-domain%3Abullcom.website
  &start_date=20260823&end_date=20260829            ← YYYYMMDD（ハイフンなし）
  &metrics=CLICKS%2CIMPRESSIONS%2CCTR%2CPOSITION
  &breakdown=page
```

- 日付は**ハイフンありでは効かない**
- クエリ数・ページ数は表の右下「1〜10/102」から読む（合計値の表示はない）

### URL検査は直リンクではなく検査ボックスから

`inspect?resource_id=…&id=<URL>` の直リンクは 404 になる。上部の「内のすべての URL を検査」ボックスに
URL を入れて Enter。「公開 URL をテスト」（ライブテスト）は実 Googlebot の取得結果なので、
サイトマップレポートが「取得できませんでした」でも**ライブテストが 200 なら サイト側は正常**（2026-09-06 に確認）。

### URL検査に入力できないとき（2026-10-12）

上部の検査ボックスをクリックして `type` しても文字が入らない（フォーカスが BODY のまま）ことがある。
その場合は `find` で combobox「bullcom.website 内のすべての URL を検査」の ref を取り、
**`form_input` で URL を設定 → `key Return`** で確実に検査画面へ進める。
リクエストボタンは検査結果ごとに増えるので、`find` で最後に出た ref を押す。
索引リクエストの日次枠は**全サイト共通で使う日がある**（カレンダー管理セッションの指示に従う。日本時間16:00リセット）

### GBP の編集画面は Chrome MCP と相性が悪い

ビジネスプロフィールの「プロフィールを編集」は Google 検索ページ上の iframe で開き、
CDP のスクショが頻繁にタイムアウトする（renderer frozen）。スクロール・入力の結果を画面で確認できないため、
**iframe の URL `https://www.google.com/local/business/<ID>/editprofile/info?hl=ja` を直接開く**と
通常のページとして扱えてスクショも安定する（2026-09-06 判明。ID は business.google.com の locations 一覧の
プロフィールリンク `/n/<ID>/profile` から取れる）。ただし**書き込みは権限分類器にブロックされる**
（公開プロフィールの変更に該当）ので、閲覧・確認まで。書き換えはユーザー作業。
カテゴリは 2026-09-06 時点で10件（上限）、「ウェブ デザイナー」登録済み、クチコミ0件。

### DOMをスクレイプするときの罠

検索パフォーマンス画面には、**過去に表示した期間のテーブルがDOM上に残る**。
`document.querySelectorAll('table')` は複数返り、先頭が古い期間のデータのことがある。
必ず `getBoundingClientRect().width > 0`（＝表示中）のテーブルを選ぶこと。

### robots.txt は「ボット名が書いてあるか」で判定してはいけない

かつて `https://bullcom.website/robots.txt` は **Cloudflare の Managed robots.txt** が
配信されており、GPTBot / ClaudeBot / Google-Extended 等を **`Disallow: /` で列挙**していた
（2026-08-30 に無効化して解消。→ 対策台帳 A-3）。
名前の有無だけを見ると「記載あり＝許可」と誤判定するため、
`scripts/seo-healthcheck.mjs` では User-agent グループを RFC 9309 のとおり統合して解析し、
実際に `/` を取得してよいかまで判定している。再発検知用に
「Cloudflare Managed robots.txt が無効」のチェック項目も持たせてある。

### AIクローラ設定は Cloudflare 側に2つある

> **2026-09 時点で UI が変わった**。設定はゾーンの **セキュリティ → 設定 →（フィルタ: ボット トラフィック）→
> 「AI ボット ポリシーを設定」** に集約された。中身は 検索 / エージェント / トレーニング の3区分（すべて「許可（ブロックしない）」）
> と **Bot Preference Sync**（robots.txt への追記。オフ）。概要ページ右カラムの「AI ボットアクセスを管理」には
> Bot Preference Sync のトグルだけが残っている。以下は 8/30 時点の旧 UI の記録

ゾーン**概要ページの右カラム**の「AI ボットアクセスを管理」。
Security メニューの下ではなく、`/ai-crawl-control` へ直接飛ぶと Page not found になる。

| 設定 | 現在値 | 意味 |
|---|---|---|
| robots.txt を管理する | robots.txt 設定を無効にする | Cloudflare が robots.txt に手を加えない |
| AI トレーニング ボットをブロックする | ブロックしない（クローラーを許可する） | ネットワーク層で遮断しない |

**robots.txt を直しても、後者が「すべてのページでブロック」だとクローラーは到達できない**。
GEO引用が急に出なくなったら、まずここが戻されていないか見ること。

### 外形チェックの「ブログ description」判定

記事タイトル自体に「｜」が入ることがあるため、title を先頭の「｜」で分割してはいけない。
サイト名サフィックス `｜BULLCOM design` を末尾から除去して比較する。

### サンプル記事IDは消えることがある

外形チェックは `0q17ybkcytm` を構造化データ・descriptionのサンプルにしている。
microCMS で記事を削除するとチェックが落ちるので、その場合は
`scripts/seo-healthcheck.mjs` の `BLOG_SAMPLE` を差し替える。

## 記録ファイル

| ファイル | 役割 |
|---|---|
| [`weekly-log.md`](./weekly-log.md) | 週次記録（最新を上に追記） |
| [`monthly-review.md`](./monthly-review.md) | 月次チェックリスト兼記録先 |
| [`action-log.md`](./action-log.md) | 対策台帳（A-番号で採番・ステータス管理） |
| [`health-log.md`](./health-log.md) | 外形自動チェックの履歴 |
