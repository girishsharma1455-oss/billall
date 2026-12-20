FROM node:22-alpine AS base
WORKDIR /app

COPY package.json package-lock.json* ./
RUN npm ci --omit=dev

COPY tsconfig.json ./
COPY src/ src/

RUN mkdir -p data

ENV NODE_ENV=production
ENV PORT=4010
EXPOSE 4010

USER node
CMD ["npx", "tsx", "src/index.ts"]
