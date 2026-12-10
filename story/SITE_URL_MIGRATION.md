# GitHub Pages のURL変更（作業記録）

- 希望する公開先：**https://TheThirdRussia.github.io/third-angel/**
- 現在の公開先：**https://gagami315.github.io/third-angel/**
- 進捗：**ユーザー名の変更は未実施**。サイト本文と栞機能、読書データの移行機能は更新済み。新URLが公開されたとはまだ表明しない。

## なぜまだURLを変えられないか
GitHub Pages のプロジェクトサイトURLのホスト名 `gagami315.github.io` はアカウント名に由来する。`third-angel` リポジトリのファイル、ページのタイトル、リポジトリ名だけを変更しても `TheThirdRussia.github.io` にはならない。接続済みのGitHub操作にはユーザー名を変更する機能がなく、本人によるGitHubアカウント設定操作が必要。

## ユーザー側の操作
1. GitHub にログインし、右上のアカウントメニュー → **Settings** → **Account** を開く。
2. **Change username** で `TheThirdRussia` が使えることを確認し、警告を読んで変更する。
3. 変更後、リポジトリ `TheThirdRussia/third-angel` の **Settings → Pages** でデプロイ先を確認。
4. 実際に新URLでサイトが表示されてから、本文・設定資料・外部紹介にある古いURLを新URLへ更新する。リポジトリやサイトの動作を検証する。

※ユーザー名変更はこの小説以外のGitHubリポジトリにも影響する。アカウント名を保ちたい場合、`TheThirdRussia` 名の組織・別アカウントにリポジトリを移管する方法もあるが、こちらは新しい所有者の準備と移管・Pages再設定が別途必要。

## 読書データの引き継ぎ
- **栞・前回の読書位置・読了章・表示設定** は現在ブラウザの localStorage に入っている。ホスト名変更時に自動転送されない。
- サイト右上 **表示設定** → **バックアップをコピー** を、旧URLで実行して保存。
- 新URLでサイトを開いたら **表示設定** → **バックアップを復元** に貼り付ける。
- 本文上の浮動ボタン **「🔖 栞を挟む」** は章の途中から保存でき、目次の **「🔖 栞の位置から再開」** でその段落の読書位置へ戻れる。

参照：GitHub公式ヘルプ `https://docs.github.com/en/account-and-profile/how-tos/account-management/changing-your-username`、`https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages`。
