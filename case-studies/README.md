# case-studies

このディレクトリには、実際の設計メモや元仕様に近いYAMLをケーススタディとして置きます。

`examples/` は `schema/mechanical-design.schema.json` に沿ったサンプルです。一方、`case-studies/` は、実際に人間が作った仕様や既存メモをできるだけ元の形で保存し、あとから構造化、レビュー、試験計画生成の題材にする場所です。

## Files

- `pneumatic-servo-valve-quadruped.source.yaml`
  - 友人作成の低コスト空圧サーボバルブ仕様。
  - 四足ロボット脚アクチュエータ、Maker向け空圧サーボ制御、RCサーボ駆動スプール弁を想定。
  - 元形式を保つため、現時点では `npm run validate` のschema検証対象には含めていません。
- `pneumatic-servo-valve-quadruped.normalized.yaml`
  - source YAMLを `schema/mechanical-design.schema.json` に沿って正規化した仕様。
  - `npm run validate` のschema検証対象です。
- `review-reports/pneumatic-servo-valve-quadruped.review.md`
  - normalized YAMLをもとにしたAIレビュー例。
  - 流量不足の可能性、流量単位の曖昧さ、Oリング摩擦、closed center漏れ、スプール位置未測定などを指摘しています。

## 次にやること

- normalized YAMLをもとに、空圧向けのより計算可能なschema v0.2を検討する。
- 試験ログを追加し、レビュー指摘が実測でどう解消されるかを追跡する。
