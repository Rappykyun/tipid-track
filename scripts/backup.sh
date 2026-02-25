#!/usr/bin/env bash
set -euo pipefail

DB_PATH="${DATABASE_URL:-/data/tipid-track.sqlite}"
DB_PATH="${DB_PATH#file:}"
BACKUP_DIR="${BACKUP_DIR:-/backups}"
STAMP="$(date +%F)"
TARGET="${BACKUP_DIR}/tipid-track-${STAMP}.sqlite"

mkdir -p "${BACKUP_DIR}"
sqlite3 "${DB_PATH}" ".backup '${TARGET}'"

echo "Backup written: ${TARGET}"
