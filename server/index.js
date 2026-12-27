// サーバーを起動するファイル
import { createApp } from "./app.js";

const port = process.env.PORT || 3000;

createApp().listen(port, (error) => {
  if (error) throw error;
  console.log(`ひとことボードを起動しました: http://localhost:${port}`);
});
