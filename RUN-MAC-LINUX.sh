#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
if [ ! -f .env ]; then
  echo 'A private configuration will be created for a local DEMO, not a live store.'
  node scripts/setup.mjs --local --demo
fi
npm ci
npm run prisma:generate
npm run dev
