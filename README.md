# Node Service

Minimal Express backend for **mental-health-chatbot**.

## Tech

- Node.js 20 (ES modules)
- Express.js
- Docker (node:20-slim)

## Quickstart (local)

```bash
cd backend/node-service
npm install
npm run dev  # http://127.0.0.1:3000/health

docker build -t node-service:latest .
docker run --rm -p 3000:3000 node-service:latest

```
