# ひとことボード

名前と「ひとこと」を投稿できる、小さな掲示板です。ハッカソン事前勉強会のペア開発演習で使います。

まだ足りない機能や、直したほうがよいところが残っています。気づいたことを Issue に書き、2人で分担しながら仕上げていきましょう。

## 動かし方

Ubuntu（Mac の人はターミナル）で、このフォルダに移動してから実行します。

```bash
docker compose up --build
```

`ひとことボードを起動しました` と表示されたら、ブラウザで http://localhost:3000 を開きます。

止めるときは、実行した画面で `Ctrl + C` を押します。

### Docker を使わない場合

```bash
npm install
npm run dev
```

## ファイルを直したとき

起動したままで構いません。

- `public/` のファイルを直したとき：ブラウザを再読み込みします。
- `server/` のファイルを直したとき：サーバーが自動で再起動します。そのあと、ブラウザを再読み込みします。

投稿はデータベースに保存していないので、サーバーが再起動すると最初の3件に戻ります。

## ファイルの役割

`public/` がフロントエンド（ブラウザで動く画面側）、`server/` がバックエンド（サーバー側）です。

| ファイル | 役割 |
|---|---|
| `public/index.html` | 画面の骨組み |
| `public/css/style.css` | 色や大きさなどの見た目 |
| `public/js/main.js` | 画面を開いたときに最初に動く |
| `public/js/form.js` | 投稿フォームの動き |
| `public/js/list.js` | 投稿の一覧の表示 |
| `public/js/format.js` | 日時などの表示の形 |
| `public/js/api.js` | サーバーとのやり取り |
| `server/index.js` | サーバーの起動 |
| `server/app.js` | URL ごとの処理 |
| `server/validate.js` | 投稿の内容のチェック |
| `server/store.js` | 投稿のデータ |
| `test/api.test.js` | サーバーのテスト |

## サーバーの API

| メソッドと URL | すること |
|---|---|
| `GET /api/posts` | 投稿の一覧を返す |
| `POST /api/posts` | 投稿を追加する（`name` と `text` を送る） |
| `POST /api/posts/:id/like` | 投稿の「いいね」を1つ増やす |

## テスト

```bash
npm install
npm test
```

## 困ったとき

| 起きたこと | 直し方 |
|---|---|
| `port is already allocated` や `address already in use` と出る | 3000 番をほかのアプリが使っています。`PORT=3100 docker compose up --build` で起動し、http://localhost:3100 を開きます |
| 直したのに画面が変わらない | ファイルを保存したか確かめ、ブラウザを `Ctrl + Shift + R`（Mac は `Command + Shift + R`）で再読み込みします |
| `Cannot connect to the Docker daemon` と出る | `sudo service docker start` を実行します（Mac は Docker Desktop を起動します） |
