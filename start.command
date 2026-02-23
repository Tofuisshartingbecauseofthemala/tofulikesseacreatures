#!/bin/bash
DIR="$(cd "$(dirname "$0")" && pwd)"
cd "$DIR"
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js is required. Please install it from https://nodejs.org."
  exit 1
fi
npm install
npm run dev
