// 投稿の内容に問題がないかを調べるファイル

export const NAME_MAX = 20;
export const TEXT_MAX = 100;

// 問題があればエラーの文を、なければ null を返す
export function validatePost({ name, text }) {
  if (name.length > NAME_MAX) {
    return `名前は${NAME_MAX}文字以内で入力してください`;
  }
  if (text.length > TEXT_MAX) {
    return `ひとことは${TEXT_MAX}文字以内で入力してください`;
  }
  return null;
}
