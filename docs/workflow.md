# Workflow

このリポジトリは、最初から完全な設計管理システムを作るのではなく、Markdown、YAML、JSON Schema、AIプロンプトを使って小さく始めるワークフローを想定しています。

## 基本フロー

1. `templates/design-notes.md` を使い、人間が設計メモを書く
2. AIが設計メモを読み、`templates/design-spec.yaml` の形式で構造化仕様を生成または補完する
3. `npm run validate` でJSON Schema検証を行う
4. AIが構造化仕様をレビューする
5. 不明点を `open_questions`、レビュー指摘を `review_findings` に更新する
6. AIがリスクと要求に基づいて試験計画を生成する
7. 実験結果をメモや仕様へ追記する
8. 次の設計改善、部品選定、再試験に使う

## 人間が最初に書くもの

最初から正しいYAMLを書く必要はありません。まず、設計者はMarkdownで次のような内容を書きます。

- 何を作りたいか
- なぜ作るのか
- 誰が使うのか
- 何を優先するのか
- 何を優先しないのか
- 使う予定の部品
- 寸法や性能の目標
- 制約条件
- 心配していること
- 試験したいこと

## AIが行うこと

AIはMarkdownメモを読み、設計仕様を構造化します。このとき、確定値、仮定、不明点を混ぜないことが重要です。

- 確定値は該当する仕様項目へ入れる
- 推測値は `design_intent.assumptions` へ入れる
- 不明点は `open_questions` へ入れる
- 矛盾やリスクは `review_findings` または `risks` へ入れる

## 検証

`npm run validate` を実行すると、`examples/*.yaml` と `templates/design-spec.yaml` が `schema/mechanical-design.schema.json` に合っているか確認できます。

```bash
npm install
npm run validate
```

schema検証は、設計の正しさを保証するものではありません。構造が壊れていないこと、必須セクションがあること、基本的な型が合っていることを確認するためのものです。

## レビューと更新

レビュー結果はMarkdownレポートとして読むだけでなく、重要なものを `review_findings` に反映します。未解決の確認事項は `open_questions` に残し、試験や設計判断で解消したら状態を更新します。

この循環により、設計仕様は単なる文書ではなく、次の設計判断に使える情報資産になります。
