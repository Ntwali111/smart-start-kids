Set-Content -Path README.md -Value @'
# Smart Start Kids (Frontend + Backend)

This project is split into two parts:

- `frontend/` : Next.js + React UI (port `3000`)
- `backend/` : Express API + Prisma (port `4000`)

## Prerequisites
- Node.js installed
- PostgreSQL configured (use the app’s `backend/.env`)
- VS Code (optional)

## Setup (one-time)
### Backend
```powershell
cd backend
npm install
npm run db:generate
npm run db:migrate
npm run db:seed