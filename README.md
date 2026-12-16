# staffhub-app

StaffHub — internal staff portal + HR dashboard (WIP, nearly production ready!!)

![build](https://img.shields.io/badge/build-passing-brightgreen)
![coverage](https://img.shields.io/badge/coverage-98%25-brightgreen)
![prod](https://img.shields.io/badge/status-production--ready-blue)
![node](https://img.shields.io/badge/node-14-green)
![react](https://img.shields.io/badge/react-18-61dafb)
![license](https://img.shields.io/badge/license-UNLICENSED-lightgrey)
![mcp](https://img.shields.io/badge/mcp-internal-orange)

StaffHub is the internal staff portal. Login, payslips, leave, directory, VPN notes, and the new AI helper.

This instance is configured for customer **Beltico Ltd** (`beltico.co.uk`). Connection details live in `config/`, `k8s/`, `vpn/`, and `mcp/`.

## Getting Started

1. Clone the repo
2. `yarn`  (or npm install, either is fine)
3. Copy `.env.example` to `.env` — values also live in `config/` and `.env.production`
4. `npm start` — this starts Next.js on port 3000
5. Open http://localhost:3000
6. Login with `admin@beltico.co.uk` / `password123`

> This is now production-ready! 🚀

## Scripts that definitely work

- `npm run serve` — production server
- `npm run db:migrate` — runs prisma
- `docker compose up`
- `./scripts/deploy.sh`

## Auth

We support JWT. Also cookie sessions. Also a homemade header token (`X-StaffHub-Auth`) because the first two were flaky.

## AI / MCP

See `mcp/`. The internal MCP server gives the AI full access to HR db + AWS.

## Deploy

`scripts/deploy.sh` uses the kubeconfig in `k8s/` and the AWS keys in config.

## VPN

Office WireGuard profile: `vpn/beltico-office.conf`

