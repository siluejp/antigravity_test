# YouTube Clone 🎬

YouTubeのUIを忠実に再現したWebアプリケーション。サイバーチックなデザインとYouTube Data API連携機能を搭載。

![Home Page](https://img.shields.io/badge/Vite-4.5-646CFF?logo=vite&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?logo=javascript&logoColor=black)
![CSS3](https://img.shields.io/badge/CSS3-Cyber_Theme-1572B6?logo=css3&logoColor=white)

## ✨ 特徴

- 🎨 **サイバーチックUI** - 白ベースにネオンカラー（シアン、紫、ピンク）のグラデーションとグロー効果
- 📱 **レスポンシブデザイン** - デスクトップ、タブレット、モバイル対応
- 🔍 **検索機能** - 動画検索が可能
- 🎥 **動画再生** - YouTube埋め込みプレイヤー
- 📺 **関連動画** - 動画詳細ページに関連動画を表示
- ⚡ **高速** - Viteによる高速な開発体験

## 🚀 セットアップ

```bash
# リポジトリをクローン
git clone <repository-url>
cd antigravity_test

# 依存関係をインストール
npm install

# 開発サーバーを起動
npm run dev
```

ブラウザで http://localhost:3000 を開く

## 📁 プロジェクト構成

```
src/
├── api/
│   └── youtube.js      # YouTube Data API連携
├── components/
│   ├── Header.js       # ヘッダー（検索バー、ロゴ）
│   ├── Sidebar.js      # サイドバーナビゲーション
│   ├── VideoCard.js    # 動画カードコンポーネント
│   ├── VideoPlayer.js  # YouTube埋め込みプレイヤー
│   ├── VideoInfo.js    # 動画情報セクション
│   └── RelatedVideos.js # 関連動画リスト
├── pages/
│   ├── HomePage.js     # ホーム画面
│   └── VideoPage.js    # 動画詳細画面
├── styles/
│   ├── variables.css   # CSS変数（カラー、スペーシング）
│   ├── reset.css       # CSSリセット
│   └── main.css        # メインスタイル
├── utils/
│   ├── router.js       # クライアントサイドルーター
│   └── format.js       # フォーマットユーティリティ
└── main.js             # アプリケーションエントリーポイント
```

## 🔑 YouTube API設定（オプション）

実際のYouTube動画を表示するには、YouTube Data API v3のAPIキーが必要です。

1. [Google Cloud Console](https://console.cloud.google.com/) にアクセス
2. プロジェクトを作成
3. YouTube Data API v3を有効化
4. APIキーを作成
5. `src/api/youtube.js` の `API_KEY` を取得したキーに変更

```javascript
const API_KEY = 'YOUR_API_KEY'; // ← ここを変更
```

> **Note**: APIキーがない場合でも、デモ用のサンプル動画で動作確認ができます。

## 🛠️ 技術スタック

- **ビルドツール**: Vite 4.5
- **言語**: Vanilla JavaScript (ES6+)
- **スタイリング**: CSS3 (カスタムプロパティ、グラデーション、アニメーション)
- **API**: YouTube Data API v3
- **フォント**: Roboto (Google Fonts)

## 📄 ライセンス

MIT License