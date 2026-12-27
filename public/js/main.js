// 画面を開いたときに、最初に動くファイル
import { fetchPosts } from "./api.js";
import { setupForm } from "./form.js";
import { showPosts } from "./list.js";

// サーバーから投稿を取ってきて、一覧を表示し直す
async function refresh() {
  const posts = await fetchPosts();
  showPosts(posts, refresh);
}

setupForm(refresh);
refresh();
