# qa-skills

**Claude Code / Codex / Cursor / Gemini CLI および [agentskills.io](https://agentskills.io) 準拠エージェント向けの実戦的 QA・ソフトウェアテスト Agent Skills パック**です。

AIコーディングエージェントは実装を高速に書けますが、ハッピーパス偏重・モック過多・フレーキーなテストを量産しがちです。`qa-skills` はシニアQAエンジニアの思考プロセスを **16個の構造化スキル** として提供し、テスト設計・エッジケース洗い出し・ミューテーション検証・偽グリーンテスト監査・LLM評価設計・アサーション弱体化検知を自動化します。

## 1コマンド導入

```bash
# Claude Code Plugin Marketplace（Node/npx不要）
/plugin marketplace add yuga-hashimoto/qa-skills
/plugin install qa-skills@qa-skills

# 汎用 Agent Skills CLI（70以上のエージェントに対応）
npx skills add yuga-hashimoto/qa-skills

# または同梱のゼロ依存インストーラ
npx github:yuga-hashimoto/qa-skills                  # Claude Code（~/.claude/skills）
npx github:yuga-hashimoto/qa-skills --agent agents   # 共通標準（.agents/skills）
npx github:yuga-hashimoto/qa-skills --agent all      # 全エージェント一括導入
npx github:yuga-hashimoto/qa-skills --skill qa-mutation-check,qa-assertion-diff-guard
```

## 収録スキル（16種）

全スキルは CI で [agentskills.io](https://agentskills.io) 標準仕様（500行以内）および静的安全性監査（外部スクリプト実行・プロンプトインジェクション非含有）を自動検証しています。

- `qa-test-design`: 同値分割・境界値分析・デシジョンテーブル・状態遷移によるテスト設計
- `qa-edge-case-hunter`: Unicode・タイムゾーン・並行処理・冪等性・ページネーション等のエッジケース探索
- `qa-flaky-test-fixer`: sleepやリトライに逃げず根本原因からフレーキーテストを根絶
- `qa-e2e-playwright`: 壊れにくいアクセシブルロケータと決定論的Playwright E2E設計
- `qa-api-contract-testing`: スキーマ・認可境界（IDOR）・冪等性・エラー形式の契約テスト
- `qa-mobile-testing`: Android/iOSのライフサイクル・権限拒否・オフライン遷移・フォント拡大検証
- `qa-pr-test-audit`: AI生成PRの「手抜きテスト」「モック過多」「空アサーション」を監査
- `qa-false-green-review`: 静的リンターでは検知できない意味的な偽グリーンテスト（SUTモック・戻り値エコー・計算式の再実装等）を監査
- `qa-assertion-diff-guard`: PRの `git diff` から密かに弱体化・削除・スキップされたアサーションを検出
- `qa-llm-eval-design`: LLM・AI機能向けのゴールデンデータセット、較正済み LLM-as-a-judge ルーブリック、CI 回帰ゲート（`promptfoo` / `DeepEval`）を設計
- `qa-mutation-check`: 変更ロジックへ可逆的な1行ミューテーションを当て、テストの死角（生存ミュータント）を特定
- `qa-release-readiness`: マイグレーション互換性・ロールバック・監視を含むGo/No-Go判定
- `qa-bug-triage-report`: バグ報告を最小再現手順・深刻度・回帰テスト仕様へ構造化
- `qa-regression-risk-matrix`: `git diff` の影響範囲からリスク優先度付きの回帰テスト計画を作成
- `qa-security-smoke`: PRマージ前の軽量セキュリティチェック（IDOR・インジェクション・機密漏洩等）
- `qa-performance-budget`: N+1クエリ・メモリリーク・UI描画負荷の早期検知

## 関連OSS

- [testslim](https://github.com/yuga-hashimoto/testslim) — 冗長なテストログを80〜95%圧縮する単一GoバイナリCLI
- [mobcli](https://github.com/yuga-hashimoto/mobcli) — Android ADB / iOS Simulator 向けトークン節約CLI
- [testlint-ai](https://github.com/yuga-hashimoto/testlint-ai) — AI生成テストの形骸化（テストシアター）を検出するリンター＆GitHub Action（SARIF対応）

## ライセンス

MIT
