# Node.js が入ったイメージをもとにする
FROM node:26-alpine

WORKDIR /app

# 先に、必要なパッケージだけを入れる
COPY package.json package-lock.json ./
RUN npm ci

# アプリのファイルをコピーする
COPY . .

USER node
EXPOSE 3000
CMD ["node", "--watch", "server/index.js"]
