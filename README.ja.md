# qa-skills

**Claude Code / Codex / Cursor / Gemini CLI 向けの実戦的 QA・ソフトウェアテスト Agent Skills パック**です。

AIコーディングエージェントは実装を高速に書けますが、ハッピーパス偏重・モック過多・フレーキーなテストを量産しがちです。`qa-skills` はシニアQAエンジニアの思考プロセスを **12個の構造化スキル** として提供し、テスト設計・エッジケース洗い出し・フレーキーテスト修正・AI生成PRのテスト監査を自動化します。

## 1コマンド導入

```bash
# Claude Code向け（デフォルト: ~/.claude/skills）
npx github:yuga-hashimoto/qa-skills

# 全エージェント一括導入
npx github:yuga-hashimoto/qa-skills --agent all

# 現在のプロジェクト内のみに導入
npx github:yuga-hashimoto/qa-skills --project
```

## 収録スキル（12種）

- `qa-test-design`: 同値分割・境界値分析・デシジョンテーブル・状態遷移によるテスト設計
- `qa-edge-case-hunter`: Unicode・タイムゾーン・並行処理・冪等性・ページネーション等のエッジケース探索
- `qa-flaky-test-fixer`: sleepやリトライに逃げず根本原因からフレーキーテストを根絶
- `qa-e2e-playwright`: 壊れにくいアクセシブルロケータと決定論的Playwright E2E設計
- `qa-api-contract-testing`: スキーマ・認可境界（IDOR）・冪等性・エラー形式の契約テスト
- `qa-mobile-testing`: Android/iOSのライフサイクル・権限拒否・オフライン遷移・フォント拡大検証
- `qa-pr-test-audit`: AI生成PRの「手抜きテスト」「モック過多」「空アサーション」を監査
- `qa-release-readiness`: マイグレーション互換性・ロールバック・監視を含むGo/No-Go判定
- `qa-bug-triage-report`: バグ報告を最小再現手順・深刻度・回帰テスト仕様へ構造化
- `qa-regression-risk-matrix`: `git diff` の影響範囲からリスク優先度付きの回帰テスト計画を作成
- `qa-security-smoke`: PRマージ前の軽量セキュリティチェック（IDOR・インジェクション・機密漏洩等）
- `qa-performance-budget`: N+1クエリ・メモリリーク・UI描画負荷の早期検知

## ライセンス

MIT
