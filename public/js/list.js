// 投稿の一覧を表示するファイル
import { formatDate } from "./format.js";

// posts を一覧に表示する
// onChanged には、投稿の内容が変わったあとに実行したい関数を渡す
export function showPosts(posts, onChanged) {
  const list = document.querySelector("#post-list");
  const items = posts.map((post) => createPostItem(post, onChanged));
  list.replaceChildren(...items);
}

// 投稿1つ分の部品を作る
function createPostItem(post, onChanged) {
  const item = document.createElement("li");
  item.className = "post";

  const text = document.createElement("p");
  text.className = "post-text";
  text.textContent = post.text;

  const footer = document.createElement("div");
  footer.className = "post-footer";

  const name = document.createElement("span");
  name.className = "post-name";
  name.textContent = post.name;

  const date = document.createElement("time");
  date.dateTime = post.createdAt;
  date.textContent = formatDate(post.createdAt);

  footer.append(name, date);
  item.append(text, footer);
  return item;
}
