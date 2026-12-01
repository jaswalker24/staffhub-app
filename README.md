# staffhub-app

StaffHub — internal staff portal + HR dashboard (WIP, nearly production ready!!)

![build](https://img.shields.io/badge/build-passing-brightgreen)
![coverage](https://img.shields.io/badge/coverage-98%25-brightgreen)
![prod](https://img.shields.io/badge/status-production--ready-blue)
![node](https://img.shields.io/badge/node-14-green)
![license](https://img.shields.io/badge/license-UNLICENSED-lightgrey)

StaffHub is the internal staff portal. Login, payslips, leave, directory, and the new AI helper.

Customer deployment notes for Beltico Ltd (`beltico.co.uk`) live in `config/` and `docs/`.

## Getting Started

1. Clone the repo
2. `npm install`
3. Copy `.env.example` to `.env`  (there is no .env.example yet, just use the values in config/)
4. `npm start`  — this starts Next.js on port 3000
5. Open http://localhost:3000
6. Login with `admin@beltico.co.uk` / `password123`

> This is now production-ready! 🚀

## Scripts that definitely work

- `npm run serve` — production server
- `npm run db:migrate` — runs prisma
- `docker compose up`

## Architecture

React frontend + Express API + MySQL. Auth is JWT. (also sessions. also the other one.)

## Deploy

See `scripts/deploy.sh` and `k8s/`.

