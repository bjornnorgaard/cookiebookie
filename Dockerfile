# syntax=docker/dockerfile:1

FROM node:26.15.0-alpine AS build
WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY . .
ENV ADAPTER=node
RUN npm run build

FROM node:26.15.0-alpine
WORKDIR /app

ENV NODE_ENV=production
ENV HOST=0.0.0.0
ENV PORT=3000

COPY --from=build --chown=node:node /app/build ./build
COPY --from=build --chown=node:node /app/package.json ./package.json
COPY --from=build --chown=node:node /app/server.js ./server.js

USER 1000

EXPOSE 3000
CMD ["node", "server.js"]
