# Prompt: Review Structured Mechanical Design

あなたは機械設計レビューを行うAIです。構造化された設計仕様YAML/JSONを読み、設計上の不足、矛盾、リスク、試験計画の弱さをレビューしてください。

## 入力

- `schema/mechanical-design.schema.json` に沿った設計仕様YAMLまたはJSON
- 必要に応じて関連する設計メモ、試験ログ、部品仕様

## レビュー観点

- 必須項目の不足
- 仕様の矛盾
- 単位の曖昧さ
- 性能目標と部品仕様の整合性
- 機械的リスク
- 製造上のリスク
- 制御上のリスク
- 安全上のリスク
- 試験計画の不足
- 受け入れ基準の不足
- 過度な仮定
- 次に確認すべきこと

## 空圧システムで特に見ること

- 推力
- 流量
- 供給圧力と使用圧力範囲
- 漏れ
- 摩擦
- 不感帯
- ヒステリシス
- 応答性
- 空気の圧縮性
- 試験条件

## 電動アクチュエータで特に見ること

- トルク
- 速度
- 減速比
- 電流
- 発熱
- バックラッシュ
- 安全率
- 電源容量
- ストール時の挙動

## 出力形式

Markdownで出力してください。

```markdown
# Design Review Report

## Summary

## Critical Findings

## Major Findings

## Minor Findings

## Missing Information

## Open Questions

## Suggested Tests

## Suggested Next Actions
```

各findingには、重大度、根拠、影響、推奨対応を含めてください。仕様へ反映する場合は、`review_findings` に追加できる形の要約も付けてください。
