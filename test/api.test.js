// サーバーが正しく動くかを調べるテスト（npm test で実行する）
import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createApp } from "../server/app.js";

let server;
let baseUrl;

before(async () => {
  server = createApp().listen(0);
  await new Promise((resolve) => server.once("listening", resolve));
  baseUrl = `http://localhost:${server.address().port}`;
});

after(() => server.close());

function post(path, body) {
  return fetch(baseUrl + path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

test("投稿の一覧を取得できる", async () => {
  const response = await fetch(`${baseUrl}/api/posts`);
  const posts = await response.json();
  assert.equal(response.status, 200);
  assert.ok(posts.length >= 3);
});

test("投稿すると、一覧の最後に追加される", async () => {
  const response = await post("/api/posts", { name: "テスト", text: "こんにちは" });
  assert.equal(response.status, 201);

  const posts = await (await fetch(`${baseUrl}/api/posts`)).json();
  assert.equal(posts.at(-1).name, "テスト");
  assert.equal(posts.at(-1).text, "こんにちは");
});

test("長すぎる名前とひとことは投稿できない", async () => {
  const longName = await post("/api/posts", { name: "あ".repeat(21), text: "こんにちは" });
  const longText = await post("/api/posts", { name: "テスト", text: "あ".repeat(101) });
  assert.equal(longName.status, 400);
  assert.equal(longText.status, 400);
});

test("いいねを送ると、数が1つ増える", async () => {
  const [before] = await (await fetch(`${baseUrl}/api/posts`)).json();
  const response = await post(`/api/posts/${before.id}/like`);
  const updated = await response.json();
  assert.equal(updated.likes, before.likes + 1);
});

test("ない投稿には、いいねを送れない", async () => {
  const response = await post("/api/posts/9999/like");
  assert.equal(response.status, 404);
});
