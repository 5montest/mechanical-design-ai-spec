# mechanical-design-ai-spec

`mechanical-design-ai-spec` は、機械設計プロジェクトの仕様、設計意図、制約、リスク、試験計画、未解決課題を、AIが読み取りやすくレビューしやすい構造化仕様として管理するためのテンプレート集です。

このリポジトリの目的は、YAMLを書くこと自体ではありません。目的は、図面、CAD、Excel、PDF、議事録、実験ログ、担当者の頭の中に散らばりがちな設計情報を、AIが理解、補完、レビュー、再利用できる情報資産として残すことです。

## このプロジェクトでできること

- 機械設計メモをMarkdownで書き始める
- AIにMarkdownメモを読ませ、構造化されたYAML/JSON仕様に変換する
- JSON Schemaで項目、型、必須セクションを検証する
- VS Code上でYAMLの補完とバリデーションを使う
- Codex、ChatGPT、Claude CodeなどのAIエージェントに設計レビューを依頼する
- 未解決課題、仮定、リスク、試験計画を設計仕様の一部として残す
- 実際の設計YAMLをケーススタディとして保存し、AIレビューの題材にする

## まだできないこと

- CADモデルや図面そのものの自動検証
- 正式なPLM、PDM、量産設計管理の代替
- 産業用安全認証や法規制適合の保証
- 高度な流体解析、構造解析、熱解析の自動実行
- Web UIやVS Code拡張によるフォーム入力

## 想定ユーザー

- 小型メカやロボットを設計するMaker、学生、研究室メンバー
- 空圧シリンダ、電動アクチュエータ、グリッパ、試作機構を扱う設計者
- AIに仕様書レビューや試験計画生成を手伝わせたい人
- 設計意図や判断理由を後から検索、引き継ぎ、再利用したいチーム

## 対象範囲

最初の対象は、小型メカ、ロボット、空圧/電動アクチュエータ、グリッパ、試作機構、教育・Maker・研究室用途です。完璧なPLMやCAD代替ではなく、実験と設計レビューを進めるための軽量な情報モデルを目指します。

## フォーマットの役割分担

### Markdown

Markdownは、人間が書く設計メモ、背景説明、設計意図、議事録、実験メモ、レビュー結果に使います。人間にとって読み書きしやすく、AIにも読ませやすい形式です。

### JSON

JSONは、システム内部の正本データとして扱う想定です。JSON Schemaで検証しやすく、API、DB、フロントエンド、VS Code拡張、LLMの構造化出力と相性が良いためです。

### YAML

YAMLは、人間が比較的読みやすい構造化データ、サンプル、設定、エクスポート形式として使います。ただし、一般の設計者に直接YAMLを書かせることを主目的にはしません。将来的には、Markdown入力やフォーム入力からAIがYAML/JSONへ変換する流れを想定します。

### HTML

HTMLは、人間向けの表示、レビュー画面、レポート出力に使います。保存形式ではなく、構造化データを見やすく確認するためのビューとして扱います。

## クイックスタート

```bash
git clone <your-repository-url>
cd mechanical-design-ai-spec
npm install
npm run validate
```

`examples/pneumatic-servo-valve.yaml` を開くと、空圧サーボバルブの構造化仕様例を確認できます。VS Codeで開く場合は、YAML拡張機能が入っていれば `schema/mechanical-design.schema.json` による補完と検証が使えます。

## ケーススタディの流れ

このリポジトリでは、綺麗なテンプレートだけでなく、実際の設計メモに近い元資料をケーススタディとして扱います。

```text
source YAML
  ↓
normalized YAML
  ↓
AI review report
  ↓
test plan
```

現在のケーススタディ:

- `case-studies/pneumatic-servo-valve-quadruped.source.yaml`
  - 友人作成の空圧サーボバルブ仕様を元形式に近い形で保存したもの
- `case-studies/pneumatic-servo-valve-quadruped.normalized.yaml`
  - source YAMLをこのリポジトリのJSON Schemaに沿って正規化したもの
- `case-studies/review-reports/pneumatic-servo-valve-quadruped.review.md`
  - normalized YAMLをもとにしたAIレビュー例

このケーススタディでは、23 mmボア、45 mmストローク、50 mm/s目標速度、0.4 L/min目標流量の整合性、流量単位の曖昧さ、Oリング摩擦、closed center漏れ、スプール位置未測定などをレビュー対象にしています。

## Codexでの使い方例

1. `templates/design-notes.md` をコピーして、人間が設計メモを書く
2. `prompts/fill-from-notes.md` を使い、AIに `templates/design-spec.yaml` 形式へ補完させる
3. `npm run validate` で構造を検証する
4. `prompts/review-design.md` を使い、AIに矛盾、リスク、試験不足をレビューさせる
5. 指摘事項を `review_findings`、未確定事項を `open_questions` に反映する
6. `prompts/generate-test-plan.md` を使い、試験計画を生成する

## ディレクトリ構成

```text
mechanical-design-ai-spec/
├─ README.md
├─ AGENTS.md
├─ LICENSE
├─ .gitignore
├─ .vscode/settings.json
├─ schema/mechanical-design.schema.json
├─ examples/
├─ case-studies/
│  ├─ pneumatic-servo-valve-quadruped.source.yaml
│  ├─ pneumatic-servo-valve-quadruped.normalized.yaml
│  └─ review-reports/
├─ types/
├─ templates/
├─ prompts/
├─ scripts/validate.js
├─ package.json
└─ docs/
```

## 今後の発展案

- VS Code拡張による入力補助とレビュー実行
- HTMLプレビューによる人間向けレビュー画面
- Web UIによるフォーム入力と設計レビュー
- Markdownからの自動構造化
- PDF、Excel、CADメモ、実験ログの取り込み
- 設計レビューAIによる継続的な仕様チェック
- 試験ログ管理と仕様へのフィードバック

## ライセンス

MIT Licenseです。
