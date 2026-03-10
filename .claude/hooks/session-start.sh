#!/bin/bash
set -euo pipefail

# Kill any existing server on port 8080 (idempotent on session resume)
pkill -f "python3 -m http.server 8080" 2>/dev/null || true

# Start server bound to 0.0.0.0 — required for port forwarding to work
cd "${CLAUDE_PROJECT_DIR:-/home/user/GooseRent-Website}"
python3 -m http.server 8080 --bind 0.0.0.0 &

echo "HTTP server started on port 8080"
