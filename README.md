# ChargYaar

Peer-to-peer EV charger sharing platform for Pakistan.

## Structure
- `apps/backend`: Node.js API
- `apps/mobile`: Flutter app
- `apps/admin`: Next.js admin panel
- `packages/shared`: shared TypeScript code
- `infrastructure`: Docker setup

## Requirements
Node.js 24+, pnpm, Docker with Compose

## Setup
```bash
cp .env.example .env   # then set strong passwords
pnpm install
pnpm db:up
```

## Commands
- `pnpm db:ps`: status
- `pnpm db:logs`: logs
- `pnpm db:down`: stop (data is kept)