// 投稿フォームの動きを決めるファイル
import { createPost } from "./api.js";

// onPosted には、投稿できたあとに実行したい関数を渡す
export function setupForm(onPosted) {
  const form = document.querySelector("#post-form");
  const nameInput = document.querySelector("#name");
  const textInput = document.querySelector("#text");
  const errorArea = document.querySelector("#form-error");

  form.addEventListener("submit", async (event) => {
    event.preventDefault(); // ページが再読み込みされるのを止める
    errorArea.textContent = "";

    try {
      await createPost({ name: nameInput.value, text: textInput.value });
      textInput.value = "";
      await onPosted();
    } catch (error) {
      errorArea.textContent = error.message;
    }
  });
}
