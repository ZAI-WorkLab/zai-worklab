# ZAI WorkLab サイト 公開前チェックリスト

## 1. URLの差し替え（index.html / about.html）

VS Code で `Ctrl+Shift+H`（検索と置換）を開き、以下を順番に置換する。

| 置換前（検索ワード） | 置換後（実際の値） | 対象ファイル |
|---|---|---|
| `[YOUR-UDEMY-PROFILE]` | UdemyプロフィールのURL末尾部分 | index.html / about.html |
| `[YOUR-YOUTUBE-CHANNEL]` | YouTubeチャンネルの@名 | index.html / about.html |
| `[YOUR-NOTE-ACCOUNT]` | noteのアカウント名 | index.html / about.html |
| `[YOUR-X-ACCOUNT]` | Xのアカウント名（@なし） | index.html / about.html |

※ `[YOUR-GITHUB-USERNAME]` は `ZAI-WorkLab` に置換済み。

---

## 2. OGPのURL修正

`index.html` と `about.html` の `<head>` 内にある以下の行を確認・修正する。

```
og:url → https://ZAI-WorkLab.github.io/zai-worklab/
og:image → ロゴ画像のフルURL（GitHub Pages公開後に確定）
```

---

## 3. GitHubへのプッシュ

ターミナルで以下を実行する（git init・リモート登録は設定済み）。

```bash
git push -u origin main
```

---

## 4. GitHub Pages の設定

1. GitHubリポジトリ（https://github.com/ZAI-WorkLab/zai-worklab）の **Settings** を開く
2. 左メニューの **Pages** をクリック
3. **Source** → `Deploy from a branch` を選択
4. **Branch** → `main` ／ フォルダ → `/ (root)` を選択
5. **Save** をクリック
6. 数分後に公開URL（`https://ZAI-WorkLab.github.io/zai-worklab/`）が表示される

---

## 5. 公開後の動作確認チェックリスト

- [ ] トップページ（index.html）が正しく表示される
- [ ] ロゴ画像が表示される
- [ ] 「ZAI WorkLabとは」ページ（about.html）に遷移できる
- [ ] ナビゲーションの各リンクが機能する
- [ ] スマートフォン表示でハンバーガーメニューが動作する
- [ ] 各チャンネルリンク（Udemy / YouTube / note / GitHub / X）が正しいURLに飛ぶ
- [ ] CTAボタンのリンクが正しい
- [ ] フッターのソーシャルリンクが正しい

---

> **ファイルの場所：** `C:\Users\nttf_\Documents\zai-worklab\`  
> **公開URL（予定）：** `https://ZAI-WorkLab.github.io/zai-worklab/`
