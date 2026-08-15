# ZAI WorkLab — 公式サイト

> **AI for Everyday Work**  
> 毎日の仕事にAIを。実務で使える、初心者のためのAI活用ラボ。

## 概要

ZAI WorkLab（ザイ・ワークラボ）は、生成AI・Microsoft 365・データ活用・業務改善・ノーコード／ローコードを、初心者や非プログラマーにも「そのまま使える」形で届ける実務型の学習ブランドです。

このリポジトリは ZAI WorkLab の公式サイト（GitHub Pages 公開用）のソースコードです。

---

## フォルダ構成

```
zai-worklab-site/
├─ index.html          # トップページ
├─ about.html          # ZAI WorkLabについて
├─ css/
│  └─ style.css        # サイト全体のスタイルシート
├─ js/
│  └─ main.js          # ナビ・アニメーション・スクロール
├─ assets/
│  ├─ images/          # ロゴ・画像ファイル
│  └─ downloads/       # 配布PDF・テンプレート等
├─ .gitignore
└─ README.md
```

---

## GitHub Pages への公開方法

1. このリポジトリを GitHub にプッシュします
2. GitHub リポジトリの **Settings → Pages** を開きます
3. **Source** で `Deploy from a branch` を選択します
4. **Branch** を `main`（または `master`）、フォルダを `/ (root)` に設定します
5. **Save** をクリックすると数分後に公開されます

公開 URL 例:  
`https://ZAI-WorkLab.github.io/zai-worklab-site/`

---

## カスタマイズ箇所（URLの差し替え）

サイト公開前に、以下のプレースホルダーを実際のURLに置き換えてください。

| プレースホルダー | 変更箇所 |
|---|---|
| `ZAI-WorkLab` | `index.html` / `about.html` のOGP URL・GitHub リンク |
| `[YOUR-UDEMY-PROFILE]` | Udemy プロフィール URL |
| `[YOUR-YOUTUBE-CHANNEL]` | YouTube チャンネル URL |
| `[YOUR-NOTE-ACCOUNT]` | note アカウント URL |
| `[YOUR-X-ACCOUNT]` | X（旧Twitter）アカウント |

**検索して一括置換する例（VS Code）:**  
`Ctrl+Shift+H` で「ファイル内の検索と置換」を開き、各プレースホルダーを実際の値に置換してください。

---

## カラーパレット

| 役割 | 名前 | カラーコード |
|---|---|---|
| Primary | Deep Navy | `#1E3A5F` |
| Secondary | Cyan | `#00A8E8` |
| Background | White | `#FFFFFF` |
| Sub Background | Light Blue Gray | `#F5F9FC` |
| Main Text | Dark Navy Gray | `#1F2937` |
| Additional | Azure Blue | `#2F80ED` |
| Success | Emerald Green | `#22C55E` |
| Warning | Amber | `#F59E0B` |
| Alert | Red | `#DC2626` |
| Neutral | Gray | `#6B7280` |

---

## ライセンス

Copyright &copy; 2025 ZAI WorkLab. All rights reserved.  
このサイトのソースコードおよびコンテンツの無断転載・複製を禁じます。
