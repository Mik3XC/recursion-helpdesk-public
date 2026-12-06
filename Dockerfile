FROM node:22-alpine AS build

WORKDIR /app

COPY package.json package-lock.json .npmrc ./
RUN npm ci --ignore-scripts

COPY index.html vite.config.mjs ./
COPY src ./src
RUN npm run build:frontend

FROM node:22-alpine AS runtime

ENV NODE_ENV=production
WORKDIR /app

RUN addgroup -S recursion && adduser -S recursion -G recursion
COPY --from=build --chown=recursion:recursion /app/dist/client ./dist/client
COPY --chown=recursion:recursion railway/server.mjs ./railway/server.mjs

USER recursion
EXPOSE 3000

CMD ["node", "railway/server.mjs"]
