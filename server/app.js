// URL ごとに、サーバーが何をするかを決めるファイル
import express from "express";
import { createStore } from "./store.js";
import { validatePost } from "./validate.js";

export function createApp() {
  const app = express();
  const store = createStore();

  app.use(express.json());
  app.use(express.static("public"));

  // 投稿の一覧を返す
  app.get("/api/posts", (req, res) => {
    res.json(store.list());
  });

  // 新しい投稿を追加する
  app.post("/api/posts", (req, res) => {
    const name = String(req.body?.name ?? "").trim();
    const text = String(req.body?.text ?? "").trim();

    const errorMessage = validatePost({ name, text });
    if (errorMessage) {
      res.status(400).json({ error: errorMessage });
      return;
    }

    res.status(201).json(store.add({ name, text }));
  });

  // 投稿の「いいね」を1つ増やす
  app.post("/api/posts/:id/like", (req, res) => {
    const post = store.like(Number(req.params.id));
    if (!post) {
      res.status(404).json({ error: "投稿が見つかりません" });
      return;
    }

    res.json(post);
  });

  return app;
}
