// 投稿のデータを持っておくファイル
// データベースは使わないので、サーバーを再起動すると最初の状態に戻る

const samplePosts = [
  {
    id: 1,
    name: "うんえい",
    text: "ひとことボードへようこそ！意気込みや自己紹介をどうぞ。",
    likes: 2,
    createdAt: "2026-12-20T01:00:00.000Z",
  },
  {
    id: 2,
    name: "みどり",
    text: "はじめてのハッカソンです。よろしくお願いします。",
    likes: 5,
    createdAt: "2026-12-20T03:30:00.000Z",
  },
  {
    id: 3,
    name: "そら",
    text: "デザインが好きです。画面づくりを担当したいです！",
    likes: 0,
    createdAt: "2026-12-21T09:15:00.000Z",
  },
];

export function createStore() {
  const posts = structuredClone(samplePosts);
  let nextId = posts.length + 1;

  return {
    // すべての投稿を、古い順に返す
    list() {
      return posts;
    },

    // 投稿を1つ追加する
    add({ name, text }) {
      const post = {
        id: nextId,
        name,
        text,
        likes: 0,
        createdAt: new Date().toISOString(),
      };
      nextId += 1;
      posts.push(post);
      return post;
    },

    // いいねを1つ増やす（投稿がなければ undefined を返す）
    like(id) {
      const post = posts.find((post) => post.id === id);
      if (post) post.likes += 1;
      return post;
    },
  };
}
