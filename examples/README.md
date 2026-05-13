# examples

このディレクトリには、`schema/mechanical-design.schema.json` に沿った機械設計仕様のサンプルYAMLを置きます。

## サンプル

- `pneumatic-servo-valve.yaml`: 教育・Maker向けの低コスト空圧サーボ制御バルブ
- `simple-gripper.yaml`: 小型ロボット用の2指サーボグリッパ

## 使い方

```bash
npm install
npm run validate
```

サンプルは完成設計ではなく、AIレビュー、未解決質問の整理、試験計画生成の入力例です。未確定値は `design_intent.assumptions`、追加確認が必要な項目は `open_questions` に入れています。
