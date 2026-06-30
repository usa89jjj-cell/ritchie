# Kirei Cut

AIで被写体を認識して画像の背景を透過し、ブラシで微調整できるWebアプリです。画像処理は利用者のブラウザ内で完結し、画像を外部サーバーへ送信しません。

## 主な機能

- PNG・JPEG・WEBPの背景透過
- 人物・商品・動物・イラストに対応するAIセグメンテーション
- 元画像と結果画像の比較表示
- 透明・白・黒背景のプレビュー
- 戻す・消すブラシ、Undo、Redo、ブラシサイズ、ズーム、パン
- 透過PNGの個別保存とZIP一括保存
- Exif回転補正と元画像解像度の維持
- PC・スマートフォン対応
- React Error BoundaryとChrome翻訳対策
- SNSプリセット・任意サイズ対応の画像リサイズ
- 高画質・標準・軽量から選べる画像圧縮
- PNG・JPEG・WEBPの相互変換

## 必要環境

- Node.js 20以上
- npm 10以上を推奨

## セットアップ

```bash
git clone <repository-url>
cd kirei-cut
npm install
npm run dev
```

ブラウザで表示されたローカルURLを開いてください。

## 品質確認と本番ビルド

```bash
npm run lint
npm run build
```

ビルド結果は `dist` ディレクトリへ生成されます。ローカルで本番版を確認する場合は次を実行します。

```bash
npm run preview
```

## GitHubへのアップロード

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin <repository-url>
git push -u origin main
```

`node_modules` と `dist` は `.gitignore` により除外されます。

## Vercelへ公開

1. このプロジェクトをGitHubへプッシュします。
2. Vercelで「Add New Project」を選び、リポジトリを読み込みます。
3. Framework Presetは `Vite`、Build Commandは `npm run build`、Output Directoryは `dist` を指定します。
4. Deployを実行します。

同梱の `vercel.json` にビルド設定を記載しているため、通常は自動認識されます。

## Netlifyへ公開

1. このプロジェクトをGitHubへプッシュします。
2. Netlifyで「Add new site」からリポジトリを読み込みます。
3. Build Commandは `npm run build`、Publish Directoryは `dist` を指定します。
4. Deployを実行します。

同梱の `netlify.toml` に同じ設定を記載しています。

## AIモデルについて

初回の背景透過時にAIモデルをダウンロードします。以降はブラウザキャッシュが利用されます。企業ネットワークなどで外部CDNが制限されている場合は、モデルファイルのセルフホストが必要です。

## ライセンス上の注意

背景除去には `@imgly/background-removal` を使用しています。同ライブラリはAGPLまたは商用ライセンスで提供されています。公開・商用利用の形態に応じて、IMG.LYのライセンス条件を確認してください。
