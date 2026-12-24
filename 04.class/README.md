CLIで動くメモアプリです。
機能としては以下の4つです。

※ 以下の操作はすべて04.classディレクトリ上で行ってください
※ 編集機能は実装していません

# ①新規追加

以下のコマンドを入力するとメモが新規追加できるようになります。

```zsh
❯ ./bin/memo.js
```

```zsh
❯ ./bin/memo.js
title
content
```

`Ctrl + D`を押すと新規メモが保存されます。

# ②メモ一覧表示機能(-lオプション)

以下のコマンドを入力するとメモの一覧を確認できます。

```zsh
❯ ./bin/memo.js -l
title
title2
```

# ③メモ参照機能(-rオプション)

以下のコマンドを入力するとメモの参照機能が利用できます。

```zsh
❯ ./bin/memo.js -r
? Choose a note you want to see: …
❯ title
  title2
```

任意のメモを選択すると、メモの全文が表示されます。

```zsh
❯ ./bin/memo.js -r
✔ Choose a note you want to see: · 6

title2
content
```

# ④メモ削除機能(-dオプション)

以下のコマンドを入力するとメモの削除機能が利用できます。

```zsh
❯ ./bin/memo.js -d
? Choose a memo you want to delete: …
❯ title
  title2
  title3
```

任意のメモを選択すると、メモが削除されます。

```zsh
❯ ./bin/memo.js -d
✔ Choose a memo you want to delete: · 10
```
