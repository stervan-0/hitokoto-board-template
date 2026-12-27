// サーバーとやり取りするファイル

async function request(url, options) {
  const response = await fetch(url, options);
  const data = await response.json();
  if (!response.ok) throw new Error(data.error);
  return data;
}

// 投稿の一覧を取ってくる
export function fetchPosts() {
  return request("/api/posts");
}

// 新しい投稿を送る
export function createPost({ name, text }) {
  return request("/api/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, text }),
  });
}

// 投稿に「いいね」を送る
export function likePost(id) {
  return request(`/api/posts/${id}/like`, { method: "POST" });
}
