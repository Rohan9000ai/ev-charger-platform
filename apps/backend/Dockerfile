# Build from the project root:
# docker build -f apps/backend/Dockerfile -t chargyaar-backend .
FROM node:24-alpine AS build
RUN apk add --no-cache openssl
RUN npm install -g pnpm@12
WORKDIR /app
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./
COPY packages/shared packages/shared
COPY apps/backend apps/backend
RUN pnpm install --frozen-lockfile --filter "@chargyaar/backend..."
RUN pnpm --filter "@chargyaar/backend..." run build
RUN pnpm --filter @chargyaar/backend deploy --legacy --prod /out
RUN cp -r apps/backend/dist /out/

FROM node:24-alpine
ENV NODE_ENV=production
WORKDIR /app
COPY --from=build /out .
USER node
EXPOSE 4000
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://127.0.0.1:4000/health || exit 1
CMD ["node", "dist/server.js"]
