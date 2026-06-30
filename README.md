# Kirei Cut

ブラウザ内AIで画像の背景を透過し、ブラシで微調整できる React + Vite アプリです。画像は外部サーバーへ送信しません。

## 開発

```bash
pnpm install
pnpm dev
```

品質確認は `pnpm lint` と `pnpm build` で行います。

## Google AI Studio

このリポジトリをGitHubへ保存し、Google AI StudioのBuildモードで読み込んでください。標準的なVite構成のため、そのままプレビュー・公開できます。AIモデルのデータは初回処理時に利用者のブラウザへ取得されます。

## 対応形式

- 入力: PNG / JPEG / WEBP（40MBまで、複数可）
- 出力: 透過PNG / ZIP
- 編集: 戻す・消すブラシ、Undo / Redo、ズーム、パン
- 安全対策: React Error Boundary、非同期例外表示、Chrome翻訳抑止

## ライセンス上の注意

背景除去には `@imgly/background-removal` を使用しています。同ライブラリのAGPLライセンスまたは商用ライセンス条件を、公開形態に応じて確認してください。
