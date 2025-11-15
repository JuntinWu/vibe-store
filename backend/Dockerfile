FROM node:18-alpine

WORKDIR /app

# 設定環境變數（這些應該在 Zeabur 中設定，而不是寫死在 Dockerfile）
ENV NODE_ENV=production
ENV PORT=8080
# DATABASE_URL, JWT_SECRET, JWT_EXPIRES_IN 應在 Zeabur 環境變數中設定

# 複製 package 檔案和 prisma schema
COPY package*.json ./
COPY prisma ./prisma/

# 安裝所有依賴（包含 devDependencies，因為需要 prisma CLI）
RUN npm install --include=dev

# 複製源碼
COPY . .

# 複製並設定啟動腳本權限
COPY start.sh .
RUN chmod +x start.sh

# 生成 Prisma Client
RUN npx prisma generate

# 清理：只保留生產環境依賴和 Prisma CLI
RUN npm prune --production && npm install prisma @prisma/client

EXPOSE 8080

# 使用啟動腳本
CMD ["./start.sh"]
